import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Trophy, Calendar, ChevronRight } from "lucide-react";
import { useSeries } from "../hooks/useSeries";
import { useStandings } from "../hooks/useStandings";
import { LNR_DEFAULT_SERIES_ID } from "../services/sync/mapping";

export default function SeriesPage() {
  const [selectedSeason] = useState(LNR_DEFAULT_SERIES_ID);
  const [calendarFilter, setCalendarFilter] = useState<"upcoming" | "all" | "completed">("upcoming");
  const [classTab, setClassTab] = useState<"pro" | "proam" | "am">("pro");
  const [selectedSeriesGroup, setSelectedSeriesGroup] = useState<string>("");
  const { series } = useSeries(selectedSeason);
  const { standings } = useStandings(selectedSeason);

  const seriesOptions = standings.availableSeries || [];
  const activeSeriesGroupId =
    selectedSeriesGroup ||
    standings.defaultSeriesId ||
    seriesOptions[0]?.id ||
    "raging-bulls-cup";

  const selectedSeriesBundle = standings.standingsBySeries?.[activeSeriesGroupId];
  const activeStandings =
    selectedSeriesBundle?.classes?.[classTab] || standings.classes[classTab] || [];

  const nextRound = useMemo(() => {
    return (
      series.rounds.find((r) => r.status === "live") ||
      series.rounds.find((r) => r.status === "upcoming") ||
      null
    );
  }, [series.rounds]);

  const filteredRounds = useMemo(() => {
    if (calendarFilter === "upcoming") {
      return series.rounds.filter((r) => r.status === "live" || r.status === "upcoming");
    }
    if (calendarFilter === "completed") {
      return [...series.rounds].filter((r) => r.status === "completed").reverse();
    }
    return series.rounds;
  }, [series.rounds, calendarFilter]);

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 pb-24 lg:pb-12 space-y-8 text-left font-sans">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            <span>{series.name}</span>
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Live ACC schedule synced from LNR Google Calendar ({series.timezone}), session times &amp; round briefings.
          </p>
        </div>

        {/* Filter Pills */}
        <div role="tablist" aria-label="Schedule filter" className="flex bg-zinc-900 border border-zinc-800 p-1 rounded-xl gap-1 text-xs font-bold self-start sm:self-auto">
          {(
            [
              { id: "upcoming", label: "Upcoming" },
              { id: "completed", label: "Completed" },
              { id: "all", label: `All (${series.rounds.length})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={calendarFilter === tab.id}
              onClick={() => setCalendarFilter(tab.id)}
              className={`px-3.5 py-2 min-h-[44px] md:min-h-[36px] rounded-lg transition-all cursor-pointer tabular-nums ${
                calendarFilter === tab.id
                  ? "bg-brand text-white"
                  : "text-zinc-300 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Season Calendar Cards Grid */}
      <div className="space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5 tabular-nums">
            <Calendar className="w-4 h-4 text-red-400" aria-hidden="true" />
            ACC Race Calendar ({filteredRounds.length} Events)
          </span>
          <span className="text-xs text-zinc-400">
            Select event for briefing &amp; prep
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredRounds.map((r) => {
            const isCompleted = r.status === "completed";
            const isNext = nextRound?.id === r.id;
            const dateStr = r.startAt
              ? new Intl.DateTimeFormat("en-AU", {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  timeZone: "Australia/Sydney",
                }).format(new Date(r.startAt))
              : "";

            return (
              <Link
                key={r.id}
                to={`/series/round/${r.id}`}
                className={`p-4 rounded-xl border transition-all flex items-center justify-between group cursor-pointer h-full ${
                  isNext
                    ? "bg-red-950/25 border-red-500/80 shadow-lg shadow-red-500/10"
                    : "bg-zinc-900/90 hover:bg-zinc-800/80 border-zinc-800"
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-11 h-11 rounded-lg flex items-center justify-center font-bold text-xs tabular-nums shrink-0 ${
                      isNext
                        ? "bg-brand text-white"
                        : isCompleted
                        ? "bg-zinc-800 text-zinc-200"
                        : "bg-zinc-950 text-zinc-300 border border-zinc-800"
                    }`}
                  >
                    {r.isSpecialEvent ? "EVT" : `R${r.roundNumber}`}
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-white truncate">
                        {r.trackName}
                      </span>
                      {isNext && (
                        <span className="px-2 py-0.5 bg-brand text-white rounded text-[10px] font-bold uppercase tracking-wider">
                          {r.status === "live" ? "LIVE" : "NEXT"}
                        </span>
                      )}
                      {isCompleted && (
                        <span className="px-2 py-0.5 bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 rounded text-[10px] font-bold">
                          COMPLETED
                        </span>
                      )}
                      {r.format && (
                        <span className="px-2 py-0.5 bg-zinc-950 border border-zinc-800 text-zinc-200 rounded text-[10px] font-semibold">
                          {r.format}
                        </span>
                      )}
                    </div>

                    <div className="text-xs text-zinc-200 font-semibold truncate mt-1">
                      {r.seriesName}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400 mt-0.5 tabular-nums">
                      <span>{r.carName}</span>
                      <span aria-hidden="true">•</span>
                      <span className="text-zinc-300 font-medium">{dateStr} AEDT</span>
                    </div>

                    {r.notes && (
                      <div className="text-[11px] text-zinc-400 mt-1 truncate max-w-sm">
                        {r.notes}
                      </div>
                    )}
                  </div>
                </div>

                <ChevronRight className="w-4 h-4 text-zinc-400 group-hover:text-red-400 transition-colors shrink-0 ml-2" aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </div>

      {/* Season Standings Matrix */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3.5 border-b border-zinc-800">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-400" aria-hidden="true" />
              <span>
                {selectedSeriesBundle
                  ? `${selectedSeriesBundle.seriesGroupName} Standings`
                  : "Official Championship Standings"}
              </span>
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Per-series championship points by round and series class ({selectedSeriesBundle ? `${selectedSeriesBundle.completedRoundsCount}/${selectedSeriesBundle.roundsCount} rounds completed` : "synced from Session_Results"}).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
            {seriesOptions.length > 0 && (
              <select
                aria-label="Select championship series"
                value={activeSeriesGroupId}
                onChange={(e) => setSelectedSeriesGroup(e.target.value)}
                className="bg-zinc-950 border border-zinc-700 text-base md:text-xs font-semibold text-white rounded-xl px-3 py-2 min-h-[44px] md:min-h-[38px] focus:outline-none focus:border-brand cursor-pointer"
              >
                {seriesOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.name} ({opt.completedRoundsCount}/{opt.roundsCount} Rnds)
                  </option>
                ))}
              </select>
            )}

            <div role="tablist" aria-label="Championship standings class" className="flex bg-zinc-950 border border-zinc-800 p-1 rounded-xl gap-1 text-xs font-bold">
              {(["pro", "proam", "am"] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={classTab === c}
                  onClick={() => setClassTab(c)}
                  className={`px-3.5 py-2 min-h-[44px] md:min-h-[36px] rounded-lg transition-all cursor-pointer ${
                    classTab === c ? "bg-zinc-800 text-red-400 border border-zinc-700" : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {c === "proam" ? "PRO-AM" : c.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Standings Table */}
        {activeStandings.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-800 text-[11px] uppercase text-zinc-400 font-bold tracking-wider">
                  <th scope="col" className="py-2.5 px-3 w-12 text-center">Pos</th>
                  <th scope="col" className="py-2.5 px-3">Driver</th>
                  <th scope="col" className="py-2.5 px-3">Vehicle</th>
                  <th scope="col" className="py-2.5 px-3 hidden md:table-cell">Round Scores</th>
                  <th scope="col" className="py-2.5 px-3 text-center">Wins</th>
                  <th scope="col" className="py-2.5 px-3 text-center">Pod</th>
                  <th scope="col" className="py-2.5 px-3 text-right">Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/70 tabular-nums">
                {activeStandings.map((d) => {
                  const roundKeys = Object.keys(d.roundScores || {})
                    .map(Number)
                    .sort((a, b) => a - b);
                  return (
                    <tr key={d.driverId} className="hover:bg-zinc-800/50 transition-colors">
                      <td className="py-3 px-3 text-center">
                        <span
                          className={`inline-flex items-center justify-center w-6 h-6 rounded-md font-bold text-xs ${
                            d.position === 1
                              ? "bg-amber-400/20 text-amber-300 border border-amber-400/40"
                              : d.position === 2
                              ? "bg-zinc-400/20 text-zinc-200 border border-zinc-400/40"
                              : d.position === 3
                              ? "bg-amber-600/20 text-amber-400 border border-amber-600/40"
                              : "text-zinc-400"
                          }`}
                        >
                          {d.position}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <Link
                          to={`/drivers/${d.driverId}`}
                          className="font-bold text-white hover:text-red-400 transition-colors"
                        >
                          {d.name}
                        </Link>
                      </td>
                      <td className="py-3 px-3 text-zinc-300 text-xs truncate max-w-[160px]">
                        {d.car}
                      </td>
                      <td className="py-3 px-3 hidden md:table-cell text-[11px] text-zinc-400">
                        {roundKeys.length > 0
                          ? roundKeys.map((rn) => `R${rn}:${d.roundScores![rn]}`).join(" · ")
                          : "—"}
                      </td>
                      <td className="py-3 px-3 text-center text-zinc-300">{d.wins}</td>
                      <td className="py-3 px-3 text-center text-zinc-300">{d.podiums}</td>
                      <td className="py-3 px-3 text-right font-extrabold text-red-400 text-sm">
                        {d.points}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8 text-center bg-zinc-950/60 border border-zinc-800 rounded-xl space-y-2">
            <p className="text-xs font-bold text-zinc-200">
              Driver standings awaiting official results sheet upload
            </p>
            <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
              The LNR calendar sheet currently provides race dates, tracks, series, and race formats. Once a driver standings/results sheet is linked, championship points and driver profiles will appear here automatically.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
