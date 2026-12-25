import { useState, useEffect } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db, isCloudEnabled } from "../firebase";
import { LNR_DEFAULT_SERIES_ID } from "../services/sync/mapping";
import { fetchLiveLnrFeed } from "../services/sync/lnrCalendar";
import type { SeriesStandingsBundle } from "../services/sync/lnrPaceAndResults";

export interface DriverStanding {
  position: number;
  driverId: string;
  name: string;
  class: "pro" | "proam" | "am";
  car: string;
  points: number;
  wins: number;
  podiums: number;
  poles?: number;
  fastestLaps?: number;
  roundScores?: Record<number, number>;
}

export interface SeasonStandings {
  seriesId: string;
  seasonLabel: string;
  defaultSeriesId?: string;
  availableSeries?: Array<{
    id: string;
    name: string;
    roundsCount: number;
    completedRoundsCount: number;
  }>;
  standingsBySeries?: Record<string, SeriesStandingsBundle>;
  classes: {
    pro: DriverStanding[];
    proam: DriverStanding[];
    am: DriverStanding[];
  };
  updatedAt?: string;
}

const EMPTY_STANDINGS: SeasonStandings = {
  seriesId: LNR_DEFAULT_SERIES_ID,
  seasonLabel: "LNR ACC Championship",
  classes: {
    pro: [],
    proam: [],
    am: [],
  },
};

export function useStandings(seriesId: string = LNR_DEFAULT_SERIES_ID) {
  const [standings, setStandings] = useState<SeasonStandings>({
    ...EMPTY_STANDINGS,
    seriesId,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadStandings() {
      setLoading(true);
      try {
        // 1. Live sheet/API league feed provides real per-series standings & classes
        const feed = await fetchLiveLnrFeed(seriesId).catch(() => null);
        const league = feed?.league;
        if (!cancelled && league?.standingsBySeries) {
          const defId = league.defaultStandingsSeriesId || "raging-bulls-cup";
          const activeClasses = league.standingsBySeries[defId]?.classes || {
            pro: [],
            proam: [],
            am: [],
          };
          setStandings({
            seriesId,
            seasonLabel: "LNR ACC Championship",
            defaultSeriesId: defId,
            availableSeries: league.availableSeries,
            standingsBySeries: league.standingsBySeries,
            classes: activeClasses,
            updatedAt: league.updatedAt,
          });
          return;
        }

        // 2. Fallback to Firestore synced standings docs
        if (isCloudEnabled && db) {
          const standingsDoc = await getDoc(doc(db, "series", seriesId, "standings", "all"));
          if (!cancelled && standingsDoc.exists()) {
            const data = standingsDoc.data() as SeasonStandings;
            const firstPro = data.classes?.pro?.[0]?.name;
            if (firstPro !== "ApexHunter" && data.seasonLabel !== "Season 18") {
              setStandings(data);
              return;
            }
          }
        }
      } catch (err: any) {
        if (!cancelled) setError(err?.message || "Failed to load standings");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadStandings();
    return () => {
      cancelled = true;
    };
  }, [seriesId]);

  return { standings, loading, error };
}
