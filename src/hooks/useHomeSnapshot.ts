import { useState, useEffect } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db, isCloudEnabled } from "../firebase";
import {
  buildLnrHomeSnapshot,
  fetchLiveLnrFeed,
  getDefaultLnrRounds,
  LnrHomeSnapshot,
} from "../services/sync/lnrCalendar";
import { LNR_DEFAULT_SERIES_ID } from "../services/sync/mapping";

export type HomeSnapshot = LnrHomeSnapshot;

const CACHE_KEY = "pitwall_home_snapshot_v2";

function getInitialSnapshot(): HomeSnapshot {
  return buildLnrHomeSnapshot({
    rounds: getDefaultLnrRounds(Date.now()),
    seriesId: LNR_DEFAULT_SERIES_ID,
    seasonLabel: "LNR ACC Championship",
  });
}

export function useHomeSnapshot(seriesId: string = LNR_DEFAULT_SERIES_ID) {
  const [snapshot, setSnapshot] = useState<HomeSnapshot>(() => {
    if (typeof window !== "undefined") {
      try {
        const cached = localStorage.getItem(`${CACHE_KEY}_${seriesId}`);
        if (cached) {
          const parsed = JSON.parse(cached) as HomeSnapshot;
          if (parsed?.nextRound?.seriesName) {
            return parsed;
          }
        }
      } catch {
        // Ignore corrupted cache
      }
    }
    return getInitialSnapshot();
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadSnapshot() {
      setLoading(true);
      try {
        // 1. Fetch live Google Sheet calendar (strictly Game == 'ACC')
        const feed = await fetchLiveLnrFeed(seriesId);
        let mergedSnapshot = feed.snapshot;

        // 2. Optionally enrich standings/results from Firestore if synced from real sheets
        if (isCloudEnabled && db) {
          try {
            const snap = await getDoc(doc(db, "home", seriesId));
            if (snap.exists()) {
              const cloudData = snap.data() as Partial<HomeSnapshot>;
              const hasRealStandings =
                cloudData.standingsTop &&
                ((cloudData.standingsTop.pro?.length || 0) > 0 ||
                  (cloudData.standingsTop.proam?.length || 0) > 0 ||
                  (cloudData.standingsTop.am?.length || 0) > 0);

              const firstPro = cloudData.standingsTop?.pro?.[0]?.name;
              const isStalePlaceholder = firstPro === "ApexHunter" || cloudData.seasonLabel === "Season 18";

              if (!isStalePlaceholder && hasRealStandings && cloudData.standingsTop) {
                mergedSnapshot = {
                  ...mergedSnapshot,
                  standingsTop: cloudData.standingsTop,
                  ...(cloudData.standingsBySeries ? { standingsBySeries: cloudData.standingsBySeries } : {}),
                  ...(cloudData.availableSeries ? { availableSeries: cloudData.availableSeries } : {}),
                  ...(cloudData.defaultStandingsSeriesId
                    ? { defaultStandingsSeriesId: cloudData.defaultStandingsSeriesId }
                    : {}),
                };
              }
              if (
                !isStalePlaceholder &&
                cloudData.recentResults?.podium &&
                cloudData.recentResults.podium.length > 0
              ) {
                mergedSnapshot = {
                  ...mergedSnapshot,
                  recentResults: cloudData.recentResults,
                };
              }
            }
          } catch (cloudErr: any) {
            console.warn("Firestore home enrich warning:", cloudErr?.message);
          }
        }

        if (!cancelled) {
          setSnapshot(mergedSnapshot);
          try {
            localStorage.setItem(`${CACHE_KEY}_${seriesId}`, JSON.stringify(mergedSnapshot));
          } catch {
            // Ignore storage quota errors
          }
        }
      } catch (err: any) {
        if (!cancelled) setError(err?.message || "Failed to load schedule");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadSnapshot();
    return () => {
      cancelled = true;
    };
  }, [seriesId]);

  return { snapshot, loading, error };
}
