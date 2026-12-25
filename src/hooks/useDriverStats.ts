import { useState, useEffect } from "react";
import { doc, getDoc, collection, getDocs } from "firebase/firestore";
import { db, isCloudEnabled } from "../firebase";
import { fetchLiveLnrFeed } from "../services/sync/lnrCalendar";
import { LNR_DEFAULT_SERIES_ID } from "../services/sync/mapping";
import { getTierFromPaceIndex } from "../services/sync/lnrPaceAndResults";

export type PaceTier = "Alien" | "Competitive" | "Good" | "Midpack" | "Developing";

export interface TrackPaceRecord {
  track: string;
  trackKey: string;
  bestLap: string;
  pacePercentage: number;
  tier: PaceTier;
}

export interface DriverHistoryRound {
  roundNumber: number;
  roundId: string;
  trackName: string;
  car: string;
  qualifyingPos: number;
  finishPos: number;
  points: number;
  penalties: number;
  status: "FINISHED" | "DNF" | "DNS" | "DSQ";
}

export interface TrackCarStatRecord {
  track: string;
  trackKey: string;
  car: string;
  races: number;
  wins: number;
  podiums: number;
  bestLap: string;
  pacePercentage: number;
  tier: PaceTier;
}

export interface DriverRecentFormRound {
  roundNumber: number;
  roundId: string;
  trackName: string;
  finishPos: number;
  points: number;
}

export interface DriverProfileStats {
  id: string;
  name: string;
  class: "pro" | "proam" | "am";
  car: string;
  bio?: string;
  avatarUrl?: string;
  linkedUserId?: string;
  rating?: string | number;
  paceConfidence?: string;
  paceForm?: number;
  cleanLapRate?: number;
  consistencyMs?: number;
  paceRank?: number;
  seasonRecord: {
    races: number;
    wins: number;
    podiums: number;
    poles: number;
    fastestLaps: number;
    avgQuali: number;
    avgFinish: number;
    points: number;
    championshipPos: number;
  };
  overallPace: {
    percentage: number;
    tier: PaceTier;
    consistency: number;
    avgDeltaToPB: string;
  };
  trackPace: TrackPaceRecord[];
  trackCarStats?: TrackCarStatRecord[];
  recentForm?: DriverRecentFormRound[];
  history: DriverHistoryRound[];
}

export function getTierFromPercentage(pct: number): PaceTier {
  // Handle both PaceIndex (<=100, higher is faster) and LFM % (>=100, lower is faster)
  if (pct <= 100.2) {
    return getTierFromPaceIndex(pct);
  }
  if (pct <= 101.5) return "Alien";
  if (pct <= 103.0) return "Competitive";
  if (pct <= 104.5) return "Good";
  if (pct <= 106.0) return "Midpack";
  return "Developing";
}

const KNOWN_PLACEHOLDER_IDS = new Set([
  "apexhunter",
  "turbotadpole",
  "velocekev",
  "koalaracing",
  "rookieross",
  "shiftinggears",
  "downforcesam",
  "curbhopper",
  "latebraker99",
]);

export function useDriverProfile(driverId?: string) {
  const normalizedId = (driverId || "").toLowerCase().trim();
  const [profile, setProfile] = useState<DriverProfileStats | null>(null);
  const [allDrivers, setAllDrivers] = useState<DriverProfileStats[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadDrivers() {
      setLoading(true);
      try {
        // 1. Live Google Sheets / API PaceMetrics + Session_Results feed
        const feed = await fetchLiveLnrFeed(LNR_DEFAULT_SERIES_ID).catch(() => null);
        const liveDrivers = (feed?.league?.drivers as DriverProfileStats[] | undefined) || [];

        if (!cancelled && liveDrivers.length > 0) {
          setAllDrivers(liveDrivers);
          if (normalizedId) {
            const matched = liveDrivers.find((d) => d.id.toLowerCase() === normalizedId) || null;
            setProfile(matched);
          }
          return;
        }

        // 2. Fallback to Firestore synced driverStats
        if (isCloudEnabled && db) {
          if (normalizedId) {
            const snap = await getDoc(doc(db, "driverStats", normalizedId));
            if (!cancelled) {
              if (snap.exists() && !KNOWN_PLACEHOLDER_IDS.has(normalizedId)) {
                setProfile(snap.data() as DriverProfileStats);
              } else {
                setProfile(null);
              }
            }
          }

          const listSnap = await getDocs(collection(db, "driverStats"));
          if (!cancelled) {
            const realDrivers = listSnap.docs
              .map((d) => d.data() as DriverProfileStats)
              .filter((d) => d?.id && !KNOWN_PLACEHOLDER_IDS.has(d.id.toLowerCase()));
            setAllDrivers(realDrivers);
          }
        }
      } catch (err: any) {
        if (!cancelled) setError(err?.message || "Failed to load driver data");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadDrivers();
    return () => {
      cancelled = true;
    };
  }, [normalizedId]);

  return { profile, loading, error, allDrivers };
}
