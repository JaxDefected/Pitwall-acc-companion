import { ACC_TRACKS, ACC_CARS } from "../../utils/accParser";

export const LNR_DEFAULT_SERIES_ID = "lnr-acc-s18";
export const LNR_DEFAULT_SHEET_ID = "1s9m3yWd-zBLKf4An5rAJ7sxHy9ouU4y8OZjnN9pXoEs";
export const LNR_CALENDAR_GID = "2119190192";

export const LNR_PACE_SHEET_ID = "1esx09kdOzaaplCMI4ouIYSBsayS54UlDKUq265_ADm4";
export const LNR_RACE_COMPARE_GID = "1436477991";

export interface ParsedSeriesEvent {
  seriesGroupId: string;
  seriesGroupName: string;
  roundNumber: number | null;
  isSpecialEvent: boolean;
}

/**
 * Extracts normalized championship series group + round number from LNR Calendar Col C names.
 * E.g. "GT4 World Tour- Alpine - Round 1" -> { seriesGroupId: "gt4-world-tour", seriesGroupName: "GT4 World Tour", roundNumber: 1 }
 * E.g. "Raging Bulls Cup - Round 2" -> { seriesGroupId: "raging-bulls-cup", seriesGroupName: "Raging Bulls Cup", roundNumber: 2 }
 */
export function parseSeriesEvent(rawSeriesName: string): ParsedSeriesEvent {
  const clean = (rawSeriesName || "").trim();
  const trailingRnd = clean.match(/^(.*?)\s*[-–]\s*Round\s*(\d+)\s*$/i);
  const leadingRnd = clean.match(/^Round\s*(\d+)\s*[-–]?\s*(.+)$/i);

  let roundNumber: number | null = null;
  let baseName = clean;

  if (trailingRnd) {
    baseName = trailingRnd[1].trim();
    roundNumber = parseInt(trailingRnd[2], 10);
  } else if (leadingRnd) {
    baseName = leadingRnd[2].trim();
    roundNumber = parseInt(leadingRnd[1], 10);
  } else {
    const anyRnd = clean.match(/Round\s*(\d+)/i);
    if (anyRnd) {
      roundNumber = parseInt(anyRnd[1], 10);
      baseName = clean.replace(/[-–]?\s*Round\s*\d+/i, "").trim();
    }
  }

  // Group manufacturer-rotating GT4 World Tour rounds under one GT4 World Tour championship
  if (/^gt4\s+world\s+tour\b/i.test(baseName)) {
    baseName = "GT4 World Tour";
  }

  const isSpecialEvent = roundNumber === null;
  const seriesGroupName = isSpecialEvent ? "Special Events" : baseName || clean;
  const seriesGroupId = seriesGroupName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return {
    seriesGroupId: seriesGroupId || "lnr-acc",
    seriesGroupName,
    roundNumber,
    isSpecialEvent,
  };
}

/**
 * Google Sheets column header mapping for LNR ACC Calendar & League Data.
 * 
 * Column A: Date and Time in Sydney (Event Date-TIme (Syd))
 * Column B: Game (Must be filtered strictly for 'ACC')
 * Column C: Series name (e.g. GT3 Triple Crown, Ginetta GT4 Trophy)
 * Column D: Track Location (e.g. Bathurst, Barcelona, Silverstone)
 * Column E: Day of Week (Thu, Sun)
 * Column F: Notes
 * Column G: Discord Channel ID
 * Column H: Race Format (e.g. 40 Mins, 30 Mins, 100 Mins)
 */
export const CALENDAR_SHEET_MAPPING = {
  sheetName: "LNR CAL v2",
  sheetGid: "2119190192",
  fallbackSheetNames: ["LNR CAL v2", "Calendar", "Schedule", "Rounds"],
  columns: {
    dateTime: ["Event Date-TIme (Syd) ", "Event Date-TIme (Syd)", "date", "Date", "dateTime", "DateTime"],
    game: ["Game", "game"],
    series: ["Series", "series", "Series Name", "seriesId", "Series ID"],
    location: ["Location", "location", "Track Location", "Track", "Circuit", "trackKey"],
    dow: ["DOW", "dow", "Day", "Day of Week"],
    notes: ["Notes", "notes", "Details"],
    discordChannel: ["discord channel ID", "discord", "channel", "channelId"],
    format: ["Race Format", "format", "Format", "Duration"],
    // Legacy compatibility aliases
    round: ["round", "Round", "roundNumber", "Round Number", "Rnd", "R#"],
    trackKey: ["Location", "location", "Track Location", "trackKey", "circuit", "Circuit", "Track"],
    carKey: ["carKey", "Car Key", "car", "Car", "vehicle", "Vehicle", "Car Class"],
    status: ["status", "Status", "state", "State"],
    practiceAt: ["practiceAt", "Practice", "Practice Time", "practice"],
    qualifyingAt: ["qualifyingAt", "Qualifying", "Quali Time", "qualy", "Qualifying Time"],
    raceAt: ["Event Date-TIme (Syd) ", "raceAt", "Race", "Race 1", "Race Time", "race"],
  }
};

/**
 * Converts a raw Sydney date/time string (e.g. '2026-11-26 21:00') into UTC ISO format.
 * Correctly accounts for Australian Eastern Daylight Time (AEDT UTC+11) vs Standard Time (AEST UTC+10).
 */
export function sydneyToUtcIso(dateStr: string): string {
  if (!dateStr) return "";
  const clean = dateStr.replace(/\u00a0/g, " ").trim();
  const m = clean.match(/^(\d{4})-(\d{2})-(\d{2})[\sT]+(\d{1,2}):(\d{2})/);
  if (!m) return "";
  const [_, y, mo, d, h, min] = m;
  const monthNum = parseInt(mo, 10);
  const isAedt = monthNum >= 10 || monthNum <= 3 || (monthNum === 4 && parseInt(d, 10) < 7);
  const offset = isAedt ? "+11:00" : "+10:00";
  try {
    return new Date(`${y}-${mo.padStart(2, "0")}-${d.padStart(2, "0")}T${h.padStart(2, "0")}:${min.padStart(2, "0")}:00${offset}`).toISOString();
  } catch {
    return "";
  }
}

/**
 * Resolves the primary ACC carKey and carName based on the official LNR series name.
 * Checks specific car makes/models before generic class keywords.
 */
export function resolveCarFromSeries(seriesName: string): { carKey: string; carName: string } {
  const lower = (seriesName || "").toLowerCase();
  if (lower.includes("ginetta")) return { carKey: "ginetta_g55_gt4", carName: "Ginetta G55 GT4" };
  if (lower.includes("aston") && lower.includes("gt4")) return { carKey: "amr_v8_vantage_gt4", carName: "Aston Martin Vantage GT4" };
  if (lower.includes("alpine")) return { carKey: "alpine_a110_gt4", carName: "Alpine A110 GT4" };
  if (lower.includes("camaro") || lower.includes("chevrolet")) return { carKey: "chevrolet_camaro_gt4r", carName: "Chevrolet Camaro GT4.R" };
  if (lower.includes("gt4") && lower.includes("audi")) return { carKey: "audi_r8_lms_gt4", carName: "Audi R8 LMS GT4" };
  if (lower.includes("gt4") && lower.includes("bmw")) return { carKey: "bmw_m4_gt4", carName: "BMW M4 GT4" };
  if (lower.includes("gt4") && lower.includes("mercedes")) return { carKey: "mercedes_amg_gt4", carName: "Mercedes-AMG GT4" };
  if (lower.includes("gt4") && lower.includes("mclaren")) return { carKey: "mclaren_570s_gt4", carName: "McLaren 570S GT4" };
  if (lower.includes("gt4") && lower.includes("porsche")) return { carKey: "porsche_718_cayman_gt4_mr", carName: "Porsche 718 Cayman GT4" };
  if (lower.includes("mustang")) return { carKey: "ford_mustang_gt3", carName: "Ford Mustang GT3 (2024)" };
  if (lower.includes("bull") || lower.includes("lamborghini")) return { carKey: "lamborghini_huracan_gt3_evo2", carName: "Lamborghini Huracan GT3 Evo 2" };
  if (lower.includes("porsche") && lower.includes("cup")) return { carKey: "porsche_992_gt3_cup", carName: "Porsche 911 GT3 Cup (992)" };
  if (lower.includes("porsche")) return { carKey: "porsche_992_gt3_r", carName: "Porsche 911 GT3 R (992)" };
  if (lower.includes("m2")) return { carKey: "bmw_m2_cs_racing", carName: "BMW M2 CS Racing (TCX)" };
  if (lower.includes("bmw")) return { carKey: "bmw_m4_gt3", carName: "BMW M4 GT3" };
  if (lower.includes("aston")) return { carKey: "amr_v8_vantage_gt3", carName: "Aston Martin Vantage V8 GT3" };
  if (lower.includes("gt2")) return { carKey: "all_gt2", carName: "GT2 Class" };
  if (lower.includes("gt4")) return { carKey: "all_gt4", carName: "GT4 Class" };
  if (lower.includes("gt3") || lower.includes("triple crown")) return { carKey: "all_gt3", carName: "GT3 Class" };
  return { carKey: "all_gt3", carName: "GT3 Class" };
}

/**
 * Google Sheets column header mapping for Race Results.
 */
export const RESULTS_SHEET_MAPPING = {
  sheetName: "Session_Results",
  fallbackSheetNames: ["Session_Results", "RaceResults", "Results", "Official Results", "RoundResults"],
  columns: {
    resultFile: ["ResultFile", "resultFile", "file"],
    sessionType: ["SessionType", "sessionType", "Session"],
    track: ["Track", "track", "Location"],
    round: ["round", "Round", "roundNumber", "Rnd", "R#"],
    position: ["Position", "position", "pos", "Pos", "Finish", "P", "Rank"],
    driver: ["LeagueDriver", "Driver", "driver", "name", "Driver Name", "GamerTag", "Gamertag"],
    driverId: ["driverId", "driver_id", "id", "Driver ID"],
    class: ["class", "Class", "category", "Category", "Division"],
    car: ["CarModel", "car", "Car", "vehicle", "Vehicle"],
    points: ["points", "pts", "Points", "Score"],
    laps: ["LapCount", "laps", "Laps", "lapsCompleted", "Completed Laps"],
    totalTime: ["TotalTimeMs", "GapMs", "totalTime", "Time", "time", "Duration", "Gap", "Interval"],
    fastestLap: ["BestLapMs", "fastestLap", "Best Lap", "bestLap", "FL", "Fastest Lap"],
    qualifyingPos: ["qualifyingPos", "Quali", "Grid", "Quali Pos", "Q"],
    penalties: ["penalties", "Penalties", "penalty", "Penalty", "Incident Pts"],
    status: ["status", "Status", "DNF", "DNS", "DQ"]
  }
};

/**
 * Google Sheets column header mapping for Championship Standings.
 */
export const STANDINGS_SHEET_MAPPING = {
  sheetName: "Standings",
  fallbackSheetNames: ["Standings", "Championship", "DriverStandings", "Points"],
  columns: {
    position: ["position", "pos", "Pos", "Rank", "P"],
    driver: ["driver", "Driver", "name", "Driver Name", "GamerTag", "Gamertag"],
    driverId: ["driverId", "driver_id", "id"],
    class: ["class", "Class", "category", "Category", "Division"],
    car: ["car", "Car", "vehicle", "Vehicle"],
    points: ["points", "pts", "Points", "Total Points", "Total"],
    wins: ["wins", "Wins", "W"],
    podiums: ["podiums", "Podiums", "Pod", "Top 3"],
    poles: ["poles", "Poles", "Pole", "P1 Quali"],
    fastestLaps: ["fastestLaps", "FL", "Fastest Laps"],
    dropRound: ["dropRound", "Drop", "Dropped", "Dropped Points"]
  }
};

/**
 * Google Sheets column header mapping for Pace Metrics (PaceSpreadsheet).
 */
export const PACE_METRICS_MAPPING = {
  sheetName: "PaceMetrics",
  fallbackSheetNames: ["Pace_Dashboard", "EventPace", "Pace", "Pace_Metrics", "PaceMetrics"],
  columns: {
    driver: ["Driver", "driver", "name", "Driver Name", "GamerTag"],
    driverId: ["driverId", "driver_id", "id"],
    class: ["class", "Class", "category"],
    car: ["car", "Car", "vehicle"],
    pacePercentage: ["PaceIndex", "pacePercentage", "Pace %", "Pace", "Overall Pace", "Race Pace"],
    paceRank: ["PaceRank", "Rank"],
    paceConfidence: ["PaceConfidence", "Confidence"],
    paceForm: ["PaceForm", "Form"],
    consistency: ["ConsistencyMs", "consistency", "Consistency", "Consistency %", "Score"],
    cleanLapRate: ["CleanLapRate", "Clean %"],
    raceEventsCount: ["RaceEventsCount"],
    qualiEventsCount: ["QualifyingEventsCount"],
    avgDeltaToPB: ["avgDeltaToPB", "Delta to PB", "PB Delta", "Gap to PB"],
    glickoRating: ["glickoRating", "Glicko", "Rating", "Glicko2", "Glicko Rating", "RatingPaceGap"]
  }
};

/**
 * Google Sheets column header mapping for Track & Car Stats (PaceSpreadsheet).
 */
export const TRACK_CAR_STATS_MAPPING = {
  sheetName: "Driver_TrackCarStats",
  fallbackSheetNames: ["TrackCarStats", "Track_Car_Stats", "DriverStats", "Driver_Sessions"],
  columns: {
    driver: ["Driver", "driver", "name", "Driver Name", "GamerTag"],
    driverId: ["driverId", "driver_id", "id"],
    track: ["Track", "track", "circuit", "Circuit"],
    car: ["CarModel", "car", "Car", "vehicle"],
    sessionType: ["SessionType", "sessionType"],
    races: ["SessionCount", "races", "Races", "Starts", "Events"],
    wins: ["wins", "Wins", "W"],
    podiums: ["podiums", "Podiums", "Pod"],
    bestLap: ["BestLapMs", "bestLap", "Best Lap", "Fastest Lap", "PB"],
    pacePercentage: ["MedianSessionPacePercent", "pacePercentage", "Pace %", "Pace"],
    consistencyMs: ["ConsistencyMs", "consistency"],
    tier: ["tier", "Tier", "Rating"]
  }
};

/**
 * Google Sheets column header mapping for Public Leaderboard.
 */
export const PUBLIC_LEADERBOARD_MAPPING = {
  sheetName: "Public_Leaderboard",
  fallbackSheetNames: ["Pace_Dashboard", "Leaderboard", "PublicLeaderboard", "Overview"],
  columns: {
    rank: ["PaceRank", "rank", "Rank", "pos", "Pos", "P"],
    driver: ["Driver", "driver", "name", "Driver Name", "GamerTag"],
    driverId: ["driverId", "driver_id", "id"],
    class: ["class", "Class", "category"],
    car: ["car", "Car", "vehicle"],
    paceRating: ["PaceIndex", "paceRating", "Pace Rating", "Pace"],
    paceConfidence: ["PaceConfidence"],
    paceForm: ["PaceForm"],
    raceEventsCount: ["RaceEventsCount"],
    consistency: ["consistency", "Consistency"],
    points: ["points", "Points", "pts"]
  }
};

/**
 * Canonicalizes a human-readable driver name into a URL-friendly driver slug.
 */
export function canonicalizeDriverId(name: string): string {
  if (!name) return "unknown-driver";
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9_-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Normalizes class strings into standard 'pro' | 'proam' | 'am'.
 */
export function resolveClassId(rawClass: string): "pro" | "proam" | "am" {
  if (!rawClass) return "pro";
  const lower = rawClass.toLowerCase().trim();
  if (lower.includes("pro-am") || lower.includes("proam") || lower.includes("silver")) return "proam";
  if (lower.includes("am") || lower.includes("bronze")) return "am";
  return "pro";
}

/**
 * Matches human-readable track names or aliases to official ACC track keys.
 */
export function resolveTrackKey(rawTrack: string): string {
  if (!rawTrack) return "monza";
  const lower = rawTrack.toLowerCase().trim();

  // Direct match in ACC_TRACKS
  if (ACC_TRACKS[lower]) return lower;

  // Fuzzy keyword matching (check specific variants like 24h before general ring)
  if (lower.includes("bathurst") || lower.includes("panorama") || lower.includes("mount")) return "mount_panorama";
  if (lower.includes("nordschleife") || lower.includes("24h")) return "nurburgring_24h";
  if (lower.includes("nurburg") || lower.includes("nürburg") || lower.includes("ring gp")) return "nurburgring";
  if (lower.includes("spa") || lower.includes("francorchamps")) return "spa";
  if (lower.includes("monza")) return "monza";
  if (lower.includes("silverstone")) return "silverstone";
  if (lower.includes("kyalami")) return "kyalami";
  if (lower.includes("barcelona") || lower.includes("catalunya")) return "barcelona";
  if (lower.includes("brands") || lower.includes("hatch")) return "brands_hatch";
  if (lower.includes("imola")) return "imola";
  if (lower.includes("misano")) return "misano";
  if (lower.includes("paul") || lower.includes("ricard")) return "paul_ricard";
  if (lower.includes("zandvoort")) return "zandvoort";
  if (lower.includes("zolder")) return "zolder";
  if (lower.includes("hungaroring") || lower.includes("budapest")) return "hungaroring";
  if (lower.includes("donington")) return "donington";
  if (lower.includes("oulton")) return "oulton_park";
  if (lower.includes("snetterton")) return "snetterton";
  if (lower.includes("laguna") || lower.includes("seca")) return "laguna_seca";
  if (lower.includes("watkins") || lower.includes("glen")) return "watkins_glen";
  if (lower.includes("cota") || lower.includes("americas")) return "cota";
  if (lower.includes("indianapolis") || lower.includes("indy")) return "indianapolis";
  if (lower.includes("suzuka")) return "suzuka";
  if (lower.includes("red bull") || lower.includes("spielberg")) return "red_bull_ring";
  if (lower.includes("valencia")) return "valencia";

  return "monza";
}

/**
 * Matches human-readable car names to official ACC car keys.
 */
export function resolveCarKey(rawCar: string): string {
  if (!rawCar) return "amr_v8_vantage_gt3";
  const lower = rawCar.toLowerCase().trim();

  if (ACC_CARS[lower]) return lower;

  if (lower.includes("ginetta")) return "ginetta_g55_gt4";
  if (lower.includes("ferrari 296") || lower.includes("296")) return "ferrari_296_gt3";
  if (lower.includes("bmw m4") || lower.includes("m4 gt3")) return "bmw_m4_gt3";
  if (lower.includes("porsche 992") || lower.includes("992")) return "porsche_992_gt3_r";
  if (lower.includes("aston") || lower.includes("vantage")) return "amr_v8_vantage_gt3";
  if (lower.includes("audi") || lower.includes("r8")) return "audi_r8_lms_evo_ii";
  if (lower.includes("mercedes") || lower.includes("amg")) return "mercedes_amg_gt3_evo";
  if (lower.includes("mclaren 720") || lower.includes("720s")) return "mclaren_720s_gt3_evo";
  if (lower.includes("huracan") || lower.includes("lamborghini")) return "lamborghini_huracan_gt3_evo2";
  if (lower.includes("mustang")) return "ford_mustang_gt3";

  return "all_gt3";
}

/**
 * Normalizes status strings from sheets (e.g. 'Completed', 'Done', 'Live', 'Next', 'Upcoming').
 */
export function resolveRoundStatus(rawStatus: string, raceDateUtc?: string): "upcoming" | "live" | "completed" {
  if (rawStatus) {
    const s = rawStatus.toLowerCase().trim();
    if (s.includes("complete") || s.includes("done") || s.includes("past")) return "completed";
    if (s.includes("live") || s.includes("current") || s.includes("now") || s.includes("active")) return "live";
    if (s.includes("upcoming") || s.includes("next") || s.includes("future")) return "upcoming";
  }

  // Automatic determination based on date if status not provided
  if (raceDateUtc) {
    const raceTime = new Date(raceDateUtc).getTime();
    const now = Date.now();
    const twoHoursAfter = raceTime + 2 * 60 * 60 * 1000;
    if (now > twoHoursAfter) return "completed";
    if (now >= raceTime && now <= twoHoursAfter) return "live";
    return "upcoming";
  }

  return "upcoming";
}
