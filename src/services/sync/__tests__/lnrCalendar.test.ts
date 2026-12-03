import { describe, it, expect } from "vitest";
import {
  buildLnrRounds,
  buildLnrHomeSnapshot,
  getDefaultLnrRounds,
  LnrCalendarRow,
} from "../lnrCalendar";
import { resolveCarFromSeries, sydneyToUtcIso } from "../mapping";

describe("LNR Google Sheets ACC Calendar Parser", () => {
  it("converts Sydney AEDT/AEST timestamps cleanly into UTC ISO strings", () => {
    // Dec 3 is AEDT (UTC+11): 21:00 Sydney -> 10:00 UTC
    expect(sydneyToUtcIso("2026-12-03 21:00")).toBe("2026-12-03T10:00:00.000Z");
    // Handles non-breaking space from GViz formatting
    expect(sydneyToUtcIso("2026-12-06\u00a021:00")).toBe("2026-12-06T10:00:00.000Z");
    // July is AEST (UTC+10): 21:00 Sydney -> 11:00 UTC
    expect(sydneyToUtcIso("2026-07-09 21:00")).toBe("2026-07-09T11:00:00.000Z");
  });

  it("maps LNR series names to the exact ACC car class or spec model", () => {
    expect(resolveCarFromSeries("GT3 Triple Crown - Round 9")).toEqual({
      carKey: "all_gt3",
      carName: "GT3 Class",
    });
    expect(resolveCarFromSeries("Ginetta GT4 Trophy - Round 10")).toEqual({
      carKey: "ginetta_g55_gt4",
      carName: "Ginetta G55 GT4",
    });
    expect(resolveCarFromSeries("GT4 World Tour Aston Martin - Round 2")).toEqual({
      carKey: "amr_v8_vantage_gt4",
      carName: "Aston Martin Vantage GT4",
    });
    expect(resolveCarFromSeries("GT4 World Tour- Alpine - Round 1")).toEqual({
      carKey: "alpine_a110_gt4",
      carName: "Alpine A110 GT4",
    });
    expect(resolveCarFromSeries("Raging Bulls Cup - Round 1")).toEqual({
      carKey: "lamborghini_huracan_gt3_evo2",
      carName: "Lamborghini Huracan GT3 Evo 2",
    });
  });

  it("filters strictly for Game == 'ACC' and excludes break weeks", () => {
    const sampleRows: LnrCalendarRow[] = [
      {
        rawDate: "2026-12-02 20:30",
        game: "iRacing",
        series: "GT Sprint",
        location: "Daytona",
        format: "45 Mins",
      },
      {
        rawDate: "2026-12-03 21:00",
        game: "ACC",
        series: "GT3 Triple Crown - Round 9",
        location: "Silverstone",
        format: "40 Mins",
      },
      {
        rawDate: "2026-12-04 20:00",
        game: "GT7",
        series: "Friday Fun",
        location: "Suzuka",
        format: "30 Mins",
      },
      {
        rawDate: "2026-12-24 21:00",
        game: "ACC",
        series: "Break Week",
        location: "",
        format: "",
      },
      {
        rawDate: "2026-12-13 21:00",
        game: "ACC",
        series: "Valenica @ Sunset",
        location: "Valencia",
        format: "90 Mins",
      },
    ];

    const nowMs = new Date("2026-12-03T09:30:00.000Z").getTime(); // 20:30 AEDT before Silverstone race
    const rounds = buildLnrRounds(sampleRows, nowMs);

    expect(rounds).toHaveLength(2);
    expect(rounds[0].trackKey).toBe("silverstone");
    expect(rounds[0].seriesName).toBe("GT3 Triple Crown - Round 9");
    expect(rounds[0].roundNumber).toBe(9);
    expect(rounds[0].isSpecialEvent).toBe(false);
    expect(rounds[0].format).toBe("40 Mins");
    expect(rounds[0].status).toBe("upcoming");
    expect(rounds[0].sessions.practiceAt).toBe("2026-12-03T09:00:00.000Z");
    expect(rounds[0].sessions.qualifyingAt).toBe("2026-12-03T09:45:00.000Z");
    expect(rounds[0].sessions.raceAt).toBe("2026-12-03T10:00:00.000Z");

    expect(rounds[1].trackKey).toBe("valencia");
    expect(rounds[1].isSpecialEvent).toBe(true);
    expect(rounds[1].format).toBe("90 Mins");
  });

  it("builds a clean HomeSnapshot from LNR ACC rounds without fabricated driver results", () => {
    const nowMs = new Date("2026-12-03T08:00:00.000Z").getTime();
    const rounds = getDefaultLnrRounds(nowMs);
    const snapshot = buildLnrHomeSnapshot({ rounds });

    expect(snapshot.nextRound?.trackKey).toBe("silverstone");
    expect(snapshot.nextRound?.seriesName).toBe("GT3 Triple Crown - Round 9");
    expect(snapshot.recentResults?.trackName).toBe("Barcelona");
    expect(snapshot.recentResults?.podium).toEqual([]);
    expect(snapshot.standingsTop.pro).toEqual([]);
    expect(snapshot.standingsTop.proam).toEqual([]);
    expect(snapshot.standingsTop.am).toEqual([]);
  });
});
