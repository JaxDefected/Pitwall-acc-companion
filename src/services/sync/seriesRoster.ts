export type LnrDriverClass = "pro" | "proam" | "am";

export interface SeriesDriverEntry {
  name: string;
  driverClass: LnrDriverClass;
  rating: number;
}

/**
 * Aliases mapped from the official Pace workbook's Driver_Map tab
 * plus observed casing variants across Session_Results exports.
 */
export const DRIVER_NAME_ALIASES: Record<string, string> = {
  adamhally85: "AdamHallly85",
  "emc shhteeve": "eMC Shhteve",
  "emc shhteve": "eMC Shhteve",
  "gherkin#5020": "Gherkin5020",
  snipingfragz: "SnPingFragz",
  snpingfragz: "SnPingFragz",
  "agro cat#6016": "AGRO CAT",
  "agro cat": "AGRO CAT",
  "cptmcmurder#2196": "CptMcMurder",
  cptmcmurder: "CptMcMurder",
  "fatfishy#6670": "FatFishy",
  fatfishy: "FatFishy",
  anarkie14: "Anarkie14",
  oldskoolbenny: "OldSkoolBenny",
  hfleury: "Hfleury",
  dw40sparrafart: "DW40sparraFart",
  "teddie bear": "Teddie Bear",
  "zuuqa zu": "Zuuqa Zu",
  "vmo hetaraka": "VMO Hetaraka",
  "subz envvy": "SuBz EnvvY",
  "ngx go cat": "NGX Go Cat",
};

/**
 * Official current-series driver classifications & Driver Ratings provided for LNR ACC.
 * Classes can be overridden per series via SERIES_CLASS_OVERRIDES below.
 */
export const CURRENT_LNR_ROSTER: SeriesDriverEntry[] = [
  // ACC Pro Drivers
  { name: "KLA53N", driverClass: "pro", rating: 1643.8 },
  { name: "JTilley81", driverClass: "pro", rating: 1637.5 },
  { name: "Anarkie14", driverClass: "pro", rating: 1623.7 },
  { name: "Barney888", driverClass: "pro", rating: 1588.2 },
  { name: "Lit3mcq33n", driverClass: "pro", rating: 1575.4 },
  { name: "SilkierApollo81", driverClass: "pro", rating: 1571.3 },
  { name: "JaxDefected", driverClass: "pro", rating: 1570.0 },
  { name: "JrMrFibble", driverClass: "pro", rating: 1564.2 },
  { name: "Rhwinner", driverClass: "pro", rating: 1559.2 },
  { name: "DaddyBulgarian", driverClass: "pro", rating: 1548.1 },
  { name: "FatFishy", driverClass: "pro", rating: 1540.8 },
  { name: "DizzyStuff17", driverClass: "pro", rating: 1529.2 },

  // ACC Pro-AM Drivers
  { name: "CptMcMurder", driverClass: "proam", rating: 1535.8 },
  { name: "Haydo1804", driverClass: "proam", rating: 1521.6 },
  { name: "AdamHallly85", driverClass: "proam", rating: 1519.4 },
  { name: "OldSkoolBenny", driverClass: "proam", rating: 1513.9 },
  { name: "AGRO CAT", driverClass: "proam", rating: 1477.5 },
  { name: "Pickle351", driverClass: "proam", rating: 1477.3 },
  { name: "ZeusEugenius", driverClass: "proam", rating: 1475.0 },
  { name: "shanegtrx6", driverClass: "proam", rating: 1468.3 },
  { name: "VividBull888", driverClass: "proam", rating: 1466.1 },
  { name: "Hfleury", driverClass: "proam", rating: 1442.3 },

  // ACC AM Drivers
  { name: "Horgs_", driverClass: "am", rating: 1472.0 },
  { name: "Lochie211AUS", driverClass: "am", rating: 1464.3 },
  { name: "SnPingFragz", driverClass: "am", rating: 1453.5 },
  { name: "Aussy_Comando", driverClass: "am", rating: 1450.6 },
  { name: "NGX Go Cat", driverClass: "am", rating: 1429.5 },
  { name: "Vonzip93", driverClass: "am", rating: 1423.2 },
  { name: "TDUB", driverClass: "am", rating: 1401.0 },
  { name: "H0bzy", driverClass: "am", rating: 1388.8 },
  { name: "DW40sparraFart", driverClass: "am", rating: 1369.7 },
  { name: "Mumnohands00", driverClass: "am", rating: 1360.7 },
  { name: "Gherkin5020", driverClass: "am", rating: 1310.1 },
  { name: "VMO Hetaraka", driverClass: "am", rating: 1497.8 },
  { name: "Lumogin", driverClass: "am", rating: 1493.5 },
  { name: "SuBz EnvvY", driverClass: "am", rating: 1491.2 },
];

/**
 * Per-series class overrides so historical or future series can maintain independent tiers.
 * Unlisted series fall back to CURRENT_LNR_ROSTER.
 */
export const SERIES_CLASS_OVERRIDES: Record<string, Record<string, LnrDriverClass>> = {
  "raging-bulls-cup": {},
  "gt4-world-tour": {},
  "gt3-triple-crown": {},
  "ginetta-gt4-trophy": {},
};

const ROSTER_BY_KEY: Record<string, SeriesDriverEntry> = {};
for (const entry of CURRENT_LNR_ROSTER) {
  ROSTER_BY_KEY[entry.name.toLowerCase()] = entry;
}

/**
 * Standard ACC/FIA championship points table per finishing position in class (P1–P10).
 */
export const LNR_POINTS_TABLE = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];

export function pointsForPosition(position: number): number {
  if (!Number.isFinite(position) || position < 1) return 0;
  return LNR_POINTS_TABLE[position - 1] ?? 0;
}

export function isObserverOrBotDriver(name: string): boolean {
  const clean = (name || "").trim().toLowerCase();
  if (!clean) return true;
  return clean === "udp haymaker" || clean.startsWith("udp ");
}

export function canonicalizeLnrDriverName(rawName: string): string {
  const trimmed = (rawName || "").trim();
  if (!trimmed) return "";
  const lower = trimmed.toLowerCase();
  if (DRIVER_NAME_ALIASES[lower]) return DRIVER_NAME_ALIASES[lower];
  const strippedTag = lower.replace(/#\d+$/, "").trim();
  if (DRIVER_NAME_ALIASES[strippedTag]) return DRIVER_NAME_ALIASES[strippedTag];
  if (ROSTER_BY_KEY[lower]) return ROSTER_BY_KEY[lower].name;
  if (ROSTER_BY_KEY[strippedTag]) return ROSTER_BY_KEY[strippedTag].name;
  return trimmed;
}

export function getDriverRating(driverName: string): number | undefined {
  const canonical = canonicalizeLnrDriverName(driverName).toLowerCase();
  return ROSTER_BY_KEY[canonical]?.rating;
}

export function resolveDriverSeriesClass(
  driverName: string,
  seriesGroupId?: string,
  explicitClass?: string
): LnrDriverClass {
  if (explicitClass && explicitClass.trim()) {
    const low = explicitClass.toLowerCase().trim();
    if (low.includes("pro-am") || low.includes("proam") || low.includes("silver")) return "proam";
    if (low.includes("am") || low.includes("bronze")) return "am";
    if (low.includes("pro")) return "pro";
  }

  const canonical = canonicalizeLnrDriverName(driverName).toLowerCase();
  if (seriesGroupId && SERIES_CLASS_OVERRIDES[seriesGroupId]?.[canonical]) {
    return SERIES_CLASS_OVERRIDES[seriesGroupId][canonical];
  }

  const entry = ROSTER_BY_KEY[canonical];
  if (entry) return entry.driverClass;

  // Fallback for drivers not listed in a series seed roster
  return "am";
}
