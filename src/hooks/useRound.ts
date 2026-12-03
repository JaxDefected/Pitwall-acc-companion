import { useState, useEffect } from "react";
import { RoundSummary } from "./useSeries";
import { fetchLiveLnrFeed, getDefaultLnrRounds } from "../services/sync/lnrCalendar";
import { LNR_DEFAULT_SERIES_ID } from "../services/sync/mapping";

export function useRound(seriesId: string = LNR_DEFAULT_SERIES_ID, roundId: string = "r01") {
  const [round, setRound] = useState<RoundSummary | null>(() => {
    const rounds = getDefaultLnrRounds(Date.now());
    return rounds.find((r) => r.id === roundId) || rounds.find((r) => r.status === "upcoming") || rounds[0] || null;
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadRound() {
      setLoading(true);
      try {
        const feed = await fetchLiveLnrFeed(seriesId);
        if (!cancelled && feed.rounds.length > 0) {
          const matched =
            feed.rounds.find((r) => r.id === roundId) ||
            feed.rounds.find((r) => r.status === "live" || r.status === "upcoming") ||
            feed.rounds[feed.rounds.length - 1] ||
            null;
          setRound(matched);
        }
      } catch (err: any) {
        if (!cancelled) setError(err?.message || "Failed to load round details");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadRound();
    return () => {
      cancelled = true;
    };
  }, [seriesId, roundId]);

  return { round, loading, error };
}
