import { ACC_TRACKS } from "../../utils/accParser";
import type { LnrCalendarRound, LnrHomeSnapshot } from "./lnrCalendar";
import { parseCsv } from "./lnrCalendar";
import {
  canonicalizeDriverId,
  LNR_PACE_SHEET_ID,
  resolveTrackKey,
} from "./mapping";
import {
  canonicalizeLnrDriverName,
  getDriverRating,
  isObserverOrBotDriver,
  LnrDriverClass,
  pointsForPosition,
  resolveDriverSeriesClass,
} from "./seriesRoster";

export type PaceTier = "Alien" | "Competitive" | "Good" | "Midpack" | "Developing";

export interface SeriesDriverStanding {
  position: number;
  driverId: string;
  name: string;
  class: LnrDriverClass;
  car: string;
  points: number;
  wins: number;
  podiums: number;
  poles: number;
  fastestLaps: number;
  races: number;
  roundScores: Record<number, number>;
}

export interface SeriesStandingsBundle {
  seriesGroupId: string;
  seriesGroupName: string;
  roundsCount: number;
  completedRoundsCount: number;
  latestRoundNumber: number | null;
  classes: {
    pro: SeriesDriverStanding[];
    proam: SeriesDriverStanding[];
    am: SeriesDriverStanding[];
  };
}

export interface RoundClassificationDriver {
  position: number;
  overallPosition: number;
  driverId: string;
  name: string;
  class: LnrDriverClass;
  car: string;
  gap: string;
  laps: number;
  bestLap: string;
  bestLapMs: number;
  points: number;
  qualifyingPos?: number;
  status: "FINISHED" | "DNF" | "DNS" | "DSQ";
}

export interface RoundResultBundle {
  roundId: string;
  roundNumber: number;
  seriesGroupId: string;
  seriesGroupName: string;
  seriesName: string;
  trackName: string;
  trackKey: string;
  resultFile?: string;
  status: "completed" | "upcoming" | "live";
  resultsByClass: {
    pro: RoundClassificationDriver[];
    proam: RoundClassificationDriver[];
    am: RoundClassificationDriver[];
  };
  fastestLap?: {
    driver: string;
    lapTime: string;
    car: string;
  };
}

export interface ComputedDriverStats {
  id: string;
  name: string;
  class: LnrDriverClass;
  car: string;
  rating?: number;
  paceConfidence?: string;
  paceForm?: number;
  cleanLapRate?: number;
  consistencyMs?: number;
  paceRank?: number;
  seasonRecord: {
    races: number;
    wins: number;
    podiums: number;
    poles: number;
    fastestLaps: number;
    avgQuali: number;
    avgFinish: number;
    points: number;
    championshipPos: number;
  };
  overallPace: {
    percentage: number;
    tier: PaceTier;
    consistency: number;
    avgDeltaToPB: string;
  };
  trackPace: Array<{
    track: string;
    trackKey: string;
    bestLap: string;
    pacePercentage: number;
    tier: PaceTier;
  }>;
  trackCarStats: Array<{
    track: string;
    trackKey: string;
    car: string;
    races: number;
    wins: number;
    podiums: number;
    bestLap: string;
    pacePercentage: number;
    tier: PaceTier;
  }>;
  recentForm: Array<{
    roundNumber: number;
    roundId: string;
    trackName: string;
    finishPos: number;
    points: number;
  }>;
  history: Array<{
    roundNumber: number;
    roundId: string;
    trackName: string;
    car: string;
    qualifyingPos: number;
    finishPos: number;
    points: number;
    penalties: number;
    status: "FINISHED" | "DNF" | "DNS" | "DSQ";
  }>;
}

export interface ComputedLeaderboardEntry {
  rank: number;
  driverId: string;
  name: string;
  class: LnrDriverClass;
  car: string;
  rating?: number;
  pacePercentage: number;
  tier: PaceTier;
  paceConfidence: string;
  paceForm?: number;
  consistency: number;
  races: number;
  points: number;
}

export interface LeaguePaceAndResultsBundle {
  defaultStandingsSeriesId: string;
  availableSeries: Array<{
    id: string;
    name: string;
    roundsCount: number;
    completedRoundsCount: number;
  }>;
  standingsBySeries: Record<string, SeriesStandingsBundle>;
  resultsByRound: Record<string, RoundResultBundle>;
  recentResults: LnrHomeSnapshot["recentResults"];
  drivers: ComputedDriverStats[];
  leaderboard: ComputedLeaderboardEntry[];
  updatedAt: string;
}

/**
 * Maps official LNR PaceIndex = (ReferenceLapTimeMs / LapTimeMs) * 100 (higher is faster)
 * to display pace tiers aligned with ACC LFM reference bands.
 */
export function getTierFromPaceIndex(paceIndex: number): PaceTier {
  if (!Number.isFinite(paceIndex) || paceIndex <= 0) return "Developing";
  if (paceIndex >= 98.5) return "Alien";
  if (paceIndex >= 97.0) return "Competitive";
  if (paceIndex >= 95.5) return "Good";
  if (paceIndex >= 94.0) return "Midpack";
  return "Developing";
}

export function consistencyScoreFromMs(consistencyMs: number): number {
  if (!Number.isFinite(consistencyMs) || consistencyMs <= 0) return 0;
  // ~200ms MAD => ~98%, ~500ms => ~94%, ~1000ms => ~87%
  const raw = 100 - consistencyMs / 80;
  return Math.round(Math.max(50, Math.min(99.9, raw)) * 10) / 10;
}

export function msToLapTime(msRaw: number | string): string {
  const ms = typeof msRaw === "number" ? msRaw : parseFloat(String(msRaw || ""));
  if (!Number.isFinite(ms) || ms <= 0 || ms > 3_600_000) return "-";
  const minutes = Math.floor(ms / 60_000);
  const seconds = Math.floor((ms % 60_000) / 1000);
  const millis = Math.round(ms % 1000);
  return `${minutes}:${String(seconds).padStart(2, "0")}.${String(millis).padStart(3, "0")}`;
}

export function parseResultFileMeta(resultFile: string): {
  dateStr: string;
  hhmmss: number;
  sessionType: "R" | "Q" | "FP" | "OTHER";
} | null {
  const clean = (resultFile || "").trim();
  const m = clean.match(/^(\d{2})(\d{2})(\d{2})_(\d{6})_([A-Z]+)\.json$/i);
  if (!m) return null;
  const [, yy, mm, dd, hhmmss, ses] = m;
  const upperSes = ses.toUpperCase();
  const sessionType =
    upperSes === "R" ? "R" : upperSes === "Q" ? "Q" : upperSes === "FP" ? "FP" : "OTHER";
  return {
    dateStr: `20${yy}-${mm}-${dd}`,
    hhmmss: parseInt(hhmmss, 10),
    sessionType,
  };
}

function toSydneyDateString(isoStr: string): string {
  if (!isoStr) return "";
  try {
    const d = new Date(isoStr);
    if (isNaN(d.getTime())) return "";
    // en-CA produces YYYY-MM-DD cleanly
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Australia/Sydney",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(d);
  } catch {
    return "";
  }
}

interface SessionFileGroup {
  resultFile: string;
  dateStr: string;
  hhmmss: number;
  sessionType: "R" | "Q" | "FP" | "OTHER";
  trackKey: string;
  rows: Record<string, string>[];
}

function groupSessionResultFiles(sessionResultRows: Record<string, string>[]): SessionFileGroup[] {
  const byFile = new Map<string, SessionFileGroup>();

  for (const row of sessionResultRows) {
    const resultFile = (row.ResultFile || row.resultFile || "").trim();
    if (!resultFile) continue;
    const meta = parseResultFileMeta(resultFile);
    if (!meta || (meta.sessionType !== "R" && meta.sessionType !== "Q")) continue;

    const rawTrack = (row.Track || row.track || "").trim();
    const trackKey = resolveTrackKey(rawTrack);
    const driverName = (row.LeagueDriver || row.Driver || "").trim();
    if (isObserverOrBotDriver(driverName)) continue;

    let group = byFile.get(resultFile);
    if (!group) {
      group = {
        resultFile,
        dateStr: meta.dateStr,
        hhmmss: meta.hhmmss,
        sessionType: meta.sessionType,
        trackKey,
        rows: [],
      };
      byFile.set(resultFile, group);
    }
    group.rows.push(row);
  }

  return Array.from(byFile.values()).filter((g) => g.rows.length > 0);
}

function pickBestRaceFile(
  groups: SessionFileGroup[],
  sydneyDate: string,
  trackKey: string
): SessionFileGroup | null {
  const exact = groups.filter(
    (g) => g.sessionType === "R" && g.dateStr === sydneyDate && g.trackKey === trackKey
  );
  if (exact.length === 0) return null;
  // Evening LNR races run ~21:30–23:30 Sydney; prefer >= 19:00 and highest classified car count
  const sorted = [...exact].sort((a, b) => {
    const aEvening = a.hhmmss >= 190000 ? 1 : 0;
    const bEvening = b.hhmmss >= 190000 ? 1 : 0;
    if (aEvening !== bEvening) return bEvening - aEvening;
    if (b.rows.length !== a.rows.length) return b.rows.length - a.rows.length;
    return b.hhmmss - a.hhmmss;
  });
  return sorted[0];
}

function pickMatchingQualiFile(
  groups: SessionFileGroup[],
  raceFile: SessionFileGroup
): SessionFileGroup | null {
  const candidates = groups.filter(
    (g) =>
      g.sessionType === "Q" &&
      g.dateStr === raceFile.dateStr &&
      g.trackKey === raceFile.trackKey &&
      g.hhmmss <= raceFile.hhmmss
  );
  if (candidates.length === 0) return null;
  candidates.sort((a, b) => b.hhmmss - a.hhmmss);
  return candidates[0];
}

export function buildLeaguePaceAndResults(params: {
  rounds: LnrCalendarRound[];
  sessionResultRows: Record<string, string>[];
  paceMetricsRows: Record<string, string>[];
  trackCarRows: Record<string, string>[];
}): LeaguePaceAndResultsBundle {
  const { rounds, sessionResultRows, paceMetricsRows, trackCarRows } = params;
  const sessionGroups = groupSessionResultFiles(sessionResultRows);

  const resultsByRound: Record<string, RoundResultBundle> = {};
  const standingsBySeries: Record<string, SeriesStandingsBundle> = {};

  // Pre-seed series buckets from Calendar rounds (excluding Special Events from championship tables)
  for (const round of rounds) {
    if (round.isSpecialEvent) continue;
    if (!standingsBySeries[round.seriesGroupId]) {
      standingsBySeries[round.seriesGroupId] = {
        seriesGroupId: round.seriesGroupId,
        seriesGroupName: round.seriesGroupName,
        roundsCount: 0,
        completedRoundsCount: 0,
        latestRoundNumber: null,
        classes: { pro: [], proam: [], am: [] },
      };
    }
    standingsBySeries[round.seriesGroupId].roundsCount += 1;
    if (round.status === "completed") {
      standingsBySeries[round.seriesGroupId].completedRoundsCount += 1;
    }
  }

  // Track cumulative driver stats across ALL matched completed races + series standings accumulators
  const seriesStandingAccum: Record<
    string,
    Record<string, SeriesDriverStanding>
  > = {};
  const driverGlobalRaceStats: Record<
    string,
    {
      name: string;
      car: string;
      races: number;
      wins: number;
      podiums: number;
      poles: number;
      fastestLaps: number;
      qualiSum: number;
      qualiCount: number;
      finishSum: number;
      points: number;
      history: ComputedDriverStats["history"];
    }
  > = {};

  let latestMatchedRecentResult: LnrHomeSnapshot["recentResults"] = null;

  for (const round of rounds) {
    const sydneyDate = toSydneyDateString(round.startAt);
    const raceGroup = sydneyDate
      ? pickBestRaceFile(sessionGroups, sydneyDate, round.trackKey)
      : null;

    if (!raceGroup) continue;

    const qualiGroup = pickMatchingQualiFile(sessionGroups, raceGroup);
    const qualiGridByDriver = new Map<string, number>();
    let poleDriverName = "";
    if (qualiGroup) {
      const sortedQ = [...qualiGroup.rows].sort(
        (a, b) => (parseInt(a.Position || "999", 10) || 999) - (parseInt(b.Position || "999", 10) || 999)
      );
      sortedQ.forEach((qr, qIdx) => {
        const dName = canonicalizeLnrDriverName(qr.LeagueDriver || qr.Driver || "");
        if (!dName || isObserverOrBotDriver(dName)) return;
        const qPos = parseInt(qr.Position || "", 10) || qIdx + 1;
        qualiGridByDriver.set(dName.toLowerCase(), qPos);
        if (qIdx === 0 || qPos === 1) poleDriverName = dName;
      });
    }

    // Deduplicate & sort classified race rows by server Position
    const sortedRaceRows = [...raceGroup.rows]
      .sort(
        (a, b) => (parseInt(a.Position || "999", 10) || 999) - (parseInt(b.Position || "999", 10) || 999)
      );

    const leaderLaps = parseInt(sortedRaceRows[0]?.LapCount || "0", 10) || 0;
    let fastestLapMs = Infinity;
    let fastestLapDriver = "";
    let fastestLapCar = "";

    for (const row of sortedRaceRows) {
      const bl = parseInt(row.BestLapMs || "0", 10) || 0;
      if (bl > 10_000 && bl < fastestLapMs) {
        fastestLapMs = bl;
        fastestLapDriver = canonicalizeLnrDriverName(row.LeagueDriver || row.Driver || "");
        fastestLapCar = (row.CarModel || "").trim() || round.carName;
      }
    }

    // Group by series class (pro | proam | am) and assign within-class position & championship points
    const classBuckets: Record<LnrDriverClass, RoundClassificationDriver[]> = {
      pro: [],
      proam: [],
      am: [],
    };
    const allOverallEntries: RoundClassificationDriver[] = [];

    sortedRaceRows.forEach((row, idx) => {
      const name = canonicalizeLnrDriverName(row.LeagueDriver || row.Driver || "");
      if (!name || isObserverOrBotDriver(name)) return;
      const driverId = canonicalizeDriverId(name);
      const driverClass = resolveDriverSeriesClass(name, round.seriesGroupId);
      const overallPos = parseInt(row.Position || "", 10) || idx + 1;
      const laps = parseInt(row.LapCount || "0", 10) || 0;
      const car = (row.CarModel || "").trim() || round.carName;
      const blMs = parseInt(row.BestLapMs || "0", 10) || 0;
      const bestLap = msToLapTime(blMs);
      const gapMs = parseInt(row.GapMs || "0", 10) || 0;

      let gap = "-";
      if (idx === 0) {
        gap = "Winner";
      } else if (leaderLaps > 0 && laps < leaderLaps) {
        const diff = leaderLaps - laps;
        gap = `+${diff} ${diff === 1 ? "lap" : "laps"}`;
      } else if (gapMs > 0 && gapMs < 100_000_000) {
        gap = `+${(gapMs / 1000).toFixed(3)}s`;
      } else if (laps > 0 && leaderLaps > 0 && laps === leaderLaps) {
        gap = "Lead lap";
      }

      const entry: RoundClassificationDriver = {
        position: 0, // filled per-class below
        overallPosition: overallPos,
        driverId,
        name,
        class: driverClass,
        car,
        gap,
        laps,
        bestLap,
        bestLapMs: blMs,
        points: 0,
        qualifyingPos: qualiGridByDriver.get(name.toLowerCase()),
        status: laps > 0 ? "FINISHED" : "DNF",
      };

      classBuckets[driverClass].push(entry);
      allOverallEntries.push(entry);
    });

    // Score each class independently for championship rounds (or overall position if special event)
    (["pro", "proam", "am"] as const).forEach((cls) => {
      classBuckets[cls].forEach((entry, clsIdx) => {
        entry.position = clsIdx + 1;
        entry.points = !round.isSpecialEvent && entry.laps > 0 ? pointsForPosition(entry.position) : 0;

        // Global driver record update
        if (!driverGlobalRaceStats[entry.driverId]) {
          driverGlobalRaceStats[entry.driverId] = {
            name: entry.name,
            car: entry.car,
            races: 0,
            wins: 0,
            podiums: 0,
            poles: 0,
            fastestLaps: 0,
            qualiSum: 0,
            qualiCount: 0,
            finishSum: 0,
            points: 0,
            history: [],
          };
        }
        const g = driverGlobalRaceStats[entry.driverId];
        g.car = entry.car || g.car;
        g.races += 1;
        if (entry.position === 1) g.wins += 1;
        if (entry.position <= 3) g.podiums += 1;
        if (poleDriverName && entry.name.toLowerCase() === poleDriverName.toLowerCase()) g.poles += 1;
        if (fastestLapDriver && entry.name.toLowerCase() === fastestLapDriver.toLowerCase()) g.fastestLaps += 1;
        if (entry.qualifyingPos) {
          g.qualiSum += entry.qualifyingPos;
          g.qualiCount += 1;
        }
        g.finishSum += entry.overallPosition;
        g.points += entry.points;
        g.history.push({
          roundNumber: round.roundNumber,
          roundId: round.id,
          trackName: round.trackName,
          car: entry.car,
          qualifyingPos: entry.qualifyingPos || entry.overallPosition,
          finishPos: entry.overallPosition,
          points: entry.points,
          penalties: 0,
          status: entry.status,
        });

        // Per-series standings accumulation (strictly determined by seriesGroupId + roundNumber)
        if (!round.isSpecialEvent) {
          if (!seriesStandingAccum[round.seriesGroupId]) {
            seriesStandingAccum[round.seriesGroupId] = {};
          }
          const sMap = seriesStandingAccum[round.seriesGroupId];
          if (!sMap[entry.driverId]) {
            sMap[entry.driverId] = {
              position: 0,
              driverId: entry.driverId,
              name: entry.name,
              class: cls,
              car: entry.car,
              points: 0,
              wins: 0,
              podiums: 0,
              poles: 0,
              fastestLaps: 0,
              races: 0,
              roundScores: {},
            };
          }
          const st = sMap[entry.driverId];
          st.car = entry.car || st.car;
          st.points += entry.points;
          st.races += 1;
          if (entry.position === 1) st.wins += 1;
          if (entry.position <= 3) st.podiums += 1;
          if (poleDriverName && entry.name.toLowerCase() === poleDriverName.toLowerCase()) st.poles += 1;
          if (fastestLapDriver && entry.name.toLowerCase() === fastestLapDriver.toLowerCase()) st.fastestLaps += 1;
          st.roundScores[round.roundNumber] = (st.roundScores[round.roundNumber] || 0) + entry.points;
        }
      });
    });

    if (!round.isSpecialEvent && standingsBySeries[round.seriesGroupId]) {
      const currentLatest = standingsBySeries[round.seriesGroupId].latestRoundNumber || 0;
      if (round.roundNumber > currentLatest) {
        standingsBySeries[round.seriesGroupId].latestRoundNumber = round.roundNumber;
      }
    }

    const fastestLapObj =
      fastestLapMs < Infinity && fastestLapDriver
        ? {
            driver: fastestLapDriver,
            lapTime: msToLapTime(fastestLapMs),
            car: fastestLapCar,
          }
        : undefined;

    resultsByRound[round.id] = {
      roundId: round.id,
      roundNumber: round.roundNumber,
      seriesGroupId: round.seriesGroupId,
      seriesGroupName: round.seriesGroupName,
      seriesName: round.seriesName,
      trackName: round.trackName,
      trackKey: round.trackKey,
      resultFile: raceGroup.resultFile,
      status: round.status,
      resultsByClass: classBuckets,
      fastestLap: fastestLapObj,
    };

    if (round.status === "completed") {
      latestMatchedRecentResult = {
        roundNumber: round.roundNumber,
        isSpecialEvent: round.isSpecialEvent,
        roundId: round.id,
        seriesName: round.seriesName,
        trackName: round.trackName,
        format: round.format,
        podium: allOverallEntries.slice(0, 3).map((e) => ({
          pos: e.overallPosition,
          name: e.name,
          car: e.car,
          gap: e.gap,
        })),
        ...(fastestLapObj
          ? { fastestLap: { name: fastestLapObj.driver, lapTime: fastestLapObj.lapTime } }
          : {}),
      };
    }
  }

  // Finalize sorted standings per series & class
  for (const [seriesGroupId, sMap] of Object.entries(seriesStandingAccum)) {
    const bundle = standingsBySeries[seriesGroupId];
    if (!bundle) continue;

    (["pro", "proam", "am"] as const).forEach((cls) => {
      const rows = Object.values(sMap)
        .filter((d) => d.class === cls)
        .sort((a, b) => {
          if (b.points !== a.points) return b.points - a.points;
          if (b.wins !== a.wins) return b.wins - a.wins;
          return b.podiums - a.podiums;
        })
        .map((d, idx) => ({ ...d, position: idx + 1 }));
      bundle.classes[cls] = rows;
    });
  }

  // Pick default active championship series (prefer latest completed/upcoming named series)
  const orderedRoundsDesc = [...rounds].filter((r) => !r.isSpecialEvent).reverse();
  const latestWithStandings = orderedRoundsDesc.find((r) => {
    const st = standingsBySeries[r.seriesGroupId];
    return (
      st &&
      (st.classes.pro.length > 0 || st.classes.proam.length > 0 || st.classes.am.length > 0)
    );
  });
  const defaultStandingsSeriesId =
    latestWithStandings?.seriesGroupId ||
    Object.keys(standingsBySeries).slice(-1)[0] ||
    "raging-bulls-cup";

  // Build lookup of TrackCarStats per driver (prefer Race 'R' sessions, fallback best)
  const trackCarByDriver = new Map<string, ComputedDriverStats["trackCarStats"]>();
  for (const row of trackCarRows) {
    const rawName = (row.Driver || row.driver || "").trim();
    if (!rawName || isObserverOrBotDriver(rawName)) continue;
    const name = canonicalizeLnrDriverName(rawName);
    const driverId = canonicalizeDriverId(name);
    const sessionType = (row.SessionType || "").trim().toUpperCase();
    if (sessionType && sessionType !== "R" && sessionType !== "Q") continue;

    const rawTrack = (row.Track || "").trim();
    const trackKey = resolveTrackKey(rawTrack);
    const pacePct = parseFloat(row.MedianSessionPacePercent || "0") || 0;
    const bestLapMs = parseFloat(row.BestLapMs || "0") || 0;
    const races = parseInt(row.SessionCount || "1", 10) || 1;
    const car = (row.CarModel || "").trim() || "GT3 / GT4";

    if (!trackCarByDriver.has(driverId)) {
      trackCarByDriver.set(driverId, []);
    }
    const existingList = trackCarByDriver.get(driverId)!;
    // Keep one clean record per track+car (prefer 'R' over 'Q')
    const keyMatch = existingList.find((x) => x.trackKey === trackKey && x.car === car);
    if (!keyMatch) {
      existingList.push({
        track: ACC_TRACKS[trackKey] || rawTrack.replace(/_/g, " ") || trackKey,
        trackKey,
        car,
        races,
        wins: 0,
        podiums: 0,
        bestLap: msToLapTime(bestLapMs),
        pacePercentage: Math.round(pacePct * 10) / 10,
        tier: getTierFromPaceIndex(pacePct),
      });
    } else if (sessionType === "R" && pacePct > 0) {
      keyMatch.races += races;
      if (pacePct > keyMatch.pacePercentage) {
        keyMatch.pacePercentage = Math.round(pacePct * 10) / 10;
        keyMatch.tier = getTierFromPaceIndex(pacePct);
      }
      if (bestLapMs > 0) keyMatch.bestLap = msToLapTime(bestLapMs);
    }
  }

  // Build unified Drivers + Leaderboard from PaceMetrics + Active Series Ratings + Race History
  const driverMap = new Map<string, ComputedDriverStats>();

  for (const row of paceMetricsRows) {
    const rawName = (row.Driver || row.driver || "").trim();
    if (!rawName || isObserverOrBotDriver(rawName)) continue;
    const name = canonicalizeLnrDriverName(rawName);
    const driverId = canonicalizeDriverId(name);

    const paceIndex = parseFloat(row.PaceIndex || row.pacePercentage || "0") || 0;
    const paceRank = parseInt(row.PaceRank || "0", 10) || undefined;
    const paceConfidence = (row.PaceConfidence || "Low").trim();
    const paceForm = row.PaceForm !== "" ? parseFloat(row.PaceForm) : undefined;
    const consistencyMs = parseFloat(row.ConsistencyMs || "0") || 0;
    const cleanLapRaw = parseFloat(String(row.CleanLapRate || "0").replace("%", "")) || 0;
    const cleanLapRate = cleanLapRaw <= 1 ? Math.round(cleanLapRaw * 1000) / 10 : cleanLapRaw;
    const raceEventsCount = parseInt(row.RaceEventsCount || "0", 10) || 0;

    const driverClass = resolveDriverSeriesClass(name, defaultStandingsSeriesId);
    const rating = getDriverRating(name);
    const gStats = driverGlobalRaceStats[driverId];
    const tcStats = (trackCarByDriver.get(driverId) || [])
      .sort((a, b) => b.pacePercentage - a.pacePercentage)
      .slice(0, 12);

    const recentHistory = (gStats?.history || []).slice().reverse();
    const recentForm = recentHistory.slice(0, 8).map((h) => ({
      roundNumber: h.roundNumber,
      roundId: h.roundId,
      trackName: h.trackName,
      finishPos: h.finishPos,
      points: h.points,
    }));

    // Best per-track pace summary (top 8 tracks where driver has pace data)
    const trackPace = tcStats
      .filter((t) => t.pacePercentage > 0)
      .slice(0, 8)
      .map((t) => ({
        track: t.track,
        trackKey: t.trackKey,
        bestLap: t.bestLap,
        pacePercentage: t.pacePercentage,
        tier: t.tier,
      }));

    // Look up driver's standings position & points in default active series
    const defaultBundle = standingsBySeries[defaultStandingsSeriesId];
    const seriesRow =
      defaultBundle?.classes[driverClass].find((r) => r.driverId === driverId) || null;

    const totalRaces = gStats?.races || raceEventsCount;

    driverMap.set(driverId, {
      id: driverId,
      name,
      class: driverClass,
      car: seriesRow?.car || gStats?.car || tcStats[0]?.car || "ACC Series",
      rating,
      paceConfidence,
      paceForm: Number.isFinite(paceForm) ? paceForm : undefined,
      cleanLapRate,
      consistencyMs: Math.round(consistencyMs),
      paceRank,
      seasonRecord: {
        races: totalRaces,
        wins: seriesRow?.wins ?? gStats?.wins ?? 0,
        podiums: seriesRow?.podiums ?? gStats?.podiums ?? 0,
        poles: seriesRow?.poles ?? gStats?.poles ?? 0,
        fastestLaps: seriesRow?.fastestLaps ?? gStats?.fastestLaps ?? 0,
        avgQuali: gStats && gStats.qualiCount > 0 ? Math.round((gStats.qualiSum / gStats.qualiCount) * 10) / 10 : 0,
        avgFinish: gStats && gStats.races > 0 ? Math.round((gStats.finishSum / gStats.races) * 10) / 10 : 0,
        points: seriesRow?.points ?? gStats?.points ?? 0,
        championshipPos: seriesRow?.position ?? paceRank ?? 0,
      },
      overallPace: {
        percentage: Math.round(paceIndex * 100) / 100,
        tier: getTierFromPaceIndex(paceIndex),
        consistency: consistencyScoreFromMs(consistencyMs) || cleanLapRate,
        avgDeltaToPB: consistencyMs > 0 ? `±${Math.round(consistencyMs)}ms MAD` : "-",
      },
      trackPace,
      trackCarStats: tcStats,
      recentForm,
      history: recentHistory.slice(0, 12),
    });
  }

  const drivers = Array.from(driverMap.values()).sort(
    (a, b) => b.overallPace.percentage - a.overallPace.percentage
  );

  const leaderboard: ComputedLeaderboardEntry[] = drivers.map((d, idx) => ({
    rank: d.paceRank || idx + 1,
    driverId: d.id,
    name: d.name,
    class: d.class,
    car: d.car,
    rating: d.rating,
    pacePercentage: d.overallPace.percentage,
    tier: d.overallPace.tier,
    paceConfidence: d.paceConfidence || "Low",
    paceForm: d.paceForm,
    consistency: d.overallPace.consistency,
    races: d.seasonRecord.races,
    points: d.seasonRecord.points,
  }));

  const availableSeries = Object.values(standingsBySeries)
    .filter((s) => s.roundsCount > 0)
    .reverse()
    .map((s) => ({
      id: s.seriesGroupId,
      name: s.seriesGroupName,
      roundsCount: s.roundsCount,
      completedRoundsCount: s.completedRoundsCount,
    }));

  return {
    defaultStandingsSeriesId,
    availableSeries,
    standingsBySeries,
    resultsByRound,
    recentResults: latestMatchedRecentResult,
    drivers,
    leaderboard,
    updatedAt: new Date().toISOString(),
  };
}

async function fetchCsvTab(sheetId: string, tabName: string): Promise<Record<string, string>[]> {
  try {
    const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tabName)}`;
    const res = await fetch(url);
    if (!res.ok) return [];
    const text = await res.text();
    return parseCsv(text);
  } catch (err: any) {
    console.warn(`[LNR Pace] Failed to fetch tab ${tabName}:`, err?.message || err);
    return [];
  }
}

let cachedPacePromise: Promise<LeaguePaceAndResultsBundle> | null = null;
let cachedPaceAt = 0;
const PACE_CACHE_TTL_MS = 120 * 1000;

export async function fetchLivePaceAndResults(
  rounds: LnrCalendarRound[],
  paceSheetId: string = LNR_PACE_SHEET_ID
): Promise<LeaguePaceAndResultsBundle> {
  const now = Date.now();
  if (cachedPacePromise && now - cachedPaceAt < PACE_CACHE_TTL_MS) {
    return cachedPacePromise;
  }

  cachedPaceAt = now;
  cachedPacePromise = (async () => {
    const [paceMetricsRows, trackCarRows, sessionResultRows] = await Promise.all([
      fetchCsvTab(paceSheetId, "PaceMetrics"),
      fetchCsvTab(paceSheetId, "Driver_TrackCarStats"),
      fetchCsvTab(paceSheetId, "Session_Results"),
    ]);

    return buildLeaguePaceAndResults({
      rounds,
      sessionResultRows,
      paceMetricsRows,
      trackCarRows,
    });
  })();

  return cachedPacePromise;
}
