import { describe, it, expect } from "vitest";
import { parseSeriesEvent, resolveCarFromSeries } from "../mapping";
import {
  buildLeaguePaceAndResults,
  getTierFromPaceIndex,
  msToLapTime,
  parseResultFileMeta,
} from "../lnrPaceAndResults";
import { buildLnrRounds } from "../lnrCalendar";
import {
  canonicalizeLnrDriverName,
  getDriverRating,
  isObserverOrBotDriver,
  resolveDriverSeriesClass,
} from "../seriesRoster";

describe("Series Standings, Roster Classes & Pace Pipeline", () => {
  it("normalizes series names and round numbers across Thursday/Sunday ACC championships", () => {
    expect(parseSeriesEvent("Raging Bulls Cup - Round 1")).toEqual({
      seriesGroupId: "raging-bulls-cup",
      seriesGroupName: "Raging Bulls Cup",
      roundNumber: 1,
      isSpecialEvent: false,
    });

    expect(parseSeriesEvent("GT4 World Tour- Alpine - Round 1")).toEqual({
      seriesGroupId: "gt4-world-tour",
      seriesGroupName: "GT4 World Tour",
      roundNumber: 1,
      isSpecialEvent: false,
    });

    expect(parseSeriesEvent("GT4 World Tour Aston Martin - Round 2")).toEqual({
      seriesGroupId: "gt4-world-tour",
      seriesGroupName: "GT4 World Tour",
      roundNumber: 2,
      isSpecialEvent: false,
    });

    expect(parseSeriesEvent("GT4 World Tour Chevrolet - Round 5")).toEqual({
      seriesGroupId: "gt4-world-tour",
      seriesGroupName: "GT4 World Tour",
      roundNumber: 5,
      isSpecialEvent: false,
    });

    expect(parseSeriesEvent("GT3 Triple Crown - Round 10")).toEqual({
      seriesGroupId: "gt3-triple-crown",
      seriesGroupName: "GT3 Triple Crown",
      roundNumber: 10,
      isSpecialEvent: false,
    });

    expect(parseSeriesEvent("New Year 100")).toEqual({
      seriesGroupId: "special-events",
      seriesGroupName: "Special Events",
      roundNumber: null,
      isSpecialEvent: true,
    });

    expect(resolveCarFromSeries("GT4 World Tour BMW - Round 4").carKey).toBe("bmw_m4_gt4");
    expect(resolveCarFromSeries("GT4 World Tour Audi - Round 3").carKey).toBe("audi_r8_lms_gt4");
  });

  it("maps LNR driver aliases, series classes (Pro/Pro-Am/Am), and ratings", () => {
    expect(canonicalizeLnrDriverName("AdamHally85")).toBe("AdamHallly85");
    expect(canonicalizeLnrDriverName("anarkie14")).toBe("Anarkie14");
    expect(canonicalizeLnrDriverName("Gherkin#5020")).toBe("Gherkin5020");

    expect(resolveDriverSeriesClass("KLA53N", "raging-bulls-cup")).toBe("pro");
    expect(resolveDriverSeriesClass("CptMcMurder", "raging-bulls-cup")).toBe("proam");
    expect(resolveDriverSeriesClass("Horgs_", "gt4-world-tour")).toBe("am");
    expect(resolveDriverSeriesClass("SuBz EnvvY", "gt4-world-tour")).toBe("am");

    expect(getDriverRating("KLA53N")).toBe(1643.8);
    expect(getDriverRating("Hfleury")).toBe(1442.3);
    expect(isObserverOrBotDriver("UDP Haymaker")).toBe(true);
    expect(isObserverOrBotDriver("Barney888")).toBe(false);
  });

  it("parses PaceIndex tiers and session file timestamps accurately", () => {
    expect(getTierFromPaceIndex(99.0)).toBe("Alien");
    expect(getTierFromPaceIndex(97.55)).toBe("Competitive");
    expect(getTierFromPaceIndex(96.1)).toBe("Good");
    expect(getTierFromPaceIndex(94.4)).toBe("Midpack");
    expect(getTierFromPaceIndex(92.0)).toBe("Developing");

    expect(msToLapTime(122462)).toBe("2:02.462");
    expect(parseResultFileMeta("261220_221006_R.json")).toEqual({
      dateStr: "2026-12-20",
      hhmmss: 221006,
      sessionType: "R",
    });
  });

  it("computes per-series championship standings separately by series name and round number while excluding UDP Haymaker", () => {
    const nowMs = new Date("2026-12-25T10:00:00.000Z").getTime();
    const rounds = buildLnrRounds(
      [
        {
          rawDate: "2026-12-17 21:00",
          game: "ACC",
          series: "Raging Bulls Cup - Round 1",
          location: "Bathurst",
          dow: "Thu",
          format: "40 Mins",
        },
        {
          rawDate: "2026-12-20 21:00",
          game: "ACC",
          series: "GT4 World Tour- Alpine - Round 1",
          location: "Brands Hatch",
          dow: "Sun",
          format: "30 Mins",
        },
      ],
      nowMs
    );

    const sessionResultRows = [
      // Raging Bulls Cup R1 @ Bathurst
      {
        ResultFile: "261217_223345_R.json",
        SessionType: "R",
        Track: "mount_panorama",
        Position: "1",
        LeagueDriver: "Barney888",
        CarModel: "BMW M4 GT3",
        LapCount: "20",
        BestLapMs: "122000",
        GapMs: "0",
      },
      {
        ResultFile: "261217_223345_R.json",
        SessionType: "R",
        Track: "mount_panorama",
        Position: "2",
        LeagueDriver: "Haydo1804",
        CarModel: "BMW M4 GT3",
        LapCount: "20",
        BestLapMs: "123000",
        GapMs: "2500",
      },
      {
        ResultFile: "261217_223345_R.json",
        SessionType: "R",
        Track: "mount_panorama",
        Position: "3",
        LeagueDriver: "UDP Haymaker",
        CarModel: "Lamborghini Huracan Evo2",
        LapCount: "",
        BestLapMs: "",
        GapMs: "",
      },
      // GT4 World Tour R1 @ Brands Hatch
      {
        ResultFile: "261220_221006_R.json",
        SessionType: "R",
        Track: "brands_hatch",
        Position: "1",
        LeagueDriver: "anarkie14",
        CarModel: "Alpine A110 GT4",
        LapCount: "20",
        BestLapMs: "91500",
        GapMs: "0",
      },
      {
        ResultFile: "261220_221006_R.json",
        SessionType: "R",
        Track: "brands_hatch",
        Position: "2",
        LeagueDriver: "Horgs_",
        CarModel: "Alpine A110 GT4",
        LapCount: "19",
        BestLapMs: "94200",
        GapMs: "",
      },
    ];

    const paceMetricsRows = [
      {
        Driver: "Barney888",
        PaceIndex: "97.11",
        PaceRank: "2",
        PaceConfidence: "High",
        PaceForm: "0.21",
        ConsistencyMs: "374.73",
        CleanLapRate: "70.5%",
        RaceEventsCount: "22",
      },
      {
        Driver: "anarkie14",
        PaceIndex: "96.55",
        PaceRank: "9",
        PaceConfidence: "High",
        PaceForm: "0.27",
        ConsistencyMs: "396.96",
        CleanLapRate: "63.6%",
        RaceEventsCount: "36",
      },
    ];

    const bundle = buildLeaguePaceAndResults({
      rounds,
      sessionResultRows,
      paceMetricsRows,
      trackCarRows: [],
    });

    // Each series has independent championship standings!
    const bullsPro = bundle.standingsBySeries["raging-bulls-cup"].classes.pro;
    const bullsProAm = bundle.standingsBySeries["raging-bulls-cup"].classes.proam;
    expect(bullsPro.map((d) => d.name)).toEqual(["Barney888"]);
    expect(bullsPro[0].points).toBe(25);
    expect(bullsProAm.map((d) => d.name)).toEqual(["Haydo1804"]);
    expect(bullsProAm[0].points).toBe(25);

    const gt4Pro = bundle.standingsBySeries["gt4-world-tour"].classes.pro;
    const gt4Am = bundle.standingsBySeries["gt4-world-tour"].classes.am;
    expect(gt4Pro.map((d) => d.name)).toEqual(["Anarkie14"]);
    expect(gt4Pro[0].roundScores[1]).toBe(25);
    expect(gt4Am.map((d) => d.name)).toEqual(["Horgs_"]);
    expect(gt4Am[0].points).toBe(25);

    // UDP Haymaker excluded from results
    const r1Pro = bundle.resultsByRound["r01"].resultsByClass.pro;
    const r1Am = bundle.resultsByRound["r01"].resultsByClass.am;
    expect(r1Pro.some((r) => r.name.includes("UDP"))).toBe(false);
    expect(r1Am.some((r) => r.name.includes("UDP"))).toBe(false);

    // Latest completed round podium is GT4 World Tour Brands Hatch (Dec 20 > Dec 17)
    expect(bundle.recentResults?.trackName).toBe("Brands Hatch");
    expect(bundle.recentResults?.podium[0].name).toBe("Anarkie14");
  });
});
