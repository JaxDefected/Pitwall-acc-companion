import { useState, useEffect } from "react";
import {
  fetchLiveLnrFeed,
  getDefaultLnrRounds,
  LnrCalendarRound,
} from "../services/sync/lnrCalendar";
import { LNR_DEFAULT_SERIES_ID } from "../services/sync/mapping";

export type RoundSummary = LnrCalendarRound;

export interface SeriesDetails {
  id: string;
  name: string;
  shortName: string;
  seasonLabel: string;
  timezone: string;
  roundsCount: number;
  rounds: RoundSummary[];
}

function buildInitialSeries(seriesId: string): SeriesDetails {
  const defaultRounds = getDefaultLnrRounds(Date.now());
  return {
    id: seriesId,
    name: "Late Night Racing ACC Series",
    shortName: "LNR ACC",
    seasonLabel: "LNR ACC Calendar",
    timezone: "Australia/Sydney",
    roundsCount: defaultRounds.length,
    rounds: defaultRounds,
  };
}

export function useSeries(seriesId: string = LNR_DEFAULT_SERIES_ID) {
  const [series, setSeries] = useState<SeriesDetails>(() => buildInitialSeries(seriesId));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadSeries() {
      setLoading(true);
      try {
        const feed = await fetchLiveLnrFeed(seriesId);
        if (!cancelled && feed.rounds.length > 0) {
          setSeries({
            id: seriesId,
            name: "Late Night Racing ACC Series",
            shortName: "LNR ACC",
            seasonLabel: "LNR ACC Calendar",
            timezone: "Australia/Sydney",
            roundsCount: feed.rounds.length,
            rounds: feed.rounds,
          });
        }
      } catch (err: any) {
        if (!cancelled) setError(err?.message || "Failed to load ACC series calendar");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadSeries();
    return () => {
      cancelled = true;
    };
  }, [seriesId]);

  return { series, loading, error };
}
