import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  BarChart2,
  Lock,
  Search,
  LogIn,
  ArrowUpDown,
  Zap,
  Award,
  ChevronRight,
  Filter,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useDriverProfile, DriverProfileStats, PaceTier } from "../hooks/useDriverStats";

type SortField = "rank" | "name" | "pace" | "consistency" | "points" | "wins" | "avgFinish";

export default function StatsPage() {
  const { user, login } = useAuth();
  const { allDrivers, loading } = useDriverProfile();

  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState("all");
  const [sortField, setSortField] = useState<SortField>("pace");
  const [sortAsc, setSortAsc] = useState(false);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  const processedDrivers = useMemo(() => {
    return allDrivers
      .filter((d) => {
        if (search.trim() && !d.name.toLowerCase().includes(search.toLowerCase())) return false;
        if (classFilter !== "all" && d.class !== classFilter) return false;
        return true;
      })
      .sort((a, b) => {
        let diff = 0;
        if (sortField === "rank" || sortField === "points") {
          diff = a.seasonRecord.points - b.seasonRecord.points;
        } else if (sortField === "name") {
          diff = a.name.localeCompare(b.name);
        } else if (sortField === "pace") {
          // PaceIndex: higher percentage = faster
          diff = a.overallPace.percentage - b.overallPace.percentage;
          return sortAsc ? diff : -diff;
        } else if (sortField === "consistency") {
          diff = a.overallPace.consistency - b.overallPace.consistency;
        } else if (sortField === "wins") {
          diff = a.seasonRecord.wins - b.seasonRecord.wins;
        } else if (sortField === "avgFinish") {
          diff = a.seasonRecord.avgFinish - b.seasonRecord.avgFinish;
          return sortAsc ? diff : -diff; // lower avg finish is better
        }
        return sortAsc ? diff : -diff;
      });
  }, [allDrivers, search, classFilter, sortField, sortAsc]);

  const getTierColor = (tier: PaceTier) => {
    switch (tier) {
      case "Alien":
        return "text-purple-400 bg-purple-950/40 border-purple-800/60";
      case "Competitive":
        return "text-emerald-400 bg-emerald-950/40 border-emerald-800/60";
      case "Good":
        return "text-amber-400 bg-amber-950/40 border-amber-800/60";
      case "Midpack":
        return "text-blue-400 bg-blue-950/40 border-blue-800/60";
      default:
        return "text-zinc-400 bg-zinc-950 border-zinc-800";
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 pb-24 lg:pb-12 space-y-6 text-left font-sans">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-red-400 shrink-0" aria-hidden="true" />
            <span>LNR Driver Pace &amp; Race Leaderboard</span>
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Official pace metrics relative to ACC reference tiers, lap consistency, and season telemetry.
          </p>
        </div>

        {!user && (
          <button
            type="button"
            onClick={login}
            className="flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] bg-brand hover:bg-brand-hover text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-all shadow-md self-start sm:self-auto cursor-pointer"
          >
            <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Sign In for Full Telemetry</span>
          </button>
        )}
      </div>

      {/* Filter Bar */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-3.5 sm:p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 inset-y-0 my-auto w-4 h-4 text-zinc-400 pointer-events-none" aria-hidden="true" />
          <input
            type="search"
            aria-label="Search driver gamertag"
            placeholder="Search driver gamertag..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-zinc-950 border border-zinc-700 rounded-lg pl-9 pr-3 py-2 min-h-[44px] md:min-h-[38px] text-base md:text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand"
          />
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <label htmlFor="stats-class-filter" className="text-xs font-semibold text-zinc-300 uppercase shrink-0">Class:</label>
          <select
            id="stats-class-filter"
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="flex-1 sm:flex-none bg-zinc-950 border border-zinc-700 text-base md:text-xs text-white rounded-lg px-3 py-2 min-h-[44px] md:min-h-[38px] focus:outline-none focus:border-brand cursor-pointer"
          >
            <option value="all">All Classes</option>
            <option value="pro">GT3 Pro</option>
            <option value="proam">GT3 Pro-Am</option>
            <option value="am">GT3 Am</option>
          </select>
        </div>
      </div>

      {/* Table */}
      {processedDrivers.length > 0 ? (
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
            <thead className="bg-zinc-950 text-zinc-300 uppercase text-[11px] tracking-wider border-b border-zinc-800">
              <tr>
                <th scope="col" className="py-3 px-4">
                  <button
                    type="button"
                    onClick={() => handleSort("rank")}
                    className="flex items-center gap-1 hover:text-white cursor-pointer font-bold uppercase tracking-wider"
                  >
                    Pos <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                  </button>
                </th>
                <th scope="col" className="py-3 px-4">
                  <button
                    type="button"
                    onClick={() => handleSort("name")}
                    className="flex items-center gap-1 hover:text-white cursor-pointer font-bold uppercase tracking-wider"
                  >
                    Driver <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                  </button>
                </th>
                <th scope="col" className="py-3 px-4 font-bold">Class</th>
                <th scope="col" className="py-3 px-4">
                  <button
                    type="button"
                    onClick={() => handleSort("pace")}
                    className="flex items-center gap-1 hover:text-white cursor-pointer font-bold uppercase tracking-wider"
                  >
                    Headline Pace <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                  </button>
                </th>

                {user ? (
                  <>
                    <th scope="col" className="py-3 px-4 text-center font-bold">Races</th>
                    <th scope="col" className="py-3 px-4 text-center">
                      <button
                        type="button"
                        onClick={() => handleSort("wins")}
                        className="inline-flex items-center justify-center gap-1 hover:text-white cursor-pointer font-bold uppercase tracking-wider"
                      >
                        Wins <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </th>
                    <th scope="col" className="py-3 px-4 text-center">
                      <button
                        type="button"
                        onClick={() => handleSort("consistency")}
                        className="inline-flex items-center justify-center gap-1 hover:text-white cursor-pointer font-bold uppercase tracking-wider"
                      >
                        Consistency <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </th>
                    <th scope="col" className="py-3 px-4 text-center">
                      <button
                        type="button"
                        onClick={() => handleSort("avgFinish")}
                        className="inline-flex items-center justify-center gap-1 hover:text-white cursor-pointer font-bold uppercase tracking-wider"
                      >
                        Avg Pos <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </th>
                    <th scope="col" className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleSort("points")}
                        className="inline-flex items-center justify-end gap-1 hover:text-white cursor-pointer font-bold uppercase tracking-wider"
                      >
                        Points <ArrowUpDown className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </th>
                  </>
                ) : (
                  <th scope="col" className="py-3 px-4 text-zinc-400 font-semibold">
                    <span className="flex items-center gap-1">
                      <Lock className="w-3 h-3" aria-hidden="true" /> Full Breakdown (Sign in)
                    </span>
                  </th>
                )}
                <th scope="col" className="py-3 px-4 text-right font-bold">Profile</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800 tabular-nums">
              {processedDrivers.map((d, index) => {
                const tierClass = getTierColor(d.overallPace.tier);

                return (
                  <tr key={d.id} className="hover:bg-zinc-800/60 transition-colors">
                    <td className="py-3 px-4 font-bold text-zinc-300">
                      #{index + 1}
                    </td>

                    <td className="py-3 px-4">
                      <Link
                        to={`/drivers/${d.id}`}
                        className="font-bold text-white hover:text-red-400 transition-colors block"
                      >
                        @{d.name}
                      </Link>
                      <span className="text-[11px] text-zinc-400">{d.car}</span>
                    </td>

                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 bg-zinc-950 border border-zinc-800 rounded text-[11px] uppercase font-bold text-zinc-200">
                        {d.class.toUpperCase()}
                      </span>
                    </td>

                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded border text-[11px] font-bold ${tierClass}`}>
                        {d.overallPace.percentage}% ({d.overallPace.tier})
                      </span>
                    </td>

                    {user ? (
                      <>
                        <td className="py-3 px-4 text-center text-zinc-200">
                          {d.seasonRecord.races}
                        </td>
                        <td className="py-3 px-4 text-center text-amber-300 font-bold">
                          {d.seasonRecord.wins}
                        </td>
                        <td className="py-3 px-4 text-center text-emerald-300 font-bold">
                          {d.overallPace.consistency}%
                        </td>
                        <td className="py-3 px-4 text-center text-zinc-200 font-bold">
                          {d.seasonRecord.avgFinish.toFixed(1)}
                        </td>
                        <td className="py-3 px-4 text-right font-extrabold text-red-400 text-sm">
                          {d.seasonRecord.points}
                        </td>
                      </>
                    ) : (
                      <td className="py-3 px-4 text-zinc-400 text-xs italic">
                        Sign in to view telemetry metrics
                      </td>
                    )}

                    <td className="py-3 px-4 text-right">
                      <Link
                        to={`/drivers/${d.id}`}
                        className="inline-flex items-center gap-1 text-xs text-red-400 hover:text-red-300 font-semibold"
                      >
                        Profile <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 sm:p-10 text-center space-y-2.5">
          <BarChart2 className="w-8 h-8 text-zinc-400 mx-auto" aria-hidden="true" />
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">
            {loading ? "Loading Driver Telemetry..." : "Driver Stats & Pace Awaiting Results Sheet"}
          </h2>
          <p className="text-xs text-zinc-400 max-w-lg mx-auto leading-relaxed">
            The active LNR Google Calendar only supplies race dates, tracks, and series. Once an ACC driver results or pace spreadsheet is connected, verified competitor stats and lap telemetry will appear here.
          </p>
          <div className="pt-2">
            <Link
              to="/series"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-xs font-semibold text-red-400 transition-colors"
            >
              <span>View Live ACC Race Schedule</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
