import crypto from "crypto";
import { initializeApp, getApps, cert, type App } from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";
import {
  RESULTS_SHEET_MAPPING,
  STANDINGS_SHEET_MAPPING,
  PACE_METRICS_MAPPING,
  TRACK_CAR_STATS_MAPPING,
  resolveTrackKey,
  canonicalizeDriverId,
  resolveClassId,
  LNR_CALENDAR_GID,
  LNR_DEFAULT_SERIES_ID,
  LNR_DEFAULT_SHEET_ID,
} from "../src/services/sync/mapping.js";
import {
  fetchLnrCalendarRows,
  buildLnrRounds,
  buildLnrHomeSnapshot,
  parseCsv,
  LNR_RAW_ACC_EVENTS,
} from "../src/services/sync/lnrCalendar.js";
import { ACC_TRACKS } from "../src/utils/accParser.js";

// Initialize Firebase Admin Firestore
function getFirebaseAdminDb(): Firestore | null {
  try {
    const apps = getApps();
    let app: App;
    if (apps.length > 0) {
      app = apps[0];
    } else {
      const serviceAccountJson =
        process.env.FIREBASE_ADMIN_SERVICE_ACCOUNT_JSON || process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
      if (serviceAccountJson) {
        try {
          const parsed = JSON.parse(serviceAccountJson);
          app = initializeApp({
            credential: cert(parsed),
            projectId: parsed.project_id || process.env.VITE_FIREBASE_PROJECT_ID || "pitwall-companion",
          });
        } catch (e) {
          app = initializeApp({
            projectId: process.env.VITE_FIREBASE_PROJECT_ID || "pitwall-companion",
          });
        }
      } else {
        app = initializeApp({
          projectId: process.env.VITE_FIREBASE_PROJECT_ID || "pitwall-companion",
        });
      }
    }
    return getFirestore(app);
  } catch (err: any) {
    console.warn("Firebase Admin initialization warning:", err.message);
    return null;
  }
}

export interface SyncResult {
  runId: string;
  startedAt: string;
  completedAt: string;
  status: "success" | "partial" | "error";
  seriesId: string;
  roundsCount: number;
  docsWritten: number;
  docsSkipped: number;
  errors: string[];
}

/**
 * Finds column value using the mapping aliases.
 */
function getMappedValue(row: Record<string, string>, aliasList: string[]): string {
  for (const alias of aliasList) {
    if (row[alias] !== undefined && row[alias] !== "") {
      return row[alias];
    }
    const lowerAlias = alias.toLowerCase();
    for (const key in row) {
      if (key.toLowerCase() === lowerAlias && row[key] !== "") {
        return row[key];
      }
    }
  }
  return "";
}

/**
 * Computes deterministic content hash for idempotency check.
 */
function computeHash(obj: any): string {
  return crypto.createHash("sha256").update(JSON.stringify(obj)).digest("hex");
}

function getTierFromPercentage(pct: number): "Alien" | "Competitive" | "Good" | "Midpack" | "Developing" {
  if (pct <= 101.5) return "Alien";
  if (pct <= 103.0) return "Competitive";
  if (pct <= 104.5) return "Good";
  if (pct <= 106.0) return "Midpack";
  return "Developing";
}

/**
 * Helper to fetch a named sheet tab and verify its headers actually contain expected columns.
 * (Google Sheets gviz silently returns the first tab if a sheet name does not exist.)
 */
async function fetchSheetRows(
  sheetId: string,
  primaryName: string,
  fallbackNames: string[] = [],
  requiredAliases: string[] = []
): Promise<Record<string, string>[]> {
  const names = [primaryName, ...fallbackNames];
  for (const name of names) {
    try {
      const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(name)}`;
      const res = await fetch(url);
      if (res.ok) {
        const text = await res.text();
        const rows = parseCsv(text);
        if (rows.length === 0) continue;
        if (requiredAliases.length > 0) {
          const headers = Object.keys(rows[0]).map((h) => h.toLowerCase());
          const hasMatch = requiredAliases.some((alias) => headers.includes(alias.toLowerCase()));
          if (!hasMatch) continue;
        }
        return rows;
      }
    } catch {
      // Continue to next sheet name
    }
  }
  return [];
}

/**
 * Core League Calendar, Standings, & Results Sync Logic.
 */
export async function syncLeagueCalendar(options: {
  sheetId?: string;
  seriesId?: string;
  seasonLabel?: string;
}): Promise<SyncResult> {
  const runId = `sync_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const startedAt = new Date().toISOString();
  const errors: string[] = [];
  let docsWritten = 0;
  let docsSkipped = 0;

  const targetSheetId =
    options.sheetId ||
    process.env.SHEET_ID_LNR_ACC ||
    LNR_DEFAULT_SHEET_ID;

  const targetSeriesId = options.seriesId || LNR_DEFAULT_SERIES_ID;
  const targetSeasonLabel = options.seasonLabel || "LNR ACC Championship";

  console.log(`[Sync ${runId}] Starting League Sync for sheet ${targetSheetId}...`);

  // 1. Fetch Calendar from Google Sheet (Strictly ACC events)
  const rawCalendarRows = await fetchLnrCalendarRows(targetSheetId, LNR_CALENDAR_GID);
  const calendarRows = rawCalendarRows.length > 0 ? rawCalendarRows : LNR_RAW_ACC_EVENTS;

  // 2. Parse and Build Rounds using shared LNR builder
  const rounds = buildLnrRounds(calendarRows, Date.now());
  const lastCompletedRound = [...rounds].reverse().find((r) => r.status === "completed") || null;

  // 3. Fetch Standings Tab (only if a dedicated Standings tab with a Driver column exists)
  const standingsRows = await fetchSheetRows(
    targetSheetId,
    STANDINGS_SHEET_MAPPING.sheetName,
    STANDINGS_SHEET_MAPPING.fallbackSheetNames,
    STANDINGS_SHEET_MAPPING.columns.driver
  );

  const standingsByClass: Record<string, any[]> = {
    pro: [],
    proam: [],
    am: [],
  };

  if (standingsRows.length > 0) {
    standingsRows.forEach((row, idx) => {
      const name = getMappedValue(row, STANDINGS_SHEET_MAPPING.columns.driver);
      if (!name) return;
      const driverId = getMappedValue(row, STANDINGS_SHEET_MAPPING.columns.driverId) || canonicalizeDriverId(name);
      const rawClass = getMappedValue(row, STANDINGS_SHEET_MAPPING.columns.class);
      const classId = resolveClassId(rawClass);
      const pos = parseInt(getMappedValue(row, STANDINGS_SHEET_MAPPING.columns.position), 10) || idx + 1;
      const car = getMappedValue(row, STANDINGS_SHEET_MAPPING.columns.car) || "GT3 Class";
      const points = parseInt(getMappedValue(row, STANDINGS_SHEET_MAPPING.columns.points), 10) || 0;
      const wins = parseInt(getMappedValue(row, STANDINGS_SHEET_MAPPING.columns.wins), 10) || 0;
      const podiums = parseInt(getMappedValue(row, STANDINGS_SHEET_MAPPING.columns.podiums), 10) || 0;
      const poles = parseInt(getMappedValue(row, STANDINGS_SHEET_MAPPING.columns.poles), 10) || 0;
      const fastestLaps = parseInt(getMappedValue(row, STANDINGS_SHEET_MAPPING.columns.fastestLaps), 10) || 0;

      standingsByClass[classId].push({
        position: pos,
        driverId,
        name,
        class: classId,
        car,
        points,
        wins,
        podiums,
        poles,
        fastestLaps,
      });
    });

    Object.keys(standingsByClass).forEach((c) => {
      standingsByClass[c].sort((a, b) => a.position - b.position);
    });
  }

  // 4. Fetch Results Tab (only if a dedicated Results tab with a Driver column exists)
  const resultsRows = await fetchSheetRows(
    targetSheetId,
    RESULTS_SHEET_MAPPING.sheetName,
    RESULTS_SHEET_MAPPING.fallbackSheetNames,
    RESULTS_SHEET_MAPPING.columns.driver
  );

  const resultsByRound: Record<string, Record<string, any[]>> = {};
  if (resultsRows.length > 0) {
    resultsRows.forEach((row) => {
      const rawRnd = getMappedValue(row, RESULTS_SHEET_MAPPING.columns.round);
      const rndNum = parseInt(rawRnd.replace(/[^0-9]/g, ""), 10);
      if (!rndNum) return;
      const roundId = `r${String(rndNum).padStart(2, "0")}`;

      const name = getMappedValue(row, RESULTS_SHEET_MAPPING.columns.driver);
      if (!name) return;
      const driverId = getMappedValue(row, RESULTS_SHEET_MAPPING.columns.driverId) || canonicalizeDriverId(name);
      const rawClass = getMappedValue(row, RESULTS_SHEET_MAPPING.columns.class);
      const classId = resolveClassId(rawClass);
      const pos = parseInt(getMappedValue(row, RESULTS_SHEET_MAPPING.columns.position), 10) || 1;
      const car = getMappedValue(row, RESULTS_SHEET_MAPPING.columns.car) || "GT3 Class";
      const gap = getMappedValue(row, RESULTS_SHEET_MAPPING.columns.totalTime) || (pos === 1 ? "Winner" : "-");
      const laps = parseInt(getMappedValue(row, RESULTS_SHEET_MAPPING.columns.laps), 10) || 0;
      const bestLap = getMappedValue(row, RESULTS_SHEET_MAPPING.columns.fastestLap) || "-";
      const points = parseInt(getMappedValue(row, RESULTS_SHEET_MAPPING.columns.points), 10) || 0;

      if (!resultsByRound[roundId]) {
        resultsByRound[roundId] = { pro: [], proam: [], am: [] };
      }
      resultsByRound[roundId][classId].push({
        position: pos,
        driverId,
        name,
        class: classId,
        car,
        gap,
        laps,
        bestLap,
        points,
        status: "FINISHED",
      });
    });
  }

  // 5. Fetch PaceMetrics & TrackCarStats (only if dedicated tabs exist)
  const paceRows = await fetchSheetRows(
    targetSheetId,
    PACE_METRICS_MAPPING.sheetName,
    PACE_METRICS_MAPPING.fallbackSheetNames,
    PACE_METRICS_MAPPING.columns.driver
  );

  const trackCarRows = await fetchSheetRows(
    targetSheetId,
    TRACK_CAR_STATS_MAPPING.sheetName,
    TRACK_CAR_STATS_MAPPING.fallbackSheetNames,
    TRACK_CAR_STATS_MAPPING.columns.driver
  );

  const allDrivers = [
    ...standingsByClass.pro,
    ...standingsByClass.proam,
    ...standingsByClass.am,
  ];

  const driversList: any[] = [];
  const driverStatsMap: Record<string, any> = {};
  const leaderboardList: any[] = [];

  allDrivers.forEach((d, idx) => {
    const driverId = d.driverId;
    const paceMatch = paceRows.find((r) => {
      const pName = getMappedValue(r, PACE_METRICS_MAPPING.columns.driver);
      const pId = getMappedValue(r, PACE_METRICS_MAPPING.columns.driverId) || canonicalizeDriverId(pName);
      return pId === driverId || pName.toLowerCase() === d.name.toLowerCase();
    });

    const pacePct = paceMatch
      ? parseFloat(getMappedValue(paceMatch, PACE_METRICS_MAPPING.columns.pacePercentage)) || 0
      : 0;
    const consistencyPct = paceMatch
      ? parseFloat(getMappedValue(paceMatch, PACE_METRICS_MAPPING.columns.consistency)) || 0
      : 0;
    const glicko = paceMatch ? getMappedValue(paceMatch, PACE_METRICS_MAPPING.columns.glickoRating) : undefined;

    const matchedTrackCarRows = trackCarRows
      .filter((r) => {
        const tName = getMappedValue(r, TRACK_CAR_STATS_MAPPING.columns.driver);
        const tId = getMappedValue(r, TRACK_CAR_STATS_MAPPING.columns.driverId) || canonicalizeDriverId(tName);
        return tId === driverId || tName.toLowerCase() === d.name.toLowerCase();
      })
      .map((r) => {
        const rawTrack = getMappedValue(r, TRACK_CAR_STATS_MAPPING.columns.track);
        const tKey = resolveTrackKey(rawTrack);
        const p = parseFloat(getMappedValue(r, TRACK_CAR_STATS_MAPPING.columns.pacePercentage)) || pacePct;
        return {
          track: ACC_TRACKS[tKey] || rawTrack || tKey,
          trackKey: tKey,
          car: getMappedValue(r, TRACK_CAR_STATS_MAPPING.columns.car) || d.car,
          races: parseInt(getMappedValue(r, TRACK_CAR_STATS_MAPPING.columns.races), 10) || 1,
          wins: parseInt(getMappedValue(r, TRACK_CAR_STATS_MAPPING.columns.wins), 10) || 0,
          podiums: parseInt(getMappedValue(r, TRACK_CAR_STATS_MAPPING.columns.podiums), 10) || 0,
          bestLap: getMappedValue(r, TRACK_CAR_STATS_MAPPING.columns.bestLap) || "-",
          pacePercentage: p,
          tier: getTierFromPercentage(p),
        };
      });

    driversList.push({
      id: driverId,
      displayName: d.name,
      gamertag: d.name,
      classId: d.class,
      uid: null,
      pinnedCars: [d.car],
      seasonSummary: {
        races: matchedTrackCarRows.reduce((acc, r) => acc + r.races, 0),
        wins: d.wins,
        podiums: d.podiums,
        poles: d.poles || 0,
        fastestLaps: d.fastestLaps || 0,
        points: d.points,
        championshipPos: d.position,
      },
      updatedAt: new Date().toISOString(),
    });

    driverStatsMap[driverId] = {
      id: driverId,
      name: d.name,
      class: d.class,
      car: d.car,
      seasonRecord: {
        races: matchedTrackCarRows.reduce((acc, r) => acc + r.races, 0),
        wins: d.wins,
        podiums: d.podiums,
        poles: d.poles || 0,
        fastestLaps: d.fastestLaps || 0,
        avgQuali: d.position,
        avgFinish: d.position,
        points: d.points,
        championshipPos: d.position,
      },
      overallPace: {
        percentage: pacePct,
        tier: getTierFromPercentage(pacePct || 105),
        consistency: consistencyPct,
        avgDeltaToPB: "-",
      },
      trackCarStats: matchedTrackCarRows,
      recentForm: [],
      rating: glicko || undefined,
      updatedAt: new Date().toISOString(),
    };

    leaderboardList.push({
      rank: idx + 1,
      driverId,
      name: d.name,
      class: d.class,
      car: d.car,
      pacePercentage: pacePct,
      tier: getTierFromPercentage(pacePct || 105),
      consistency: consistencyPct,
      points: d.points,
    });
  });

  // Build real podium if a Results sheet provided entries for the last completed round
  let recentResultsOverride = null;
  if (lastCompletedRound && resultsByRound[lastCompletedRound.id]) {
    const classEntries = resultsByRound[lastCompletedRound.id].pro?.length
      ? resultsByRound[lastCompletedRound.id].pro
      : resultsByRound[lastCompletedRound.id].proam?.length
      ? resultsByRound[lastCompletedRound.id].proam
      : resultsByRound[lastCompletedRound.id].am || [];

    if (classEntries.length > 0) {
      const sortedEntries = [...classEntries].sort((a, b) => a.position - b.position);
      recentResultsOverride = {
        roundNumber: lastCompletedRound.roundNumber,
        isSpecialEvent: lastCompletedRound.isSpecialEvent,
        roundId: lastCompletedRound.id,
        seriesName: lastCompletedRound.seriesName,
        trackName: lastCompletedRound.trackName,
        format: lastCompletedRound.format,
        podium: sortedEntries.slice(0, 3).map((e) => ({
          pos: e.position,
          name: e.name,
          car: e.car,
          gap: e.gap,
        })),
      };
    }
  }

  // 6. Build Precomputed Home Snapshot Doc (Single Read Serves Home Page)
  const homeSnapshot = buildLnrHomeSnapshot({
    rounds,
    seriesId: targetSeriesId,
    seasonLabel: targetSeasonLabel,
    standingsTop: {
      pro: standingsByClass.pro.slice(0, 5).map((d) => ({
        pos: d.position,
        name: d.name,
        points: d.points,
        wins: d.wins,
        podiums: d.podiums,
        car: d.car,
      })),
      proam: standingsByClass.proam.slice(0, 5).map((d) => ({
        pos: d.position,
        name: d.name,
        points: d.points,
        wins: d.wins,
        podiums: d.podiums,
        car: d.car,
      })),
      am: standingsByClass.am.slice(0, 5).map((d) => ({
        pos: d.position,
        name: d.name,
        points: d.points,
        wins: d.wins,
        podiums: d.podiums,
        car: d.car,
      })),
    },
    recentResultsOverride,
  });
  homeSnapshot.contentHash = computeHash({ rounds, standingsByClass, resultsByRound });

  // 7. Write to Firestore via Admin SDK
  try {
    const db = getFirebaseAdminDb();
    if (!db) {
      throw new Error("Firestore Admin SDK is not available in current environment");
    }

    // Check if home doc has changed
    const homeRef = db.collection("home").doc(targetSeriesId);
    const existingHomeSnap = await homeRef.get();

    if (existingHomeSnap.exists && existingHomeSnap.data()?.contentHash === homeSnapshot.contentHash) {
      console.log(`[Sync ${runId}] Home snapshot content hash unchanged. Skipping write.`);
      docsSkipped++;
    } else {
      await homeRef.set(homeSnapshot);
      docsWritten++;
      console.log(`[Sync ${runId}] Successfully wrote home/${targetSeriesId} snapshot.`);
    }

    // Write series metadata doc
    const seriesRef = db.collection("series").doc(targetSeriesId);
    await seriesRef.set(
      {
        id: targetSeriesId,
        name: "Late Night Racing ACC Series",
        shortName: "LNR ACC",
        seasonLabel: targetSeasonLabel,
        timezone: "Australia/Sydney",
        status: "active",
        roundsCount: rounds.length,
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
    docsWritten++;

    // Write round documents in a batch (<= 500)
    const batch = db.batch();
    for (const r of rounds) {
      const roundRef = db.collection("series").doc(targetSeriesId).collection("rounds").doc(r.id);
      batch.set(roundRef, r, { merge: true });
      docsWritten++;
    }

    // Write standings docs
    const standingsAllRef = db.collection("series").doc(targetSeriesId).collection("standings").doc("all");
    batch.set(standingsAllRef, {
      seriesId: targetSeriesId,
      seasonLabel: targetSeasonLabel,
      classes: standingsByClass,
      updatedAt: new Date().toISOString(),
    }, { merge: true });
    docsWritten++;

    for (const [classKey, classDrivers] of Object.entries(standingsByClass)) {
      const classRef = db.collection("series").doc(targetSeriesId).collection("standings").doc(classKey);
      batch.set(classRef, { drivers: classDrivers, updatedAt: new Date().toISOString() }, { merge: true });
      docsWritten++;
    }

    // Write round results
    for (const [rndId, classResults] of Object.entries(resultsByRound)) {
      const resultRef = db.collection("series").doc(targetSeriesId).collection("results").doc(rndId);
      batch.set(resultRef, {
        roundId: rndId,
        resultsByClass: classResults,
        updatedAt: new Date().toISOString(),
      }, { merge: true });
      docsWritten++;
    }

    // Write drivers public profile docs (Section 7.2)
    for (const drv of driversList) {
      const drvRef = db.collection("drivers").doc(drv.id);
      batch.set(drvRef, drv, { merge: true });
      docsWritten++;
    }

    // Write driverStats private telemetry docs (Section 7.2 & 7.3)
    for (const [drvId, stats] of Object.entries(driverStatsMap)) {
      const statsRef = db.collection("driverStats").doc(drvId);
      batch.set(statsRef, stats, { merge: true });
      docsWritten++;
    }

    // Write public leaderboard doc (Section 7.2)
    const leaderboardRef = db.collection("leaderboard").doc(targetSeriesId);
    batch.set(leaderboardRef, {
      seriesId: targetSeriesId,
      drivers: leaderboardList,
      updatedAt: new Date().toISOString(),
    }, { merge: true });
    docsWritten++;

    await batch.commit();

    // Log sync run
    const logRef = db.collection("syncRuns").doc(runId);
    await logRef.set({
      runId,
      startedAt,
      completedAt: new Date().toISOString(),
      status: errors.length === 0 ? "success" : "partial",
      seriesId: targetSeriesId,
      docsWritten,
      docsSkipped,
      errors,
    });
  } catch (err: any) {
    console.warn(`[Sync ${runId}] Firestore Admin write warning:`, err.message);
    errors.push(`Firestore Admin Write: ${err.message}`);
  }

  const completedAt = new Date().toISOString();
  return {
    runId,
    startedAt,
    completedAt,
    status: errors.length === 0 ? "success" : "partial",
    seriesId: targetSeriesId,
    roundsCount: rounds.length,
    docsWritten,
    docsSkipped,
    errors,
  };
}
