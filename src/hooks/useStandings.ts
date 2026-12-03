import { useState, useEffect } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db, isCloudEnabled } from "../firebase";
import { LNR_DEFAULT_SERIES_ID } from "../services/sync/mapping";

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
      if (!isCloudEnabled || !db) {
        setStandings({ ...EMPTY_STANDINGS, seriesId });
        return;
      }
      setLoading(true);
      try {
        const standingsDoc = await getDoc(doc(db, "series", seriesId, "standings", "all"));
        if (!cancelled && standingsDoc.exists()) {
          const data = standingsDoc.data() as SeasonStandings;
          const firstPro = data.classes?.pro?.[0]?.name;
          if (firstPro !== "ApexHunter" && data.seasonLabel !== "Season 18") {
            setStandings(data);
            return;
          }
        }

        const proDoc = await getDoc(doc(db, "series", seriesId, "standings", "pro"));
        const proamDoc = await getDoc(doc(db, "series", seriesId, "standings", "proam"));
        const amDoc = await getDoc(doc(db, "series", seriesId, "standings", "am"));

        if (!cancelled && (proDoc.exists() || proamDoc.exists() || amDoc.exists())) {
          const pro = (proDoc.data()?.drivers as DriverStanding[]) || [];
          const proam = (proamDoc.data()?.drivers as DriverStanding[]) || [];
          const am = (amDoc.data()?.drivers as DriverStanding[]) || [];

          if (pro[0]?.name !== "ApexHunter") {
            setStandings({
              seriesId,
              seasonLabel: "LNR ACC Championship",
              classes: { pro, proam, am },
            });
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
