import { useState, useEffect } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db, isCloudEnabled } from "../firebase";
import { LNR_DEFAULT_SERIES_ID } from "../services/sync/mapping";
import { fetchLiveLnrFeed } from "../services/sync/lnrCalendar";

export interface RoundDriverResult {
  position: number;
  overallPosition?: number;
  driverId: string;
  name: string;
  class: "pro" | "proam" | "am";
  car: string;
  gap: string;
  laps: number;
  bestLap: string;
  points: number;
  qualifyingPos?: number;
  penalties?: string;
  status: "FINISHED" | "DNF" | "DNS" | "DSQ";
}

export interface RoundResultSummary {
  roundId: string;
  roundNumber: number;
  trackName: string;
  resultFile?: string;
  status: "completed" | "upcoming" | "live";
  resultsByClass: {
    pro: RoundDriverResult[];
    proam: RoundDriverResult[];
    am: RoundDriverResult[];
  };
  fastestLap?: {
    driver: string;
    lapTime: string;
    car: string;
  };
}

export function useRoundResults(
  seriesId: string = LNR_DEFAULT_SERIES_ID,
  roundId: string = "r01"
) {
  const [result, setResult] = useState<RoundResultSummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadResult() {
      setLoading(true);
      try {
        // 1. Check live league feed matched from Session_Results
        const feed = await fetchLiveLnrFeed(seriesId).catch(() => null);
        const liveMatch = feed?.league?.resultsByRound?.[roundId];
        if (!cancelled && liveMatch) {
          setResult(liveMatch as RoundResultSummary);
          return;
        }

        // 2. Fallback to Firestore synced round results
        if (isCloudEnabled && db) {
          const snap = await getDoc(doc(db, "series", seriesId, "results", roundId));
          if (!cancelled && snap.exists()) {
            const data = snap.data() as RoundResultSummary;
            const firstPro = data.resultsByClass?.pro?.[0]?.name;
            if (firstPro !== "ApexHunter") {
              setResult(data);
            } else {
              setResult(null);
            }
          } else if (!cancelled) {
            setResult(null);
          }
        }
      } catch (err: any) {
        if (!cancelled) setError(err?.message || "Failed to load round results");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadResult();
    return () => {
      cancelled = true;
    };
  }, [seriesId, roundId]);

  return { result, loading, error };
}
