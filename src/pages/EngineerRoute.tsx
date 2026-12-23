import React, { useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Wrench } from "lucide-react";
import AiRaceEngineer from "../components/AiRaceEngineer";
import { useSetups } from "../context/SetupContext";
import SectionErrorBoundary from "../components/SectionErrorBoundary";
import { parseAccSetup, ACC_CARS, ACC_TRACKS } from "../utils/accParser";

export default function EngineerRoute() {
  const [searchParams, setSearchParams] = useSearchParams();
  const setupIdParam = searchParams.get("setupId") || searchParams.get("setup") || "";
  const { setupsList, activeSetup, setActiveSetup } = useSetups();

  const sortedSetups = useMemo(() => {
    return [...setupsList].sort((a, b) => a.name.localeCompare(b.name));
  }, [setupsList]);

  // Selected setup priority: setup from query param -> active setup from context
  const targetSetup = useMemo(() => {
    if (setupIdParam) {
      const found = setupsList.find((s) => s.id === setupIdParam);
      if (found) return found;
    }
    return activeSetup;
  }, [setupIdParam, setupsList, activeSetup]);

  const targetParsed = useMemo(() => {
    if (!targetSetup) return null;
    return parseAccSetup(targetSetup.rawData, targetSetup.name);
  }, [targetSetup]);

  const handleSelectSetup = (selectedId: string) => {
    const next = new URLSearchParams(searchParams);
    if (!selectedId) {
      next.delete("setupId");
      next.delete("setup");
      setSearchParams(next, { replace: true });
      return;
    }
    next.set("setupId", selectedId);
    next.delete("setup");
    setSearchParams(next, { replace: true });
    const found = setupsList.find((s) => s.id === selectedId);
    if (found) {
      setActiveSetup(found);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 pb-24 lg:pb-12 font-sans space-y-4">
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3">
          <div className="p-2.5 bg-red-500/15 border border-red-500/30 rounded-xl text-red-400 shrink-0">
            <Wrench className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-zinc-100">
              AI Race Engineer
            </h1>
            <p className="text-xs text-zinc-400 mt-0.5">
              Diagnose handling issues locally or discuss telemetry with a loaded ACC setup.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full md:w-auto">
          <div className="flex flex-col gap-1 flex-1 md:w-72">
            <label
              htmlFor="engineer-setup-select"
              className="text-[11px] font-semibold uppercase tracking-wider text-zinc-300"
            >
              Pick a Setup Context
            </label>
            <select
              id="engineer-setup-select"
              value={targetSetup?.id || ""}
              onChange={(e) => handleSelectSetup(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-700 hover:border-zinc-600 rounded-lg px-3 py-2 text-base md:text-xs text-zinc-100 min-h-[44px] md:min-h-[38px] focus:outline-none focus:border-brand cursor-pointer"
            >
              <option value="">General ACC advice (no setup loaded)</option>
              {sortedSetups.map((setup) => {
                const carLabel = ACC_CARS[setup.car]?.split(" ")[0] || setup.car;
                const trackLabel = ACC_TRACKS[setup.track] || setup.track;
                return (
                  <option key={setup.id} value={setup.id}>
                    {setup.name} — {carLabel} @ {trackLabel}
                  </option>
                );
              })}
            </select>
          </div>
          <Link
            to="/setups/community"
            className="sm:self-end inline-flex items-center justify-center px-3.5 py-2 min-h-[44px] md:min-h-[38px] rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-xs font-semibold text-zinc-200 transition-colors whitespace-nowrap"
          >
            Browse Setups
          </Link>
        </div>
      </div>

      <SectionErrorBoundary
        fallbackTitle="Race Engineer error"
        fallbackMessage="The AI Race Engineer encountered an error. Reset to continue."
      >
        <AiRaceEngineer
          activeSetup={targetSetup}
          parsedSetupData={targetParsed}
        />
      </SectionErrorBoundary>
    </div>
  );
}
