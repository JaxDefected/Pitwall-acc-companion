import crypto from "crypto";
import { initializeApp, getApps, cert, type App } from "firebase-admin/app";
import { getFirestore, type Firestore, type WriteBatch } from "firebase-admin/firestore";
import {
  LNR_CALENDAR_GID,
  LNR_DEFAULT_SERIES_ID,
  LNR_DEFAULT_SHEET_ID,
  LNR_PACE_SHEET_ID,
} from "../src/services/sync/mapping.js";
import {
  fetchLnrCalendarRows,
  buildLnrRounds,
  buildLnrHomeSnapshot,
  LNR_RAW_ACC_EVENTS,
} from "../src/services/sync/lnrCalendar.js";
import { fetchLivePaceAndResults } from "../src/services/sync/lnrPaceAndResults.js";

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
        } catch {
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

function computeHash(obj: any): string {
  return crypto.createHash("sha256").update(JSON.stringify(obj)).digest("hex");
}

async function commitBatchedWrites(
  db: Firestore,
  ops: Array<(batch: WriteBatch) => void>
): Promise<number> {
  let written = 0;
  const CHUNK_SIZE = 400;
  for (let i = 0; i < ops.length; i += CHUNK_SIZE) {
    const chunk = ops.slice(i, i + CHUNK_SIZE);
    const batch = db.batch();
    for (const op of chunk) {
      op(batch);
    }
    await batch.commit();
    written += chunk.length;
  }
  return written;
}

/**
 * Core League Calendar, Standings, Results, & Pace Sync Logic.
 */
export async function syncLeagueCalendar(options: {
  sheetId?: string;
  paceSheetId?: string;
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

  const targetPaceSheetId =
    options.paceSheetId ||
    process.env.SHEET_ID_LNR_PACE ||
    LNR_PACE_SHEET_ID;

  const targetSeriesId = options.seriesId || LNR_DEFAULT_SERIES_ID;
  const targetSeasonLabel = options.seasonLabel || "LNR ACC Championship";

  console.log(`[Sync ${runId}] Starting League Sync (cal=${targetSheetId}, pace=${targetPaceSheetId})...`);

  // 1. Fetch Calendar from Google Sheet (Strictly ACC events)
  const rawCalendarRows = await fetchLnrCalendarRows(targetSheetId, LNR_CALENDAR_GID);
  const calendarRows = rawCalendarRows.length > 0 ? rawCalendarRows : LNR_RAW_ACC_EVENTS;

  // 2. Parse and Build Rounds with seriesGroupId & seriesGroupName
  const rounds = buildLnrRounds(calendarRows, Date.now());

  // 3. Fetch & Build Real Pace, Session_Results, & Per-Series Championship Standings
  const paceAndResults = await fetchLivePaceAndResults(rounds, targetPaceSheetId);

  const activeSeriesStandings =
    paceAndResults.standingsBySeries[paceAndResults.defaultStandingsSeriesId]?.classes || {
      pro: [],
      proam: [],
      am: [],
    };

  // 4. Build Precomputed Home Snapshot Doc
  const homeSnapshot = buildLnrHomeSnapshot({
    rounds,
    seriesId: targetSeriesId,
    seasonLabel: targetSeasonLabel,
    standingsTop: {
      pro: activeSeriesStandings.pro.slice(0, 5).map((d) => ({
        pos: d.position,
        name: d.name,
        points: d.points,
        wins: d.wins,
        podiums: d.podiums,
        car: d.car,
      })),
      proam: activeSeriesStandings.proam.slice(0, 5).map((d) => ({
        pos: d.position,
        name: d.name,
        points: d.points,
        wins: d.wins,
        podiums: d.podiums,
        car: d.car,
      })),
      am: activeSeriesStandings.am.slice(0, 5).map((d) => ({
        pos: d.position,
        name: d.name,
        points: d.points,
        wins: d.wins,
        podiums: d.podiums,
        car: d.car,
      })),
    },
    recentResultsOverride: paceAndResults.recentResults,
  });

  homeSnapshot.defaultStandingsSeriesId = paceAndResults.defaultStandingsSeriesId;
  homeSnapshot.availableSeries = paceAndResults.availableSeries;
  homeSnapshot.standingsBySeries = paceAndResults.standingsBySeries;

  const contentHash = computeHash({
    rounds,
    standingsBySeries: paceAndResults.standingsBySeries,
    resultsByRound: paceAndResults.resultsByRound,
    leaderboard: paceAndResults.leaderboard,
  });
  homeSnapshot.contentHash = contentHash;

  // 5. Write to Firestore via Admin SDK in safe batches <= 500
  try {
    const db = getFirebaseAdminDb();
    if (!db) {
      throw new Error("Firestore Admin SDK is not available in current environment");
    }

    const homeRef = db.collection("home").doc(targetSeriesId);
    const existingHomeSnap = await homeRef.get();

    if (existingHomeSnap.exists && existingHomeSnap.data()?.contentHash === contentHash) {
      console.log(`[Sync ${runId}] Content hash unchanged. Skipping write.`);
      docsSkipped++;
    } else {
      await homeRef.set(homeSnapshot);
      docsWritten++;

      const ops: Array<(batch: WriteBatch) => void> = [];

      ops.push((batch) =>
        batch.set(
          db.collection("series").doc(targetSeriesId),
          {
            id: targetSeriesId,
            name: "Late Night Racing ACC Series",
            shortName: "LNR ACC",
            seasonLabel: targetSeasonLabel,
            timezone: "Australia/Sydney",
            status: "active",
            roundsCount: rounds.length,
            defaultStandingsSeriesId: paceAndResults.defaultStandingsSeriesId,
            availableSeries: paceAndResults.availableSeries,
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        )
      );

      for (const r of rounds) {
        ops.push((batch) =>
          batch.set(
            db.collection("series").doc(targetSeriesId).collection("rounds").doc(r.id),
            r,
            { merge: true }
          )
        );
      }

      // Main standings summary + multi-series breakdown
      ops.push((batch) =>
        batch.set(
          db.collection("series").doc(targetSeriesId).collection("standings").doc("all"),
          {
            seriesId: targetSeriesId,
            seasonLabel: targetSeasonLabel,
            defaultSeriesId: paceAndResults.defaultStandingsSeriesId,
            availableSeries: paceAndResults.availableSeries,
            classes: activeSeriesStandings,
            standingsBySeries: paceAndResults.standingsBySeries,
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        )
      );

      for (const clsKey of ["pro", "proam", "am"] as const) {
        ops.push((batch) =>
          batch.set(
            db.collection("series").doc(targetSeriesId).collection("standings").doc(clsKey),
            { drivers: activeSeriesStandings[clsKey], updatedAt: new Date().toISOString() },
            { merge: true }
          )
        );
      }

      // Individual championship series docs
      for (const [seriesGroupId, sBundle] of Object.entries(paceAndResults.standingsBySeries)) {
        ops.push((batch) =>
          batch.set(
            db.collection("series").doc(seriesGroupId),
            {
              id: seriesGroupId,
              name: sBundle.seriesGroupName,
              roundsCount: sBundle.roundsCount,
              completedRoundsCount: sBundle.completedRoundsCount,
              updatedAt: new Date().toISOString(),
            },
            { merge: true }
          )
        );
        ops.push((batch) =>
          batch.set(
            db.collection("series").doc(seriesGroupId).collection("standings").doc("all"),
            sBundle,
            { merge: true }
          )
        );
      }

      // Per-round race classification results
      for (const [rndId, rndResult] of Object.entries(paceAndResults.resultsByRound)) {
        ops.push((batch) =>
          batch.set(
            db.collection("series").doc(targetSeriesId).collection("results").doc(rndId),
            { ...rndResult, updatedAt: new Date().toISOString() },
            { merge: true }
          )
        );
      }

      // Driver public profile stubs & private driverStats telemetry
      for (const drv of paceAndResults.drivers) {
        ops.push((batch) =>
          batch.set(
            db.collection("drivers").doc(drv.id),
            {
              id: drv.id,
              displayName: drv.name,
              gamertag: drv.name,
              classId: drv.class,
              rating: drv.rating ?? null,
              pinnedCars: [drv.car],
              seasonSummary: drv.seasonRecord,
              updatedAt: new Date().toISOString(),
            },
            { merge: true }
          )
        );

        ops.push((batch) =>
          batch.set(
            db.collection("driverStats").doc(drv.id),
            { ...drv, updatedAt: new Date().toISOString() },
            { merge: true }
          )
        );
      }

      // Public leaderboard (headline fields only)
      ops.push((batch) =>
        batch.set(
          db.collection("leaderboard").doc(targetSeriesId),
          {
            seriesId: targetSeriesId,
            drivers: paceAndResults.leaderboard,
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        )
      );

      docsWritten += await commitBatchedWrites(db, ops);
    }

    await db.collection("syncRuns").doc(runId).set({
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

  return {
    runId,
    startedAt,
    completedAt: new Date().toISOString(),
    status: errors.length === 0 ? "success" : "partial",
    seriesId: targetSeriesId,
    roundsCount: rounds.length,
    docsWritten,
    docsSkipped,
    errors,
  };
}
