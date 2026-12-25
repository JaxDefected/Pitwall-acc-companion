import { ACC_TRACKS } from "../../utils/accParser";
import {
  LNR_CALENDAR_GID,
  LNR_DEFAULT_SERIES_ID,
  LNR_DEFAULT_SHEET_ID,
  parseSeriesEvent,
  resolveCarFromSeries,
  resolveTrackKey,
  sydneyToUtcIso,
} from "./mapping";

export interface LnrCalendarRow {
  rawDate: string;
  game: string;
  series: string;
  location: string;
  dow?: string;
  notes?: string;
  discordChannel?: string;
  format?: string;
}

export interface LnrCalendarRound {
  id: string;
  roundNumber: number;
  isSpecialEvent?: boolean;
  seriesGroupId: string;
  seriesGroupName: string;
  seriesName: string;
  trackKey: string;
  trackName: string;
  carKey: string;
  carName: string;
  format: string;
  dow?: string;
  startAt: string;
  sessions: {
    practiceAt: string;
    qualifyingAt: string;
    raceAt: string;
    race2At?: string;
  };
  status: "upcoming" | "live" | "completed";
  notes?: string;
}

export interface LnrHomeSnapshot {
  seriesId: string;
  seasonLabel: string;
  nextRound: {
    roundNumber: number;
    isSpecialEvent?: boolean;
    roundId: string;
    seriesName: string;
    trackKey: string;
    trackName: string;
    carKey: string;
    carName: string;
    format: string;
    startAt: string;
    sessions: {
      practiceAt: string;
      qualifyingAt: string;
      raceAt: string;
      race2At?: string;
    };
    status: "upcoming" | "live" | "completed";
  } | null;
  roundTimeline: Array<{
    roundNumber: number;
    isSpecialEvent?: boolean;
    roundId: string;
    trackKey: string;
    circuitName: string;
    seriesName: string;
    status: "upcoming" | "next" | "completed" | "live";
  }>;
  upcomingRaces: Array<{
    roundNumber: number;
    isSpecialEvent?: boolean;
    roundId: string;
    trackKey: string;
    trackName: string;
    seriesName: string;
    dateFormatted: string;
    car: string;
    format: string;
  }>;
  recentResults: {
    roundNumber: number;
    isSpecialEvent?: boolean;
    roundId: string;
    seriesName: string;
    trackName: string;
    format?: string;
    podium: Array<{ pos: number; name: string; car: string; gap: string }>;
    fastestLap?: { name: string; lapTime: string };
  } | null;
  standingsTop: Record<
    string,
    Array<{
      pos: number;
      name: string;
      points: number;
      wins: number;
      podiums: number;
      car: string;
    }>
  >;
  defaultStandingsSeriesId?: string;
  availableSeries?: Array<{
    id: string;
    name: string;
    roundsCount: number;
    completedRoundsCount: number;
  }>;
  standingsBySeries?: Record<
    string,
    {
      seriesGroupId: string;
      seriesGroupName: string;
      roundsCount: number;
      completedRoundsCount: number;
      latestRoundNumber: number | null;
      classes: Record<
        string,
        Array<{
          position: number;
          driverId: string;
          name: string;
          class: string;
          car: string;
          points: number;
          wins: number;
          podiums: number;
          poles: number;
          fastestLaps: number;
          races: number;
          roundScores: Record<number, number>;
        }>
      >;
    }
  >;
  updatedAt: string;
  contentHash?: string;
}

/**
 * Snapshot of real ACC rows from LNR Google Sheet (gid=2119190192, Game='ACC').
 * Used as an immediate offline/SSR fallback while live sync refreshes from Google Sheets.
 */
export const LNR_RAW_ACC_EVENTS: LnrCalendarRow[] = [
  { rawDate: "2026-09-03 21:00", game: "ACC", series: "GT2 Marathon Series - Round 9", location: "Kyalami", dow: "Thu", format: "1 Hour" },
  { rawDate: "2026-09-06 21:00", game: "ACC", series: "Camaro Thunder Cup - Round 9", location: "Indianapolis", dow: "Sun", format: "1 Hour" },
  { rawDate: "2026-09-10 21:00", game: "ACC", series: "GT2 Marathon Series - Round 10", location: "COTA", dow: "Thu", format: "1 Hour" },
  { rawDate: "2026-09-13 21:00", game: "ACC", series: "Camaro Thunder Cup - Round 10", location: "COTA", dow: "Sun", format: "1 Hour" },
  { rawDate: "2026-09-20 21:00", game: "ACC", series: "Battle of the Brits", location: "Silverstone", dow: "Sun", format: "2 Hours" },
  { rawDate: "2026-09-24 21:00", game: "ACC", series: "GT3 Triple Crown - Round 1", location: "Monza", dow: "Thu", format: "40 Mins" },
  { rawDate: "2026-09-27 21:00", game: "ACC", series: "Ginetta GT4 Trophy - Round 1", location: "Brands Hatch", dow: "Sun", format: "30 Mins" },
  { rawDate: "2026-10-01 21:00", game: "ACC", series: "GT3 Triple Crown - Round 2", location: "Brands Hatch", dow: "Thu", format: "40 Mins" },
  { rawDate: "2026-10-04 21:00", game: "ACC", series: "Ginetta GT4 Trophy - Round 2", location: "Oulton Park", dow: "Sun", format: "30 Mins" },
  { rawDate: "2026-10-11 21:00", game: "ACC", series: "Mustangs @ the Mountain", location: "Bathurst", dow: "Sun", format: "100 Mins" },
  { rawDate: "2026-10-15 21:00", game: "ACC", series: "GT3 Triple Crown - Round 3", location: "Paul Ricard", dow: "Thu", format: "40 Mins" },
  { rawDate: "2026-10-18 21:00", game: "ACC", series: "Ginetta GT4 Trophy - Round 3", location: "Donington", dow: "Sun", format: "30 Mins" },
  { rawDate: "2026-10-22 21:00", game: "ACC", series: "GT3 Triple Crown - Round 4", location: "Nurburgring", dow: "Thu", format: "40 Mins" },
  { rawDate: "2026-10-25 21:00", game: "ACC", series: "Ginetta GT4 Trophy - Round 4", location: "Zolder", dow: "Sun", format: "30 Mins" },
  { rawDate: "2026-10-29 21:00", game: "ACC", series: "GT3 Triple Crown - Round 5", location: "Imola", dow: "Thu", format: "40 Mins" },
  { rawDate: "2026-11-01 21:00", game: "ACC", series: "Ginetta GT4 Trophy - Round 5", location: "Snetterton", dow: "Sun", format: "30 Mins" },
  { rawDate: "2026-11-05 21:00", game: "ACC", series: "ACC - 6 Hours of Monza", location: "Monza", dow: "Thu", format: "90 Mins" },
  { rawDate: "2026-11-08 21:00", game: "ACC", series: "Ginetta GT4 Trophy - Round 6", location: "Misano", dow: "Sun", format: "30 Mins" },
  { rawDate: "2026-11-12 21:00", game: "ACC", series: "GT3 Triple Crown - Round 6", location: "Misano", dow: "Thu", format: "40 Mins" },
  { rawDate: "2026-11-15 21:00", game: "ACC", series: "Ginetta GT4 Trophy - Round 7", location: "Nurburgring", dow: "Sun", format: "30 Mins" },
  { rawDate: "2026-11-19 21:00", game: "ACC", series: "GT3 Triple Crown - Round 7", location: "Barcelona", dow: "Thu", format: "40 Mins" },
  { rawDate: "2026-11-22 21:00", game: "ACC", series: "Ginetta GT4 Trophy - Round 8", location: "Imola", dow: "Sun", format: "30 Mins" },
  { rawDate: "2026-11-26 21:00", game: "ACC", series: "GT3 Triple Crown - Round 8", location: "Bathurst", dow: "Thu", format: "40 Mins" },
  { rawDate: "2026-11-29 21:00", game: "ACC", series: "Ginetta GT4 Trophy - Round 9", location: "Barcelona", dow: "Sun", format: "30 Mins" },
  { rawDate: "2026-12-03 21:00", game: "ACC", series: "GT3 Triple Crown - Round 9", location: "Silverstone", dow: "Thu", format: "40 Mins" },
  { rawDate: "2026-12-06 21:00", game: "ACC", series: "Ginetta GT4 Trophy - Round 10", location: "Paul Ricard", dow: "Sun", format: "30 Mins" },
  { rawDate: "2026-12-10 21:00", game: "ACC", series: "GT3 Triple Crown - Round 10", location: "Spa", dow: "Thu", format: "40 Mins" },
  { rawDate: "2026-12-13 21:00", game: "ACC", series: "Valenica @ Sunset", location: "Valencia", dow: "Sun", format: "90 Mins" },
  { rawDate: "2026-12-17 21:00", game: "ACC", series: "Raging Bulls Cup - Round 1", location: "Bathurst", dow: "Thu", format: "40 Mins" },
  { rawDate: "2026-12-20 21:00", game: "ACC", series: "GT4 World Tour- Alpine - Round 1", location: "Brands Hatch", dow: "Sun", format: "30 Mins" },
  { rawDate: "2027-01-03 21:00", game: "ACC", series: "New Year 100", location: "Suzuka", dow: "Sun", format: "" },
  { rawDate: "2027-01-07 21:00", game: "ACC", series: "Raging Bulls Cup - Round 2", location: "Brands Hatch", dow: "Thu", format: "40 Mins" },
  { rawDate: "2027-01-10 21:00", game: "ACC", series: "GT4 World Tour Aston Martin - Round 2", location: "Silverstone", dow: "Sun", format: "30 Mins" },
];

export function splitCsvLine(line: string): string[] {
  const values: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      values.push(current);
      current = "";
    } else {
      current += char;
    }
  }
  values.push(current);
  return values;
}

export function parseCsv(csvText: string): Record<string, string>[] {
  const lines = csvText.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) return [];

  const headers = splitCsvLine(lines[0]).map((h) => h.trim());
  const rows: Record<string, string>[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values = splitCsvLine(lines[i]);
    if (values.length === 0) continue;
    const row: Record<string, string> = {};
    headers.forEach((header, idx) => {
      row[header] = (values[idx] || "").trim();
    });
    rows.push(row);
  }

  return rows;
}

/**
 * Fetches official LNR Calendar rows directly from Google Sheets (gid=2119190192).
 * Strictly filters Column B for 'ACC' and excludes break weeks / rows without a track location.
 */
export async function fetchLnrCalendarRows(
  sheetId: string = LNR_DEFAULT_SHEET_ID,
  gid: string = LNR_CALENDAR_GID
): Promise<LnrCalendarRow[]> {
  try {
    const query = encodeURIComponent(
      "SELECT A, B, C, D, E, F, G, H WHERE B = 'ACC' AND C IS NOT NULL ORDER BY A ASC"
    );
    const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:json&gid=${gid}&tq=${query}`;
    const res = await fetch(url);
    if (res.ok) {
      const text = await res.text();
      const match = text.match(/google\.visualization\.Query\.setResponse\(([\s\S]*)\);?/);
      if (match) {
        const data = JSON.parse(match[1]);
        const rows = data.table?.rows || [];
        const results: LnrCalendarRow[] = [];
        for (const row of rows) {
          const rawDate = String(row.c?.[0]?.f || row.c?.[0]?.v || "").replace(/\u00a0/g, " ").trim();
          const game = String(row.c?.[1]?.v || "").trim();
          if (game.toUpperCase() !== "ACC") continue;

          const series = String(row.c?.[2]?.v || "").trim();
          const location = String(row.c?.[3]?.v || "").trim();
          if (!location || series.toLowerCase().includes("break week")) continue;

          results.push({
            rawDate,
            game,
            series,
            location,
            dow: String(row.c?.[4]?.v || "").trim(),
            notes: String(row.c?.[5]?.v || "").trim(),
            discordChannel: String(row.c?.[6]?.v || "").trim(),
            format: String(row.c?.[7]?.v || "").trim(),
          });
        }
        if (results.length > 0) {
          return results;
        }
      }
    }
  } catch (err: any) {
    console.warn("[LNR Calendar] GViz fetch failed, trying CSV export:", err?.message || err);
  }

  try {
    const url = `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv&gid=${gid}`;
    const res = await fetch(url);
    if (res.ok) {
      const text = await res.text();
      const rows = parseCsv(text);
      const filtered: LnrCalendarRow[] = [];
      for (const r of rows) {
        const game = (r.Game || r.game || "").trim();
        const location = (r.Location || r.location || "").trim();
        const series = (r.Series || r.series || "").trim();
        if (game.toUpperCase() !== "ACC" || !location || series.toLowerCase().includes("break week")) {
          continue;
        }
        filtered.push({
          rawDate: (r["Event Date-TIme (Syd)"] || r["Event Date-TIme (Syd) "] || "").replace(/\u00a0/g, " ").trim(),
          game,
          series,
          location,
          dow: (r.DOW || r.dow || "").trim(),
          notes: (r.Notes || r.notes || "").trim(),
          discordChannel: (r["discord channel ID"] || "").trim(),
          format: (r["Race Format"] || r.format || "").trim(),
        });
      }
      if (filtered.length > 0) return filtered;
    }
  } catch (err: any) {
    console.warn("[LNR Calendar] CSV export failed:", err?.message || err);
  }

  return [];
}

/**
 * Converts normalized LNR rows into sorted LnrCalendarRound objects with dynamic statuses.
 */
export function buildLnrRounds(rows: LnrCalendarRow[], nowMs: number = Date.now()): LnrCalendarRound[] {
  const valid = rows.filter(
    (r) =>
      (r.game || "").trim().toUpperCase() === "ACC" &&
      Boolean((r.location || "").trim()) &&
      !String(r.series || "").toLowerCase().includes("break week")
  );

  const sorted = [...valid].sort((a, b) => {
    const aMs = new Date(sydneyToUtcIso(a.rawDate) || 0).getTime();
    const bMs = new Date(sydneyToUtcIso(b.rawDate) || 0).getTime();
    return aMs - bMs;
  });

  return sorted.map((row, idx) => {
    const startAtUtc = sydneyToUtcIso(row.rawDate);
    const raceTimeMs = startAtUtc ? new Date(startAtUtc).getTime() : 0;

    const practiceAt = raceTimeMs ? new Date(raceTimeMs - 60 * 60 * 1000).toISOString() : "";
    const qualifyingAt = raceTimeMs ? new Date(raceTimeMs - 15 * 60 * 1000).toISOString() : "";

    let status: "upcoming" | "live" | "completed" = "upcoming";
    if (raceTimeMs && nowMs > raceTimeMs + 2 * 3600 * 1000) {
      status = "completed";
    } else if (raceTimeMs && nowMs >= raceTimeMs && nowMs <= raceTimeMs + 2 * 3600 * 1000) {
      status = "live";
    }

    const trackKey = resolveTrackKey(row.location);
    const { carKey, carName } = resolveCarFromSeries(row.series);
    const parsedSeries = parseSeriesEvent(row.series);
    const roundNumber = parsedSeries.roundNumber ?? idx + 1;
    const isSpecialEvent = parsedSeries.isSpecialEvent;
    const roundId = `r${String(idx + 1).padStart(2, "0")}`;

    return {
      id: roundId,
      roundNumber,
      isSpecialEvent,
      seriesGroupId: parsedSeries.seriesGroupId,
      seriesGroupName: parsedSeries.seriesGroupName,
      seriesName: row.series || "LNR ACC Event",
      trackKey,
      trackName: row.location || ACC_TRACKS[trackKey] || trackKey,
      carKey,
      carName,
      format: row.format || "Endurance",
      dow: row.dow || undefined,
      startAt: startAtUtc || new Date(nowMs).toISOString(),
      sessions: {
        practiceAt,
        qualifyingAt,
        raceAt: startAtUtc,
      },
      status,
      notes: row.notes || undefined,
    };
  });
}

export function getDefaultLnrRounds(nowMs: number = Date.now()): LnrCalendarRound[] {
  return buildLnrRounds(LNR_RAW_ACC_EVENTS, nowMs);
}

let cachedFeedPromise: Promise<{ source: string; rounds: LnrCalendarRound[]; snapshot: LnrHomeSnapshot; league?: any }> | null = null;
let cachedFeedTimestamp = 0;
const FEED_CACHE_TTL_MS = 60 * 1000;

/**
 * Fetches live LNR ACC calendar rounds (shared in-flight & 60s TTL cache for client hooks).
 * Tries same-origin /api/lnr-calendar first, then direct Google Sheets GViz JSON, then built-in fallback.
 */
export async function fetchLiveLnrFeed(
  seriesId: string = LNR_DEFAULT_SERIES_ID,
  sheetId: string = LNR_DEFAULT_SHEET_ID
): Promise<{ source: string; rounds: LnrCalendarRound[]; snapshot: LnrHomeSnapshot; league?: any }> {
  const now = Date.now();
  if (cachedFeedPromise && now - cachedFeedTimestamp < FEED_CACHE_TTL_MS) {
    return cachedFeedPromise;
  }

  cachedFeedTimestamp = now;
  cachedFeedPromise = (async () => {
    // 1. Same-origin API route (works in Vercel production & local Express dev server)
    try {
      const apiRes = await fetch(`/api/lnr-calendar?seriesId=${encodeURIComponent(seriesId)}&sheetId=${encodeURIComponent(sheetId)}`);
      if (apiRes.ok) {
        const contentType = apiRes.headers.get("content-type") || "";
        if (contentType.includes("application/json")) {
          const data = await apiRes.json();
          if (Array.isArray(data.rounds) && data.rounds.length > 0 && data.snapshot) {
            return {
              source: data.source || "api",
              rounds: data.rounds as LnrCalendarRound[],
              snapshot: data.snapshot as LnrHomeSnapshot,
              league: data.league || null,
            };
          }
        }
      }
    } catch {
      // Fall through to direct Google Sheets fetch
    }

    // 2. Direct Google Sheets GViz JSON query (strictly Column B == 'ACC')
    try {
      const rows = await fetchLnrCalendarRows(sheetId, LNR_CALENDAR_GID);
      if (rows.length > 0) {
        const rounds = buildLnrRounds(rows, Date.now());
        let league: any = null;
        try {
          const { fetchLivePaceAndResults } = await import("./lnrPaceAndResults");
          league = await fetchLivePaceAndResults(rounds);
        } catch {
          league = null;
        }
        const activeStandings =
          league?.standingsBySeries?.[league.defaultStandingsSeriesId]?.classes || null;
        const snapshot = buildLnrHomeSnapshot({
          rounds,
          seriesId,
          standingsTop: activeStandings
            ? {
                pro: activeStandings.pro.slice(0, 5).map((d: any) => ({
                  pos: d.position,
                  name: d.name,
                  points: d.points,
                  wins: d.wins,
                  podiums: d.podiums,
                  car: d.car,
                })),
                proam: activeStandings.proam.slice(0, 5).map((d: any) => ({
                  pos: d.position,
                  name: d.name,
                  points: d.points,
                  wins: d.wins,
                  podiums: d.podiums,
                  car: d.car,
                })),
                am: activeStandings.am.slice(0, 5).map((d: any) => ({
                  pos: d.position,
                  name: d.name,
                  points: d.points,
                  wins: d.wins,
                  podiums: d.podiums,
                  car: d.car,
                })),
              }
            : undefined,
          recentResultsOverride: league?.recentResults || null,
        });
        if (league) {
          snapshot.defaultStandingsSeriesId = league.defaultStandingsSeriesId;
          snapshot.availableSeries = league.availableSeries;
          snapshot.standingsBySeries = league.standingsBySeries;
        }
        return { source: "google-sheets", rounds, snapshot, league };
      }
    } catch {
      // Fall through to offline fallback
    }

    // 3. Built-in real LNR ACC events snapshot (dynamically status-computed)
    const rounds = getDefaultLnrRounds(Date.now());
    const snapshot = buildLnrHomeSnapshot({ rounds, seriesId });
    return { source: "fallback", rounds, snapshot, league: null };
  })();

  return cachedFeedPromise;
}

/**
 * Builds a complete HomeSnapshot from parsed LNR rounds, centered chronologically around the next race.
 */
export function buildLnrHomeSnapshot(params: {
  rounds: LnrCalendarRound[];
  seriesId?: string;
  seasonLabel?: string;
  standingsTop?: LnrHomeSnapshot["standingsTop"];
  recentResultsOverride?: LnrHomeSnapshot["recentResults"] | null;
  updatedAt?: string;
}): LnrHomeSnapshot {
  const {
    rounds,
    seriesId = LNR_DEFAULT_SERIES_ID,
    seasonLabel = "LNR ACC Championship",
    standingsTop = { pro: [], proam: [], am: [] },
    recentResultsOverride = null,
    updatedAt = new Date().toISOString(),
  } = params;

  const nextIdx = rounds.findIndex((r) => r.status === "live" || r.status === "upcoming");
  const resolvedNextIdx = nextIdx >= 0 ? nextIdx : Math.max(0, rounds.length - 1);
  const nextRound = rounds[resolvedNextIdx] || null;

  // Show a balanced 10-round window centered around the current/next race (up to 3 prior completed + next + upcoming)
  const timelineStart = Math.max(0, Math.min(resolvedNextIdx - 3, Math.max(0, rounds.length - 10)));
  const timelineSlice = rounds.slice(timelineStart, timelineStart + 10);

  const lastCompleted = [...rounds].reverse().find((r) => r.status === "completed") || null;

  const upcomingRaces = rounds
    .filter((r) => r.status === "upcoming" && r.id !== nextRound?.id)
    .slice(0, 5)
    .map((r) => ({
      roundNumber: r.roundNumber,
      isSpecialEvent: r.isSpecialEvent,
      roundId: r.id,
      trackKey: r.trackKey,
      trackName: r.trackName,
      seriesName: r.seriesName,
      dateFormatted: r.startAt
        ? new Intl.DateTimeFormat("en-AU", {
            month: "short",
            day: "numeric",
            timeZone: "Australia/Sydney",
          }).format(new Date(r.startAt))
        : "",
      car: r.carName,
      format: r.format,
    }));

  const recentResults: LnrHomeSnapshot["recentResults"] =
    recentResultsOverride ||
    (lastCompleted
      ? {
          roundNumber: lastCompleted.roundNumber,
          isSpecialEvent: lastCompleted.isSpecialEvent,
          roundId: lastCompleted.id,
          seriesName: lastCompleted.seriesName,
          trackName: lastCompleted.trackName,
          format: lastCompleted.format,
          podium: [],
        }
      : null);

  return {
    seriesId,
    seasonLabel,
    nextRound: nextRound
      ? {
          roundNumber: nextRound.roundNumber,
          isSpecialEvent: nextRound.isSpecialEvent,
          roundId: nextRound.id,
          seriesName: nextRound.seriesName,
          trackKey: nextRound.trackKey,
          trackName: nextRound.trackName,
          carKey: nextRound.carKey,
          carName: nextRound.carName,
          format: nextRound.format,
          startAt: nextRound.startAt,
          sessions: nextRound.sessions,
          status: nextRound.status,
        }
      : null,
    roundTimeline: timelineSlice.map((r) => ({
      roundNumber: r.roundNumber,
      isSpecialEvent: r.isSpecialEvent,
      roundId: r.id,
      trackKey: r.trackKey,
      circuitName: r.trackName,
      seriesName: r.seriesName,
      status: r.id === nextRound?.id ? "next" : r.status,
    })),
    upcomingRaces,
    recentResults,
    standingsTop,
    updatedAt,
  };
}
