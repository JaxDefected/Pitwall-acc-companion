import { useState, useMemo, useEffect } from "react";
import { Sparkles, Wrench, AlertTriangle, Gauge } from "lucide-react";
import { TRACK_FUEL_RANGES, DEFAULT_FUEL_RANGE } from "../utils/accParser";

export interface FuelStrategyTabProps {
  fuel: number;
  activeTrack?: string;
  isTuneMode: boolean;
  onAdjustSetupValue: (field: string, delta: number) => void;
}

interface Stint {
  index: number;
  durationMins: number;
  laps: number;
  fuelNeeded: number;
  isOverfilled: boolean;
}

export default function FuelStrategyTab({
  fuel,
  activeTrack,
  isTuneMode,
  onAdjustSetupValue,
}: FuelStrategyTabProps) {
  // Interactive Race Fuel Calculator states
  const [fuelRaceTime, setFuelRaceTime] = useState<number>(20); // race duration in mins
  const [fuelLapTimeMin, setFuelLapTimeMin] = useState<number | "">(1);
  const [fuelLapTimeSec, setFuelLapTimeSec] = useState<number | "">(45);
  const [fuelPerLap, setFuelPerLap] = useState<number>(3.2); // litres consumed per lap
  const [fuelSafetyLaps, setFuelSafetyLaps] = useState<number>(2); // safety buffer laps

  // Track-aware consumption ranges
  const activeFuelRange = useMemo(() => {
    return TRACK_FUEL_RANGES[activeTrack || ""] || DEFAULT_FUEL_RANGE;
  }, [activeTrack]);

  // Auto-update fuelPerLap to the track-appropriate default when setup changes
  useEffect(() => {
    if (activeTrack) {
      const range = TRACK_FUEL_RANGES[activeTrack] || DEFAULT_FUEL_RANGE;
      setFuelPerLap(range.default);
    }
  }, [activeTrack]);

  // Pit Window & Stint Strategy Planner states
  const [pitMandatoryFuel, setPitMandatoryFuel] = useState<boolean>(true);
  const [pitMandatoryTyres, setPitMandatoryTyres] = useState<boolean>(true);
  const [pitMaxFuelCapacity, setPitMaxFuelCapacity] = useState<number>(120);
  const [pitNumberOfStops, setPitNumberOfStops] = useState<number>(1);
  const [pitStrategyPreference, setPitStrategyPreference] = useState<"balanced" | "undercut" | "overcut">("balanced");

  // Pit & Stint Strategy Model calculations
  const getPitStrategyModel = () => {
    const minVal = fuelLapTimeMin === "" ? 0 : fuelLapTimeMin;
    const secVal = fuelLapTimeSec === "" ? 0 : fuelLapTimeSec;
    const lapTimeSec = minVal * 60 + secVal;
    const totalRaceSecs = fuelRaceTime * 60;
    const estTotalLaps = lapTimeSec > 0 ? Math.ceil(totalRaceSecs / lapTimeSec) : 0;
    const safetyBufferLaps = fuelSafetyLaps;
    const totalLapsWithBuffer = estTotalLaps + safetyBufferLaps;
    const totalFuelNeeded = totalLapsWithBuffer * fuelPerLap;

    const stintsCount = pitNumberOfStops + 1;
    const stints: Stint[] = [];
    let msg = "";
    let alertMsg = "";

    if (pitNumberOfStops === 0) {
      // 0 stops = 1 single stint
      const overfill = totalFuelNeeded > pitMaxFuelCapacity;
      stints.push({
        index: 1,
        durationMins: fuelRaceTime,
        laps: estTotalLaps,
        fuelNeeded: totalFuelNeeded,
        isOverfilled: overfill,
      });
      if (overfill) {
        alertMsg = `⚠️ Critical: Total fuel required (${totalFuelNeeded.toFixed(1)}L) exceeds max tank capacity (${pitMaxFuelCapacity}L). You MUST plan at least 1 pitstop!`;
      } else {
        msg = "✓ Standard single stint. No pitstop required.";
      }
    } else if (pitNumberOfStops === 1) {
      // 1 stop = 2 stints
      let ratio1 = 0.5;
      let ratio2 = 0.5;

      if (pitStrategyPreference === "undercut") {
        ratio1 = 0.4;
        ratio2 = 0.6;
      } else if (pitStrategyPreference === "overcut") {
        ratio1 = 0.6;
        ratio2 = 0.4;
      }

      const laps1 = Math.ceil(estTotalLaps * ratio1);
      const laps2 = estTotalLaps - laps1;

      const stint1Fuel = (laps1 + Math.ceil(safetyBufferLaps / 2)) * fuelPerLap;
      const stint2Fuel = (laps2 + Math.floor(safetyBufferLaps / 2)) * fuelPerLap;

      const stint1Overfilled = stint1Fuel > pitMaxFuelCapacity;
      const stint2Overfilled = stint2Fuel > pitMaxFuelCapacity;

      stints.push({
        index: 1,
        durationMins: Math.round(fuelRaceTime * ratio1 * 10) / 10,
        laps: laps1,
        fuelNeeded: stint1Overfilled ? pitMaxFuelCapacity : stint1Fuel,
        isOverfilled: stint1Overfilled,
      });

      stints.push({
        index: 2,
        durationMins: Math.round(fuelRaceTime * ratio2 * 10) / 10,
        laps: laps2,
        fuelNeeded: stint2Overfilled ? pitMaxFuelCapacity : stint2Fuel,
        isOverfilled: stint2Overfilled,
      });

      if (stint1Overfilled || stint2Overfilled) {
        alertMsg = `⚠️ Tank limitation reached! One of your stints exceeds ${pitMaxFuelCapacity}L capacity. Consider planning 2 stops or shifting the stint balance.`;
      }
    } else if (pitNumberOfStops === 2) {
      // 2 stops = 3 stints
      let ratio1 = 0.33;
      let ratio2 = 0.33;
      let ratio3 = 0.34;

      if (pitStrategyPreference === "undercut") {
        ratio1 = 0.25;
        ratio2 = 0.35;
        ratio3 = 0.4;
      } else if (pitStrategyPreference === "overcut") {
        ratio1 = 0.4;
        ratio2 = 0.35;
        ratio3 = 0.25;
      }

      const laps1 = Math.ceil(estTotalLaps * ratio1);
      const laps2 = Math.ceil(estTotalLaps * ratio2);
      const laps3 = estTotalLaps - laps1 - laps2;

      const stint1Fuel = (laps1 + 1) * fuelPerLap;
      const stint2Fuel = (laps2 + 1) * fuelPerLap;
      const stint3Fuel = (laps3 + (safetyBufferLaps - 2)) * fuelPerLap;

      stints.push({
        index: 1,
        durationMins: Math.round(fuelRaceTime * ratio1 * 10) / 10,
        laps: laps1,
        fuelNeeded: stint1Fuel > pitMaxFuelCapacity ? pitMaxFuelCapacity : stint1Fuel,
        isOverfilled: stint1Fuel > pitMaxFuelCapacity,
      });
      stints.push({
        index: 2,
        durationMins: Math.round(fuelRaceTime * ratio2 * 10) / 10,
        laps: laps2,
        fuelNeeded: stint2Fuel > pitMaxFuelCapacity ? pitMaxFuelCapacity : stint2Fuel,
        isOverfilled: stint2Fuel > pitMaxFuelCapacity,
      });
      stints.push({
        index: 3,
        durationMins: Math.round(fuelRaceTime * ratio3 * 10) / 10,
        laps: laps3,
        fuelNeeded: stint3Fuel > pitMaxFuelCapacity ? pitMaxFuelCapacity : stint3Fuel,
        isOverfilled: stint3Fuel > pitMaxFuelCapacity,
      });
    } else if (pitNumberOfStops === 3) {
      // 3 stops = 4 stints
      let ratio1 = 0.25;
      let ratio2 = 0.25;
      let ratio3 = 0.25;
      let ratio4 = 0.25;

      if (pitStrategyPreference === "undercut") {
        ratio1 = 0.20;
        ratio2 = 0.25;
        ratio3 = 0.27;
        ratio4 = 0.28;
      } else if (pitStrategyPreference === "overcut") {
        ratio1 = 0.28;
        ratio2 = 0.27;
        ratio3 = 0.25;
        ratio4 = 0.20;
      }

      const laps1 = Math.ceil(estTotalLaps * ratio1);
      const laps2 = Math.ceil(estTotalLaps * ratio2);
      const laps3 = Math.ceil(estTotalLaps * ratio3);
      const laps4 = estTotalLaps - laps1 - laps2 - laps3;

      const stint1Fuel = (laps1 + 1) * fuelPerLap;
      const stint2Fuel = (laps2 + 1) * fuelPerLap;
      const stint3Fuel = (laps3 + 1) * fuelPerLap;
      const stint4Fuel = (laps4 + Math.max(0, safetyBufferLaps - 3)) * fuelPerLap;

      stints.push({
        index: 1,
        durationMins: Math.round(fuelRaceTime * ratio1 * 10) / 10,
        laps: laps1,
        fuelNeeded: stint1Fuel > pitMaxFuelCapacity ? pitMaxFuelCapacity : stint1Fuel,
        isOverfilled: stint1Fuel > pitMaxFuelCapacity,
      });
      stints.push({
        index: 2,
        durationMins: Math.round(fuelRaceTime * ratio2 * 10) / 10,
        laps: laps2,
        fuelNeeded: stint2Fuel > pitMaxFuelCapacity ? pitMaxFuelCapacity : stint2Fuel,
        isOverfilled: stint2Fuel > pitMaxFuelCapacity,
      });
      stints.push({
        index: 3,
        durationMins: Math.round(fuelRaceTime * ratio3 * 10) / 10,
        laps: laps3,
        fuelNeeded: stint3Fuel > pitMaxFuelCapacity ? pitMaxFuelCapacity : stint3Fuel,
        isOverfilled: stint3Fuel > pitMaxFuelCapacity,
      });
      stints.push({
        index: 4,
        durationMins: Math.round(fuelRaceTime * ratio4 * 10) / 10,
        laps: laps4,
        fuelNeeded: stint4Fuel > pitMaxFuelCapacity ? pitMaxFuelCapacity : stint4Fuel,
        isOverfilled: stint4Fuel > pitMaxFuelCapacity,
      });
    }

    const standardMaxInitialFuel = Math.min(pitMaxFuelCapacity, totalFuelNeeded);
    const splitStartingFuel =
      stints.length > 0
        ? stintsCount > 1
          ? stints[0].fuelNeeded
          : totalFuelNeeded
        : totalFuelNeeded;
    const fuelWeightDifference = Math.max(0, (standardMaxInitialFuel - splitStartingFuel) * 0.74);
    const estimatedTimeGainPerLap = (fuelWeightDifference / 10) * 0.08;

    return {
      estTotalLaps,
      totalFuelNeeded,
      stints,
      msg,
      alertMsg,
      fuelWeightDifference,
      estimatedTimeGainPerLap,
    };
  };

  const pitStrategy = getPitStrategyModel();
  const calculatedFuelLapTimeSec =
    (fuelLapTimeMin === "" ? 0 : fuelLapTimeMin) * 60 +
    (fuelLapTimeSec === "" ? 0 : fuelLapTimeSec);

  return (
    <div id="tabpanel-fuel" role="tabpanel" aria-labelledby="tab-btn-fuel" className="space-y-5 py-2 font-sans text-zinc-100">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
        {/* Current Load display (4 cols) */}
        <div className="md:col-span-4 bg-zinc-900 border border-zinc-800 p-4 sm:p-5 rounded-xl flex flex-col justify-between">
          <div>
            <span className="text-[11px] text-zinc-400 uppercase tracking-wider block font-semibold">
              Core Loaded Fuel
            </span>
            <div className="text-3xl sm:text-4xl font-extrabold tabular-nums text-emerald-400 mt-3 flex items-center gap-3">
              {isTuneMode && (
                <button
                  type="button"
                  onClick={() => onAdjustSetupValue("fuel", -2)}
                  className="w-11 h-11 flex items-center justify-center bg-zinc-950 hover:bg-zinc-800 border border-zinc-700 rounded-lg text-base font-bold cursor-pointer active:scale-95 text-zinc-100 select-none text-center transition-colors"
                  aria-label="Decrease Fuel 2 litres"
                  title="Decrease Fuel 2L"
                >
                  -
                </button>
              )}
              <span>{fuel} L</span>
              {isTuneMode && (
                <button
                  type="button"
                  onClick={() => onAdjustSetupValue("fuel", 2)}
                  className="w-11 h-11 flex items-center justify-center bg-zinc-950 hover:bg-zinc-800 border border-zinc-700 rounded-lg text-base font-bold cursor-pointer active:scale-95 text-zinc-100 select-none text-center transition-colors"
                  aria-label="Increase Fuel 2 litres"
                  title="Increase Fuel 2L"
                >
                  +
                </button>
              )}
            </div>
            <p className="text-xs text-zinc-400 mt-4 leading-relaxed">
              This setup has standard <strong className="text-zinc-100 font-semibold">{fuel} Litres</strong> saved in the config file. (ACC defaults simple setups to 20L).
            </p>
          </div>
          <div className="mt-4 pt-4 border-t border-zinc-800 text-xs text-zinc-400 tabular-nums flex items-center gap-2 flex-wrap">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" aria-hidden="true"></span>
            Maximum Tank: ~120L (GT3 average)
          </div>
        </div>

        {/* Race Fuel Tool calculator console (8 cols) */}
        <div className="md:col-span-8 bg-zinc-900 border border-zinc-800 p-4 sm:p-5 rounded-xl space-y-4">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
            <h4 className="text-xs font-bold tracking-wider text-red-400 uppercase flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-red-400 shrink-0" aria-hidden="true" />
              Interactive Race Fuel Tool
            </h4>
            <span className="text-[11px] text-zinc-400 font-semibold uppercase tracking-wider">Dynamic Calculator</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Left sliders */}
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <label htmlFor="fuel-race-duration" className="text-zinc-300 font-semibold">Race Duration</label>
                  <span className="text-zinc-100 font-bold tabular-nums">{fuelRaceTime} Mins</span>
                </div>
                <input
                  id="fuel-race-duration"
                  type="range"
                  min={5}
                  max={180}
                  step={5}
                  value={fuelRaceTime}
                  onChange={(e) => setFuelRaceTime(parseInt(e.target.value, 10))}
                  className="w-full accent-brand h-2 bg-zinc-800 rounded-lg cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-zinc-300 font-semibold">Average Lap Time</span>
                  <span className="text-zinc-100 font-bold tabular-nums">
                    {fuelLapTimeMin === "" ? 0 : fuelLapTimeMin}m {fuelLapTimeSec === "" ? 0 : fuelLapTimeSec < 10 ? `0${fuelLapTimeSec}` : fuelLapTimeSec}s
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <label className="flex items-center gap-1.5 bg-zinc-950 px-2.5 py-1.5 min-h-[44px] md:min-h-[38px] rounded-lg border border-zinc-700 focus-within:border-brand">
                    <span className="text-[11px] text-zinc-400 font-semibold">MIN:</span>
                    <input
                      type="number"
                      aria-label="Average lap time minutes"
                      min={0}
                      max={5}
                      value={fuelLapTimeMin}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val === "") {
                          setFuelLapTimeMin("");
                        } else {
                          const parsed = parseInt(val, 10);
                          if (!isNaN(parsed)) {
                            setFuelLapTimeMin(Math.max(0, parsed));
                          }
                        }
                      }}
                      onBlur={() => {
                        if (fuelLapTimeMin === "") {
                          setFuelLapTimeMin(1);
                        }
                      }}
                      className="bg-transparent text-zinc-100 tabular-nums w-full text-base md:text-xs text-center font-bold focus:outline-none placeholder-zinc-500"
                    />
                  </label>
                  <label className="flex items-center gap-1.5 bg-zinc-950 px-2.5 py-1.5 min-h-[44px] md:min-h-[38px] rounded-lg border border-zinc-700 focus-within:border-brand">
                    <span className="text-[11px] text-zinc-400 font-semibold">SEC:</span>
                    <input
                      type="number"
                      aria-label="Average lap time seconds"
                      min={0}
                      max={59}
                      value={fuelLapTimeSec}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val === "") {
                          setFuelLapTimeSec("");
                        } else {
                          const parsed = parseInt(val, 10);
                          if (!isNaN(parsed)) {
                            setFuelLapTimeSec(Math.max(0, Math.min(59, parsed)));
                          }
                        }
                      }}
                      onBlur={() => {
                        if (fuelLapTimeSec === "") {
                          setFuelLapTimeSec(45);
                        }
                      }}
                      className="bg-transparent text-zinc-100 tabular-nums w-full text-base md:text-xs text-center font-bold focus:outline-none placeholder-zinc-500"
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Right sliders */}
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <label htmlFor="fuel-per-lap" className="text-zinc-300 font-semibold">Consumption Per Lap</label>
                  <span className="text-emerald-400 font-bold tabular-nums">{fuelPerLap.toFixed(2)} L/Lap</span>
                </div>
                <input
                  id="fuel-per-lap"
                  type="range"
                  min={activeFuelRange.min}
                  max={activeFuelRange.max}
                  step={0.05}
                  value={fuelPerLap}
                  onChange={(e) => setFuelPerLap(parseFloat(e.target.value))}
                  className="w-full accent-brand h-2 bg-zinc-800 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-zinc-400 tabular-nums mt-1">
                  <span>{activeFuelRange.min.toFixed(1)}L</span>
                  <span>{activeFuelRange.max.toFixed(1)}L</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-zinc-300 font-semibold">Safety Buffer</span>
                  <span className="text-red-400 font-bold tabular-nums">+{fuelSafetyLaps} Laps</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {[0, 1, 2, 3].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setFuelSafetyLaps(num)}
                      className={`py-2 min-h-[44px] md:min-h-[38px] rounded-lg border text-xs font-semibold tabular-nums transition-all cursor-pointer ${
                        fuelSafetyLaps === num
                          ? "bg-red-500/15 border-red-500/50 text-red-300 font-bold"
                          : "bg-zinc-950 border-zinc-800 text-zinc-300 hover:text-zinc-100 hover:border-zinc-700"
                      }`}
                    >
                      {num} {num === 1 ? "Lap" : "Laps"}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Calculations outcome box */}
          <div className="bg-zinc-950 border border-zinc-800 p-4 rounded-xl grid grid-cols-3 gap-2 text-center tabular-nums">
            <div className="border-r border-zinc-800 pr-1">
              <span className="text-[11px] text-zinc-400 uppercase block font-semibold">Est Laps</span>
              <span className="text-base sm:text-lg font-extrabold text-zinc-100 mt-0.5 block">
                {calculatedFuelLapTimeSec > 0 ? Math.ceil((fuelRaceTime * 60) / calculatedFuelLapTimeSec) : 0}
              </span>
            </div>
            <div className="border-r border-zinc-800 px-1">
              <span className="text-[11px] text-zinc-400 uppercase block font-semibold">Total Laps</span>
              <span className="text-base sm:text-lg font-extrabold text-red-400 mt-0.5 block">
                {(calculatedFuelLapTimeSec > 0 ? Math.ceil((fuelRaceTime * 60) / calculatedFuelLapTimeSec) : 0) + fuelSafetyLaps}
              </span>
            </div>
            <div className="pl-1">
              <span className="text-[11px] text-zinc-400 uppercase block font-semibold">Min Fuel Req</span>
              <span className="text-base sm:text-lg font-extrabold text-emerald-400 tracking-tight mt-0.5 block">
                {(((calculatedFuelLapTimeSec > 0 ? Math.ceil((fuelRaceTime * 60) / calculatedFuelLapTimeSec) : 0) + fuelSafetyLaps) * fuelPerLap).toFixed(1)} L
              </span>
            </div>
          </div>

          <p className="text-xs block text-zinc-400 leading-relaxed text-center">
            Pit strategy recommendation:{" "}
            {(((calculatedFuelLapTimeSec > 0 ? Math.ceil((fuelRaceTime * 60) / calculatedFuelLapTimeSec) : 0) + fuelSafetyLaps) * fuelPerLap) > pitMaxFuelCapacity
              ? `Refuel pitstop needed: Minimum load exceeds your ${pitMaxFuelCapacity}L tank limit.`
              : "Optimal run capacity: No mid-session refuelling break required by tank volume."}
          </p>
        </div>
      </div>

      {/* PIT & STINT STRATEGY PLANNER SECTION */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 sm:p-5 space-y-5 text-zinc-100">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-zinc-800 pb-3.5">
          <div>
            <h3 className="text-xs font-bold text-zinc-100 uppercase tracking-wider flex items-center gap-2">
              <Wrench className="w-4 h-4 text-red-400 shrink-0" aria-hidden="true" />
              ACC Pit &amp; Stint Strategy Planner
            </h3>
            <p className="text-xs text-zinc-400 mt-1">
              Optimize starting fuel weight loadouts, stint timing, and MFD presets for 45m - 2h endurance sessions.
            </p>
          </div>
          <div className="bg-emerald-500/15 px-3 py-1.5 text-emerald-300 border border-emerald-500/30 rounded-lg text-[11px] uppercase font-bold tracking-wider shrink-0 flex items-center gap-2 self-start sm:self-center tabular-nums">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" aria-hidden="true"></span>
            {pitStrategy.fuelWeightDifference > 0
              ? `Est. Pace Advantage: -${pitStrategy.estimatedTimeGainPerLap.toFixed(2)}s/Lap`
              : "Optimized Fuel-Weight Profile"}
          </div>
        </div>

        {/* Interactive Pit Controls Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Config Controls (Col Span 5) */}
          <div className="lg:col-span-5 space-y-4 bg-zinc-950/70 p-4 rounded-xl border border-zinc-800">
            <h4 className="text-[11px] font-bold tracking-wider text-zinc-300 uppercase">Race Pit Rules &amp; Settings</h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Fuel capacity */}
              <div>
                <label htmlFor="pit-max-tank" className="text-[11px] text-zinc-400 uppercase tracking-wider block mb-1.5 font-semibold">
                  Max Tank Capacity
                </label>
                <div className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-700 rounded-lg px-2.5 py-1 min-h-[44px] md:min-h-[38px] focus-within:border-brand">
                  <input
                    id="pit-max-tank"
                    type="number"
                    min="20"
                    max="140"
                    value={pitMaxFuelCapacity}
                    onChange={(e) => setPitMaxFuelCapacity(Math.max(20, parseInt(e.target.value, 10) || 120))}
                    className="w-full bg-transparent tabular-nums text-base md:text-xs focus:outline-none text-zinc-100 text-center font-bold"
                  />
                  <span className="text-xs text-zinc-400 font-semibold">L</span>
                </div>
              </div>

              {/* Strategy Preference */}
              <div>
                <label htmlFor="pit-strategy-style" className="text-[11px] text-zinc-400 uppercase tracking-wider block mb-1.5 font-semibold">
                  Stint Strategy Style
                </label>
                <select
                  id="pit-strategy-style"
                  value={pitStrategyPreference}
                  onChange={(e) => setPitStrategyPreference(e.target.value as any)}
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-lg text-base md:text-xs text-zinc-100 px-2.5 py-2 min-h-[44px] md:min-h-[38px] hover:border-zinc-600 focus:outline-none focus:border-brand cursor-pointer font-semibold"
                >
                  <option value="balanced">Balanced (Equal stints)</option>
                  <option value="undercut">Undercut (Early pitstop)</option>
                  <option value="overcut">Overcut (Late pitstop)</option>
                </select>
              </div>
            </div>

            {/* Mandatory Rules Toggles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                aria-pressed={pitMandatoryFuel}
                onClick={() => setPitMandatoryFuel(!pitMandatoryFuel)}
                className={`py-2 px-3 min-h-[44px] rounded-lg text-[11px] font-bold uppercase transition-all border cursor-pointer text-center ${
                  pitMandatoryFuel
                    ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                    : "bg-zinc-900 border-zinc-700 text-zinc-300 hover:text-zinc-100 hover:border-zinc-600"
                }`}
              >
                {pitMandatoryFuel ? "✓ Mandatory Fuel Stop" : "Refueling Optional"}
              </button>

              <button
                type="button"
                aria-pressed={pitMandatoryTyres}
                onClick={() => setPitMandatoryTyres(!pitMandatoryTyres)}
                className={`py-2 px-3 min-h-[44px] rounded-lg text-[11px] font-bold uppercase transition-all border cursor-pointer text-center ${
                  pitMandatoryTyres
                    ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                    : "bg-zinc-900 border-zinc-700 text-zinc-300 hover:text-zinc-100 hover:border-zinc-600"
                }`}
              >
                {pitMandatoryTyres ? "✓ Mandatory Tyre Swap" : "Tyres Optional"}
              </button>
            </div>

            {/* Plan Pitstops Selection Tabs */}
            <div>
              <span className="text-[11px] text-zinc-400 uppercase tracking-wider block mb-1.5 font-semibold">
                Target Number of Pitstops
              </span>
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { label: "0 Stops", val: 0 },
                  { label: "1 Stop", val: 1 },
                  { label: "2 Stops", val: 2 },
                  { label: "3 Stops", val: 3 },
                ].map((tab) => {
                  const isSelected = pitNumberOfStops === tab.val;
                  return (
                    <button
                      key={tab.val}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setPitNumberOfStops(tab.val)}
                      className={`py-2 min-h-[44px] md:min-h-[38px] rounded-lg text-[11px] font-bold transition-all cursor-pointer tabular-nums ${
                        isSelected
                          ? "bg-brand text-white shadow-md"
                          : "bg-zinc-900 text-zinc-300 hover:text-zinc-100 border border-zinc-700 hover:border-zinc-600"
                      }`}
                    >
                      {tab.val} Stop{tab.val !== 1 ? "s" : ""}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Visual Timeline and MFD Presets (Col Span 7) */}
          <div className="lg:col-span-7 space-y-4">
            {pitStrategy.alertMsg && (
              <div role="alert" className="bg-red-500/15 px-3.5 py-2.5 rounded-xl border border-red-500/30 text-red-200 text-xs font-semibold flex items-center gap-2.5">
                <AlertTriangle className="w-4 h-4 shrink-0 text-red-400" aria-hidden="true" />
                <span>{pitStrategy.alertMsg}</span>
              </div>
            )}

            {/* Visual Timeline */}
            <div className="bg-zinc-950/70 border border-zinc-800 rounded-xl p-4 space-y-3">
              <span className="text-[11px] text-zinc-400 uppercase tracking-wider block font-semibold">Planned Session Timeline</span>

              <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2">
                {pitStrategy.stints.map((stint, sIdx) => {
                  const pct = (stint.durationMins / fuelRaceTime) * 100;
                  return (
                    <div key={stint.index} className="flex-1 flex flex-col md:flex-row items-stretch md:items-center gap-2 w-full">
                      {/* One Stint Box */}
                      <div
                        className={`flex-1 p-3.5 rounded-xl border text-left transition-all ${
                          stint.isOverfilled
                            ? "bg-red-500/10 border-red-500/30 text-red-200"
                            : "bg-emerald-500/10 border-emerald-500/30 text-emerald-100"
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] font-bold tracking-wider uppercase tabular-nums">
                          <span>Stint {stint.index}</span>
                          <span className={stint.isOverfilled ? "text-red-300" : "text-emerald-300"}>
                            {pct.toFixed(0)}% of race
                          </span>
                        </div>
                        <div className="text-sm font-extrabold text-zinc-100 mt-1 tabular-nums">
                          {stint.durationMins.toFixed(0)} mins
                        </div>
                        <div className="text-[11px] text-zinc-300 mt-1.5 space-y-0.5 tabular-nums">
                          <div>
                            Laps: <strong className="text-zinc-100 font-bold">{stint.laps} Laps</strong>
                          </div>
                          <div>
                            Fuel Onboard:{" "}
                            <strong className={stint.isOverfilled ? "text-red-300 font-bold" : "text-emerald-300 font-bold"}>
                              {stint.fuelNeeded.toFixed(1)} L
                            </strong>
                          </div>
                        </div>
                      </div>

                      {/* Pitstop Marker (except after last stint) */}
                      {sIdx < pitStrategy.stints.length - 1 && (
                        <div className="flex flex-row md:flex-col items-center justify-center gap-1.5 px-3 py-2 bg-red-500/10 border border-red-500/30 text-red-300 text-[11px] rounded-lg font-bold uppercase text-center tracking-wider max-w-xs mx-auto md:mx-0 shrink-0 select-none">
                          <span>Pitstop</span>
                          <span className="hidden md:inline" aria-hidden="true">➔</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* MFD / Pitstop Setup Dashboard */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Starting Settings Panel */}
              <div className="bg-zinc-950/70 p-4 rounded-xl border border-zinc-800 space-y-2.5">
                <div className="text-[11px] font-bold text-zinc-300 uppercase tracking-wider pb-2 border-b border-zinc-800 flex items-center justify-between gap-2">
                  <span>Garage Fuel Setup</span>
                  <span className="font-semibold text-emerald-400 text-[10px]">BEFORE GREEN</span>
                </div>
                <div className="text-xs text-zinc-400 space-y-2 tabular-nums">
                  <div className="flex justify-between gap-2">
                    <span>Starting Fuel:</span>
                    <strong className="text-emerald-400 font-bold">
                      {pitStrategy.stints.length > 0 ? pitStrategy.stints[0].fuelNeeded.toFixed(1) : pitStrategy.totalFuelNeeded.toFixed(1)} Litres
                    </strong>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span>Tyre Set Selector:</span>
                    <strong className="text-zinc-100 font-semibold">Tyre Set #1 (Fresh Slicks)</strong>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span>Starting Weight Saved:</span>
                    <strong className="text-red-400 font-bold">
                      {pitStrategy.fuelWeightDifference > 0 ? `-${pitStrategy.fuelWeightDifference.toFixed(1)} kg` : "N/A (Standard Tank)"}
                    </strong>
                  </div>
                </div>
              </div>

              {/* Multi-Functional Display Preset Profile */}
              <div className="bg-zinc-950/70 p-4 rounded-xl border border-zinc-800 space-y-2.5">
                <div className="text-[11px] font-bold text-zinc-300 uppercase tracking-wider pb-2 border-b border-zinc-800 flex items-center justify-between gap-2">
                  <span>MFD Pitstop Presets</span>
                  <span className="font-semibold text-red-400 text-[10px]">IN-CAR PRESET</span>
                </div>
                <div className="text-xs text-zinc-400 space-y-2 tabular-nums">
                  <div className="flex justify-between gap-2">
                    <span>Refueling Strategy:</span>
                    {pitMandatoryFuel && pitNumberOfStops > 0 ? (
                      <strong className="text-emerald-400 font-bold">
                        Refuel +{(pitStrategy.stints[1]?.fuelNeeded || 0).toFixed(1)} L
                      </strong>
                    ) : (
                      <strong className="text-zinc-300 font-medium">No Refuel (Sprint)</strong>
                    )}
                  </div>
                  <div className="flex justify-between gap-2">
                    <span>Tyres Strategy:</span>
                    {pitMandatoryTyres ? (
                      <strong className="text-red-400 font-bold">Change Set #2</strong>
                    ) : (
                      <strong className="text-zinc-300 font-medium">No Tyre Swap</strong>
                    )}
                  </div>
                  <div className="flex justify-between gap-2">
                    <span>Brake Pads Choice:</span>
                    <strong className="text-zinc-100 font-semibold">Pad #1 (Standard GT3)</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Pro Efficiency Advice Alert */}
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4">
              <div className="flex items-start gap-2.5">
                <Gauge className="text-emerald-400 w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-xs leading-relaxed space-y-1 text-zinc-300">
                  <h5 className="font-bold text-emerald-300 uppercase tracking-wider text-[11px]">
                    Endurance Fuel-Weight Pace Dividend
                  </h5>
                  <p>
                    {pitStrategy.fuelWeightDifference > 0 ? (
                      <>
                        By splitting your race fuel into multiple stints, you avoid carrying a completely full tank of fuel. This saves{" "}
                        <strong className="text-zinc-100 font-bold tabular-nums">{pitStrategy.fuelWeightDifference.toFixed(1)} kg</strong> of load, increasing corner roll speeds, lowering brake wear, and shaving up to{" "}
                        <strong className="text-emerald-300 font-bold tabular-nums">-{pitStrategy.estimatedTimeGainPerLap.toFixed(2)}s per lap</strong> off your base lap time.
                      </>
                    ) : (
                      <>
                        For short sessions or sprints without pitstops, load required race fuel with your preferred safety cushion. For races 45m - 2h, selecting a 1-Stop strategy unlocks pace gains.
                      </>
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
