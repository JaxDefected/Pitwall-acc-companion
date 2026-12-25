import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Trophy,
  Clock,
  Gauge,
  Wrench,
  Calendar,
  MessageSquare,
  ExternalLink,
  ChevronRight,
  Flame,
  Award,
  MapPin,
  Sparkles,
} from "lucide-react";
import { useHomeSnapshot } from "../hooks/useHomeSnapshot";
import { calculateCountdown } from "../utils/countdown";
import { TRACKS_MAP_DATA } from "../data/carNotesData";

function findTrackMap(trackName?: string, trackKey?: string) {
  if (!trackName && !trackKey) return null;
  const targetName = (trackName || "").toLowerCase();
  const targetKey = (trackKey || "").toLowerCase().replace(/_/g, " ");
  const entry = Object.entries(TRACKS_MAP_DATA).find(([name, data]) => {
    const cleanName = name.toLowerCase();
    const fullName = (data.full_name || "").toLowerCase();
    return (
      cleanName === targetName ||
      cleanName === targetKey ||
      (targetName && (cleanName.includes(targetName) || targetName.includes(cleanName) || fullName.includes(targetName))) ||
      (targetKey && (cleanName.includes(targetKey) || targetKey.includes(cleanName)))
    );
  });
  return entry ? entry[1] : null;
}

function formatSessionTime(isoString?: string) {
  if (!isoString) return { local: "—", sydney: "—" };
  try {
    const d = new Date(isoString);
    if (isNaN(d.getTime())) return { local: "—", sydney: "—" };

    const local = new Intl.DateTimeFormat(undefined, {
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      timeZoneName: "short",
    }).format(d);

    const sydney =
      new Intl.DateTimeFormat(undefined, {
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Australia/Sydney",
      }).format(d) + " AEDT";

    return { local, sydney };
  } catch {
    return { local: "—", sydney: "—" };
  }
}

export default function HomePage() {
  const { snapshot, loading } = useHomeSnapshot("lnr-acc-s18");
  const nextRound = snapshot.nextRound;

  // Live countdown to next race
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  }>({ days: 3, hours: 14, minutes: 22, seconds: 48 });

  useEffect(() => {
    if (!nextRound?.startAt) return;

    const updateTimer = () => {
      if (document.hidden) return; // Pause timer when tab is hidden
      const res = calculateCountdown(nextRound.startAt);
      setTimeLeft({
        days: res.days,
        hours: res.hours,
        minutes: res.minutes,
        seconds: res.seconds,
      });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [nextRound?.startAt]);

  const [standingsTab, setStandingsTab] = useState<"pro" | "proam" | "am">("pro");
  const [selectedSeriesGroup, setSelectedSeriesGroup] = useState<string>("");

  const seriesOptions = snapshot.availableSeries || [];
  const activeSeriesGroupId =
    selectedSeriesGroup ||
    snapshot.defaultStandingsSeriesId ||
    seriesOptions[0]?.id ||
    "";

  const selectedSeriesBundle = activeSeriesGroupId
    ? snapshot.standingsBySeries?.[activeSeriesGroupId]
    : undefined;

  const standingsList = selectedSeriesBundle
    ? (selectedSeriesBundle.classes?.[standingsTab] || []).slice(0, 5).map((d) => ({
        pos: d.position,
        driverId: d.driverId,
        name: d.name,
        points: d.points,
        wins: d.wins,
        podiums: d.podiums,
        car: d.car,
      }))
    : (snapshot.standingsTop?.[standingsTab] || []).map((d) => ({
        ...d,
        driverId: d.name.toLowerCase().replace(/[^a-z0-9_-]/g, "-"),
      }));
  const practiceTime = formatSessionTime(nextRound?.sessions?.practiceAt);
  const qualyTime = formatSessionTime(nextRound?.sessions?.qualifyingAt);
  const raceTime = formatSessionTime(nextRound?.sessions?.raceAt);
  const nextTrackMap = findTrackMap(nextRound?.trackName, nextRound?.trackKey);

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 pb-24 lg:pb-12 space-y-6 text-left font-sans">
      {/* 1. Hero Banner */}
      <div className="relative rounded-2xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border border-zinc-800 p-6 sm:p-8 overflow-hidden shadow-2xl">
        <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-red-600/15 via-transparent to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-2.5 py-1 bg-brand text-white rounded text-[11px] font-bold uppercase tracking-wider shadow-md shadow-red-600/20">
              Late Night Racing
            </span>
            <span className="text-xs font-semibold text-zinc-300">
              {snapshot.seasonLabel} · {nextRound ? nextRound.seriesName : "ACC Official Schedule"}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            ACC Series Championship Companion
          </h1>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            Live league hub, race telemetry setups, pace metrics, and engineering toolkit for console &amp; PC sim racers.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href="https://discord.gg/SX2hjFAZj"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#5865F2] hover:bg-[#4752C4] text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 min-h-[44px] rounded-lg transition-all shadow-lg shadow-[#5865F2]/20 active:scale-95"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>Join LNR Discord</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
            </a>

            <Link
              to="/series"
              className="flex items-center gap-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-xs font-bold uppercase tracking-wider px-4 py-2.5 min-h-[44px] rounded-lg border border-zinc-700 transition-all"
            >
              <Trophy className="w-4 h-4 text-amber-400" aria-hidden="true" />
              <span>Season Calendar &amp; Standings</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Round Timeline Strip */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-3.5 shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 mb-2.5">
          <span className="text-[11px] font-bold text-zinc-300 uppercase tracking-wider">
            Championship Timeline
          </span>
          <span className="text-[11px] text-zinc-400">
            Thursdays &amp; Sundays · 21:00 Sydney (AEDT)
          </span>
        </div>

        <div className="flex gap-2.5 overflow-x-auto scrollbar-none pb-1">
          {snapshot.roundTimeline.map((r) => {
            const isNext = r.status === "next" || r.roundId === nextRound?.roundId;
            const isCompleted = r.status === "completed";

            return (
              <Link
                key={r.roundId}
                to={`/series/round/${r.roundId}`}
                className={`flex-shrink-0 px-3.5 py-2.5 min-h-[56px] rounded-lg border text-left transition-all min-w-[132px] max-w-[172px] ${
                  isNext
                    ? "bg-red-950/40 border-red-500 shadow-md shadow-red-500/10 text-white"
                    : isCompleted
                    ? "bg-zinc-950/80 border-zinc-800 text-zinc-300 hover:border-zinc-700"
                    : "bg-zinc-950/50 border-zinc-800/80 text-zinc-300 hover:border-zinc-700"
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-bold tabular-nums">
                  <span>{r.isSpecialEvent ? "EVENT" : `R${r.roundNumber}`}</span>
                  {isNext && <span className="w-1.5 h-1.5 rounded-full bg-red-400" aria-hidden="true" />}
                  {isCompleted && <span className="text-emerald-400" aria-label="Completed">✓</span>}
                </div>
                <div className="text-xs font-bold text-zinc-100 mt-0.5 truncate">
                  {r.circuitName}
                </div>
                <div className="text-[10px] text-zinc-400 truncate mt-0.5">
                  {isCompleted ? "Completed" : isNext ? "Next Race" : r.seriesName}
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 3. Next Race Hero Card */}
      {nextRound && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 sm:p-6 lg:p-7 shadow-2xl space-y-6 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 bg-red-500/15 border border-red-500/30 text-red-300 rounded text-[11px] font-bold uppercase tracking-wider">
                  {nextRound.status === "live"
                    ? "Live Now"
                    : nextRound.isSpecialEvent
                    ? "Special Event"
                    : `Next · Round ${nextRound.roundNumber}`}
                </span>
                <span className="text-xs text-zinc-300 font-medium">
                  {nextRound.seriesName}
                </span>
                {nextRound.format && (
                  <span className="px-2 py-0.5 bg-zinc-950 border border-zinc-800 text-zinc-200 rounded text-[11px] font-semibold">
                    {nextRound.format}
                  </span>
                )}
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                {nextRound.trackName} — {nextRound.seriesName}
              </h2>
              <p className="text-xs text-zinc-400 mt-1">
                Class / Car: <span className="text-zinc-200 font-medium">{nextRound.carName}</span>
              </p>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-auto">
              {nextTrackMap?.svg_url && (
                <div className="bg-zinc-100 rounded-lg p-1.5 border border-zinc-700 shrink-0 hidden sm:flex items-center justify-center w-16 h-12">
                  <img
                    src={nextTrackMap.svg_url}
                    alt={`${nextRound.trackName} circuit outline`}
                    referrerPolicy="no-referrer"
                    className="max-h-9 w-auto object-contain"
                  />
                </div>
              )}
              <div className="flex items-center gap-1.5 bg-zinc-950 px-3 py-2 rounded-lg border border-zinc-800 text-xs text-zinc-200 font-medium">
                <MapPin className="w-3.5 h-3.5 text-red-400 shrink-0" aria-hidden="true" />
                <span>{nextRound.trackName}</span>
              </div>
            </div>
          </div>

          {/* Live Countdown Display */}
          <div className="bg-zinc-950/80 border border-zinc-800 rounded-xl p-4 sm:p-5">
            <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider block text-center mb-3">
              Countdown to Race Start
            </span>
            <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-lg mx-auto text-center tabular-nums">
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 sm:p-3">
                <span className="text-xl sm:text-3xl font-extrabold text-white block">
                  {String(timeLeft.days).padStart(2, "0")}
                </span>
                <span className="text-[10px] sm:text-[11px] text-zinc-400 uppercase tracking-wider font-medium">
                  Days
                </span>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 sm:p-3">
                <span className="text-xl sm:text-3xl font-extrabold text-white block">
                  {String(timeLeft.hours).padStart(2, "0")}
                </span>
                <span className="text-[10px] sm:text-[11px] text-zinc-400 uppercase tracking-wider font-medium">
                  Hours
                </span>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 sm:p-3">
                <span className="text-xl sm:text-3xl font-extrabold text-white block">
                  {String(timeLeft.minutes).padStart(2, "0")}
                </span>
                <span className="text-[10px] sm:text-[11px] text-zinc-400 uppercase tracking-wider font-medium">
                  Mins
                </span>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 sm:p-3">
                <span className="text-xl sm:text-3xl font-extrabold text-red-400 block">
                  {String(timeLeft.seconds).padStart(2, "0")}
                </span>
                <span className="text-[10px] sm:text-[11px] text-zinc-400 uppercase tracking-wider font-medium">
                  Secs
                </span>
              </div>
            </div>
          </div>

          {/* Session Times: Local vs Australia/Sydney */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs tabular-nums">
            <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-800">
              <span className="text-zinc-400 text-[11px] uppercase font-semibold block">Practice</span>
              <span className="font-bold text-white text-sm block mt-0.5">{practiceTime.local}</span>
              <span className="text-[11px] text-zinc-400 mt-0.5 block">Sydney: {practiceTime.sydney}</span>
            </div>
            <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-800">
              <span className="text-zinc-400 text-[11px] uppercase font-semibold block">Qualifying</span>
              <span className="font-bold text-white text-sm block mt-0.5">{qualyTime.local}</span>
              <span className="text-[11px] text-zinc-400 mt-0.5 block">Sydney: {qualyTime.sydney}</span>
            </div>
            <div className="bg-zinc-950 p-3.5 rounded-xl border border-zinc-800">
              <span className="text-zinc-400 text-[11px] uppercase font-semibold block">Main Race</span>
              <span className="font-bold text-red-400 text-sm block mt-0.5">{raceTime.local}</span>
              <span className="text-[11px] text-zinc-400 mt-0.5 block">Sydney: {raceTime.sydney}</span>
            </div>
          </div>

          {/* Prepare for this Round Links */}
          <div className="pt-3 border-t border-zinc-800">
            <span className="text-[11px] font-bold text-zinc-300 uppercase tracking-wider block mb-2.5">
              Prepare For This Round
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <Link
                to={`/setups/jaxtune?track=${nextRound.trackKey}`}
                className="flex items-center justify-center gap-1.5 p-2.5 min-h-[44px] bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 hover:border-red-500/50 rounded-lg text-xs font-semibold text-zinc-200 transition-all text-center"
              >
                <Gauge className="w-4 h-4 text-red-400 shrink-0" aria-hidden="true" />
                <span>Round Setups</span>
              </Link>
              <Link
                to={`/lap-times?track=${nextRound.trackKey}`}
                className="flex items-center justify-center gap-1.5 p-2.5 min-h-[44px] bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 hover:border-red-500/50 rounded-lg text-xs font-semibold text-zinc-200 transition-all text-center"
              >
                <Clock className="w-4 h-4 text-red-400 shrink-0" aria-hidden="true" />
                <span>Lap Targets</span>
              </Link>
              <Link
                to="/engineer"
                className="flex items-center justify-center gap-1.5 p-2.5 min-h-[44px] bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 hover:border-emerald-500/50 rounded-lg text-xs font-semibold text-zinc-200 transition-all text-center"
              >
                <Wrench className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>Ask Engineer</span>
              </Link>
              <Link
                to={`/series/round/${nextRound.roundId}`}
                className="flex items-center justify-center gap-1.5 p-2.5 min-h-[44px] bg-red-500/15 hover:bg-red-500/25 border border-red-500/35 rounded-lg text-xs font-semibold text-red-300 transition-all text-center"
              >
                <span>Round Intel →</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Upcoming ACC Schedule Strip */}
      {snapshot.upcomingRaces && snapshot.upcomingRaces.length > 0 && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 sm:p-5 shadow-lg space-y-3.5">
          <div className="flex items-center justify-between pb-2.5 border-b border-zinc-800">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-red-400" aria-hidden="true" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Upcoming LNR ACC Races
              </h3>
            </div>
            <Link
              to="/series"
              className="text-xs text-red-400 hover:text-red-300 font-semibold flex items-center gap-1 min-h-[44px] sm:min-h-0"
            >
              <span>Full Calendar</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {snapshot.upcomingRaces.slice(0, 4).map((race) => (
              <Link
                key={race.roundId}
                to={`/series/round/${race.roundId}`}
                className="p-3.5 bg-zinc-950/70 hover:bg-zinc-800/80 border border-zinc-800 hover:border-red-500/40 rounded-xl transition-all space-y-1.5 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between text-[11px] tabular-nums">
                  <span className="font-bold text-red-400">{race.dateFormatted}</span>
                  <span className="px-1.5 py-0.5 bg-zinc-900 border border-zinc-800 rounded text-zinc-200 font-medium">
                    {race.format}
                  </span>
                </div>
                <div className="text-sm font-bold text-white truncate">
                  {race.trackName}
                </div>
                <div className="text-xs text-zinc-300 truncate">
                  {race.seriesName}
                </div>
                <div className="text-[11px] text-zinc-400 truncate">
                  {race.car}
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* 4. Standings Snapshot & Recent Results Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Standings Snapshot (Col 7) */}
        <div className="lg:col-span-7 bg-zinc-900 border border-zinc-800 rounded-2xl p-4 sm:p-5 shadow-lg space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-zinc-800">
            <div className="flex items-center gap-2 min-w-0">
              <Trophy className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-white truncate">
                {selectedSeriesBundle ? `${selectedSeriesBundle.seriesGroupName} Standings` : "Championship Standings Snapshot"}
              </h3>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              {seriesOptions.length > 0 && (
                <select
                  aria-label="Select championship series"
                  value={activeSeriesGroupId}
                  onChange={(e) => setSelectedSeriesGroup(e.target.value)}
                  className="bg-zinc-950 border border-zinc-700 text-base md:text-[11px] font-semibold text-zinc-100 rounded-lg px-2.5 py-1.5 min-h-[44px] md:min-h-[32px] focus:outline-none focus:border-brand cursor-pointer"
                >
                  {seriesOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.name}
                    </option>
                  ))}
                </select>
              )}
              <Link
                to="/series"
                className="text-xs text-red-400 hover:text-red-300 font-semibold flex items-center gap-1 min-h-[44px] sm:min-h-0"
              >
                <span>Full Standings</span>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Class Tabs */}
          <div role="tablist" aria-label="Standings class filter" className="flex bg-zinc-950 border border-zinc-800 p-1 rounded-xl gap-1 text-xs font-bold uppercase tracking-wider">
            {(["pro", "proam", "am"] as const).map((cls) => (
              <button
                key={cls}
                type="button"
                role="tab"
                aria-selected={standingsTab === cls}
                onClick={() => setStandingsTab(cls)}
                className={`flex-1 py-2 min-h-[44px] md:min-h-[36px] rounded-lg transition-all cursor-pointer ${
                  standingsTab === cls
                    ? "bg-zinc-800 text-red-400 shadow-sm border border-zinc-700"
                    : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {cls === "pro" ? "Pro" : cls === "proam" ? "Pro-Am" : "Am"}
              </button>
            ))}
          </div>

          {/* Standings Table */}
          {standingsList.length > 0 ? (
            <div className="space-y-1.5">
              {standingsList.map((row) => (
                <Link
                  key={`${row.pos}-${row.name}`}
                  to={`/drivers/${row.driverId}`}
                  className="flex items-center justify-between p-3 bg-zinc-950/60 border border-zinc-800 rounded-xl text-xs hover:bg-zinc-800/60 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-6 text-center font-extrabold tabular-nums shrink-0 ${
                        row.pos === 1
                          ? "text-amber-400"
                          : row.pos === 2
                          ? "text-zinc-200"
                          : row.pos === 3
                          ? "text-amber-500"
                          : "text-zinc-400"
                      }`}
                    >
                      {row.pos}
                    </span>
                    <div className="min-w-0">
                      <span className="font-bold text-white block truncate">@{row.name}</span>
                      <span className="text-[11px] text-zinc-400 truncate block">{row.car}</span>
                    </div>
                  </div>

                  <div className="text-right tabular-nums shrink-0 ml-2">
                    <span className="font-bold text-white text-sm block">
                      {row.points} pts
                    </span>
                    <span className="text-[10px] text-zinc-400">
                      {row.wins}W · {row.podiums}P
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="p-6 text-center bg-zinc-950/60 border border-zinc-800 rounded-xl space-y-1.5">
              <p className="text-xs font-bold text-zinc-200">
                Official driver standings awaiting results sheet upload
              </p>
              <p className="text-xs text-zinc-400">
                Calendar data is synced live from Google Sheets (ACC events only). Connect a driver results sheet to populate championship points.
              </p>
            </div>
          )}
        </div>

        {/* Recent Results (Col 5) */}
        {snapshot.recentResults && (
          <div className="lg:col-span-5 bg-zinc-900 border border-zinc-800 rounded-2xl p-4 sm:p-5 shadow-lg space-y-4">
            <div className="flex items-center justify-between pb-2.5 border-b border-zinc-800">
              <div className="flex items-center gap-2 min-w-0">
                <Award className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-white truncate">
                  Last Completed: {snapshot.recentResults.trackName}
                </h3>
              </div>
              <Link
                to={`/series/round/${snapshot.recentResults.roundId}`}
                className="text-xs text-red-400 hover:text-red-300 font-semibold flex items-center gap-1 shrink-0 min-h-[44px] sm:min-h-0"
              >
                <span>Round Details</span>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="flex items-center justify-between text-xs text-zinc-300 bg-zinc-950/60 border border-zinc-800 px-3 py-2 rounded-lg">
              <span className="truncate font-semibold text-zinc-200">{snapshot.recentResults.seriesName}</span>
              {snapshot.recentResults.format && (
                <span className="text-zinc-400 shrink-0 ml-2">{snapshot.recentResults.format}</span>
              )}
            </div>

            {/* Podium */}
            {snapshot.recentResults.podium.length > 0 ? (
              <div className="space-y-2">
                {snapshot.recentResults.podium.map((p) => (
                  <div
                    key={p.pos}
                    className="flex items-center justify-between p-3 bg-zinc-950 border border-zinc-800 rounded-xl"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`text-base font-extrabold tabular-nums ${
                          p.pos === 1
                            ? "text-amber-400"
                            : p.pos === 2
                            ? "text-zinc-200"
                            : "text-amber-500"
                        }`}
                      >
                        P{p.pos}
                      </span>
                      <div>
                        <span className="text-xs font-bold text-white block">
                          @{p.name}
                        </span>
                        <span className="text-[11px] text-zinc-400">{p.car}</span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-zinc-200 tabular-nums">
                      {p.gap}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center bg-zinc-950/60 border border-zinc-800 rounded-xl space-y-1.5">
                <p className="text-xs font-bold text-zinc-200">
                  Awaiting Official Race Classification
                </p>
                <p className="text-xs text-zinc-400">
                  No driver classification sheet has been linked for this completed round yet.
                </p>
              </div>
            )}

            {/* Fastest Lap Banner */}
            {snapshot.recentResults.fastestLap && (
              <div className="bg-purple-500/15 border border-purple-500/30 rounded-lg p-3 text-xs flex items-center justify-between text-purple-200">
                <span className="text-[11px] uppercase font-bold">Fastest Lap (+1 pt):</span>
                <span className="font-bold tabular-nums">
                  @{snapshot.recentResults.fastestLap.name} — {snapshot.recentResults.fastestLap.lapTime}
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 5. Race Prep Toolkit Tiles */}
      <div className="space-y-3 pt-2">
        <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
          ACC Race Prep &amp; Engineering Toolkit
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/lap-times"
            className="p-5 bg-zinc-900 hover:bg-zinc-800/80 border border-zinc-800 hover:border-red-500/40 rounded-xl transition-all group h-full flex flex-col"
          >
            <div className="p-2.5 bg-red-500/15 text-red-400 rounded-lg w-fit mb-3 group-hover:scale-105 transition-transform">
              <Clock className="w-5 h-5" aria-hidden="true" />
            </div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-1">
              Lap Times Reference
            </h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Alien, Competitive, and Midpack benchmark times across GT2, GT3, and GT4.
            </p>
          </Link>

          <Link
            to="/engineer"
            className="p-5 bg-zinc-900 hover:bg-zinc-800/80 border border-zinc-800 hover:border-emerald-500/40 rounded-xl transition-all group h-full flex flex-col"
          >
            <div className="p-2.5 bg-emerald-500/15 text-emerald-400 rounded-lg w-fit mb-3 group-hover:scale-105 transition-transform">
              <Wrench className="w-5 h-5" aria-hidden="true" />
            </div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-1">
              AI Race Engineer
            </h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Instant handling diagnostics for oversteer, understeer, and tyre wear on track.
            </p>
          </Link>

          <Link
            to="/setups/jaxtune"
            className="p-5 bg-zinc-900 hover:bg-zinc-800/80 border border-zinc-800 hover:border-red-500/40 rounded-xl transition-all group h-full flex flex-col"
          >
            <div className="p-2.5 bg-red-500/15 text-red-400 rounded-lg w-fit mb-3 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" aria-hidden="true" />
            </div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-1">
              Jaxtune Setups
            </h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Curated baseline setups with thermal compensator and sandbox tuning sliders.
            </p>
          </Link>

          <Link
            to="/setups/community"
            className="p-5 bg-zinc-900 hover:bg-zinc-800/80 border border-zinc-800 hover:border-red-500/40 rounded-xl transition-all group h-full flex flex-col"
          >
            <div className="p-2.5 bg-red-500/15 text-red-400 rounded-lg w-fit mb-3 group-hover:scale-105 transition-transform">
              <Gauge className="w-5 h-5" aria-hidden="true" />
            </div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-1">
              Community Tunes
            </h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              User-submitted setups, team cloud variants, and GitHub repository synchronization.
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
