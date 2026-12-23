import React from "react";
import { Thermometer, Clock, Sun, Moon, Minus, Plus } from "lucide-react";
import { calculateTransitionCoolingModel } from "../../utils/thermalEngine";

interface ThermalCompensationProps {
  transitionTimeStart: string;
  setTransitionTimeStart: (val: string) => void;
  durationHours: number;
  setDurationHours: (val: number) => void;
  durationMinutes: number;
  setDurationMinutes: (val: number) => void;
  transitionAmbientTemp: number;
  setTransitionAmbientTemp: (updater: (prev: number) => number) => void;
  transitionTrackTemp: number;
  setTransitionTrackTemp: (updater: (prev: number) => number) => void;
  showCompensated: boolean;
  setShowCompensated: (val: boolean) => void;
}

export default function ThermalCompensation({
  transitionTimeStart,
  setTransitionTimeStart,
  durationHours,
  setDurationHours,
  durationMinutes,
  setDurationMinutes,
  transitionAmbientTemp,
  setTransitionAmbientTemp,
  transitionTrackTemp,
  setTransitionTrackTemp,
  showCompensated,
  setShowCompensated,
}: ThermalCompensationProps) {
  const durationTotalMinutes = durationHours * 60 + durationMinutes;

  // Run thermal model
  const coolingModel = calculateTransitionCoolingModel({
    startTime: transitionTimeStart,
    durationMinutes: durationTotalMinutes,
    startTrackTemp: transitionTrackTemp,
    startAmbientTemp: transitionAmbientTemp,
  });

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 sm:p-5 shadow-lg space-y-4 font-sans text-left">
      <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-red-500/10 text-red-500 rounded-lg">
            <Thermometer className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
              Tyre Pressure & Ambient Thermal Compensation
            </h4>
            <p className="text-[10px] text-zinc-400">
              ACC Physics: Compensates initial cold pressures against weather & sunset transitions
            </p>
          </div>
        </div>

        {/* Toggle Compensated Button */}
        <button
          type="button"
          onClick={() => setShowCompensated(!showCompensated)}
          className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
            showCompensated
              ? "bg-red-600 text-white shadow-md shadow-red-600/20"
              : "bg-zinc-800 text-zinc-400 hover:text-white"
          }`}
        >
          {showCompensated ? "✓ Pressures Compensated" : "Compensate Pressures"}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Time of Day */}
        <div>
          <label htmlFor="thermal-session-start" className="text-[11px] text-zinc-300 uppercase tracking-wider block mb-1.5 font-semibold">
            Session Start Time
          </label>
          <select
            id="thermal-session-start"
            value={transitionTimeStart}
            onChange={(e) => {
              setTransitionTimeStart(e.target.value);
              setShowCompensated(true);
            }}
            className="w-full bg-zinc-950 border border-zinc-700 rounded-lg text-base md:text-xs text-white p-2.5 min-h-[44px] md:min-h-[38px] focus:outline-none focus:border-brand cursor-pointer font-semibold"
          >
            {Array.from({ length: 24 }, (_, i) => {
              const hourStr = i < 10 ? `0${i}:00` : `${i}:00`;
              const isSunset = i === 17 || i === 18 || i === 19;
              return (
                <option key={hourStr} value={hourStr}>
                  {hourStr} {isSunset ? "🌅 (Sunset Transition)" : ""}
                </option>
              );
            })}
          </select>
        </div>

        {/* Duration */}
        <div>
          <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block mb-1.5 font-bold">
            Stint Duration
          </label>
          <div className="grid grid-cols-2 gap-2">
            <label className="flex items-center gap-1.5 bg-zinc-950 px-2.5 py-1.5 min-h-[44px] md:min-h-[38px] rounded-lg border border-zinc-700 focus-within:border-brand">
              <span className="text-[11px] text-zinc-400 font-semibold">HRS:</span>
              <input
                type="number"
                aria-label="Stint duration hours"
                min={0}
                max={24}
                value={durationHours}
                onChange={(e) => {
                  setDurationHours(Math.max(0, parseInt(e.target.value) || 0));
                  setShowCompensated(true);
                }}
                className="bg-transparent text-white tabular-nums w-full text-base md:text-xs text-center font-bold focus:outline-none"
              />
            </label>
            <label className="flex items-center gap-1.5 bg-zinc-950 px-2.5 py-1.5 min-h-[44px] md:min-h-[38px] rounded-lg border border-zinc-700 focus-within:border-brand">
              <span className="text-[11px] text-zinc-400 font-semibold">MINS:</span>
              <input
                type="number"
                aria-label="Stint duration minutes"
                min={0}
                max={59}
                value={durationMinutes}
                onChange={(e) => {
                  setDurationMinutes(Math.max(0, Math.min(59, parseInt(e.target.value) || 0)));
                  setShowCompensated(true);
                }}
                className="bg-transparent text-white tabular-nums w-full text-base md:text-xs text-center font-bold focus:outline-none"
              />
            </label>
          </div>
        </div>
      </div>

      {/* Temperature Steppers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-zinc-800">
        <div>
          <span className="text-[11px] text-zinc-300 uppercase tracking-wider block mb-1.5 font-semibold">
            Ambient Air Temperature
          </span>
          <div className="flex items-center justify-between bg-zinc-950 border border-zinc-700 rounded-lg overflow-hidden min-h-[44px] md:min-h-[38px]">
            <button
              type="button"
              aria-label="Decrease ambient air temperature"
              onClick={() => {
                setTransitionAmbientTemp((prev) => Math.max(10, prev - 1));
                setShowCompensated(true);
              }}
              className="min-w-[44px] min-h-[44px] md:min-h-[38px] px-3 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors border-r border-zinc-700 flex items-center justify-center cursor-pointer"
            >
              <Minus className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="tabular-nums text-xs font-bold text-white px-2">
              {transitionAmbientTemp}°C
            </span>
            <button
              type="button"
              aria-label="Increase ambient air temperature"
              onClick={() => {
                setTransitionAmbientTemp((prev) => Math.min(45, prev + 1));
                setShowCompensated(true);
              }}
              className="min-w-[44px] min-h-[44px] md:min-h-[38px] px-3 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors border-l border-zinc-700 flex items-center justify-center cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div>
          <span className="text-[11px] text-zinc-300 uppercase tracking-wider block mb-1.5 font-semibold">
            Track Surface Temperature
          </span>
          <div className="flex items-center justify-between bg-zinc-950 border border-zinc-700 rounded-lg overflow-hidden min-h-[44px] md:min-h-[38px]">
            <button
              type="button"
              aria-label="Decrease track surface temperature"
              onClick={() => {
                setTransitionTrackTemp((prev) => Math.max(10, prev - 1));
                setShowCompensated(true);
              }}
              className="min-w-[44px] min-h-[44px] md:min-h-[38px] px-3 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors border-r border-zinc-700 flex items-center justify-center cursor-pointer"
            >
              <Minus className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="tabular-nums text-xs font-bold text-white px-2">
              {transitionTrackTemp}°C
            </span>
            <button
              type="button"
              aria-label="Increase track surface temperature"
              onClick={() => {
                setTransitionTrackTemp((prev) => Math.min(60, prev + 1));
                setShowCompensated(true);
              }}
              className="min-w-[44px] min-h-[44px] md:min-h-[38px] px-3 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors border-l border-zinc-700 flex items-center justify-center cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Model Output Summary */}
      {coolingModel && (
        <div className="bg-zinc-950/70 border border-zinc-800 rounded-lg p-3 text-xs flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-zinc-400 text-[11px] uppercase font-semibold">Calculated Delta:</span>
            <span
              className={`font-bold tabular-nums ${
                coolingModel.compensationPSI >= 0 ? "text-emerald-400" : "text-amber-300"
              }`}
            >
              {coolingModel.compensationPSI >= 0 ? `+${coolingModel.compensationPSI.toFixed(1)}` : coolingModel.compensationPSI.toFixed(1)} PSI
            </span>
          </div>
          <div className="text-[11px] text-zinc-400">
            {coolingModel.thermalEffectDescription || "Optimal running pressures target ~26.8 PSI Hot"}
          </div>
        </div>
      )}
    </div>
  );
}
