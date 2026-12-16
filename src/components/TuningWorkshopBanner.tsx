import { useState, useEffect } from "react";
import { Wrench } from "lucide-react";
import { ACC_TRACKS } from "../utils/accParser";

export interface TuningWorkshopBannerProps {
  currentTrack?: string;
  variant?: "top" | "bottom";
  onSave: (note: string, targetTrack: string, isTeamWorkspace: boolean) => Promise<void>;
  onCancel?: () => void;
}

export default function TuningWorkshopBanner({
  currentTrack = "monza",
  variant = "top",
  onSave,
  onCancel,
}: TuningWorkshopBannerProps) {
  const [versionNote, setVersionNote] = useState<string>("");
  const [targetTrack, setTargetTrack] = useState<string>(currentTrack);
  const [isTeamWorkspace, setIsTeamWorkspace] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  useEffect(() => {
    if (currentTrack) {
      setTargetTrack(currentTrack);
    }
  }, [currentTrack]);

  const handleSave = async () => {
    if (isSaving) return;
    setIsSaving(true);
    try {
      const finalNote = versionNote.trim() || "Tweaked custom parameters.";
      await onSave(finalNote, targetTrack || currentTrack, isTeamWorkspace);
    } finally {
      setIsSaving(false);
    }
  };

  if (variant === "bottom") {
    return (
      <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 sm:p-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mt-6 font-sans text-zinc-100">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-amber-500 flex items-center justify-center text-zinc-950 shrink-0 mt-0.5">
            <Wrench className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-extrabold text-amber-300 tracking-wider uppercase">Active Tuning Sandbox Modded</p>
            <p className="text-xs text-zinc-300 leading-normal mt-1 max-w-xl">
              Parameters edited in Tyre pressures, Alignment, Electronics, Mechanical, or Dampers. Save variant to preserve changes.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto lg:justify-end">
          <div className="w-full sm:w-64">
            <input
              type="text"
              aria-label="Version note"
              placeholder="Version note (e.g. Sunset cooling adjustment)"
              value={versionNote}
              onChange={(e) => setVersionNote(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-700 text-zinc-100 px-3 py-2.5 rounded-lg text-base md:text-xs placeholder-zinc-500 outline-none focus:border-amber-500 min-h-[44px]"
            />
          </div>

          <select
            aria-label="Target track for custom setup"
            value={targetTrack}
            onChange={(e) => setTargetTrack(e.target.value)}
            className="bg-zinc-950 border border-zinc-700 text-zinc-100 text-base md:text-xs px-3 py-2 rounded-lg cursor-pointer font-sans focus:outline-none focus:border-amber-500 min-h-[44px] shrink-0 w-full sm:w-auto"
          >
            {Object.entries(ACC_TRACKS).map(([key, name]) => (
              <option key={key} value={key}>
                {key === currentTrack ? `${name} (Current Track)` : name}
              </option>
            ))}
          </select>

          <label className="flex items-center justify-center sm:justify-start gap-2.5 text-xs text-zinc-200 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 px-3.5 py-2 rounded-lg cursor-pointer select-none font-semibold transition-all active:scale-[0.98] min-h-[44px] shrink-0 w-full sm:w-auto">
            <input
              type="checkbox"
              checked={isTeamWorkspace}
              onChange={(e) => setIsTeamWorkspace(e.target.checked)}
              className="accent-amber-500 w-4 h-4 rounded border-zinc-600 focus:ring-amber-500 cursor-pointer"
            />
            <span>Share to Team Workspace</span>
          </label>

          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-zinc-950 font-bold px-5 py-2.5 rounded-lg text-xs uppercase tracking-wider shadow-md transition-all active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer shrink-0 min-h-[44px] w-full sm:w-auto"
          >
            <span>{isSaving ? "Saving..." : "Save Custom Variant"}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-amber-500/10 border-b border-amber-500/30 p-4 shrink-0 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs font-sans text-zinc-100">
      <div className="flex items-center gap-2.5">
        <div className="bg-amber-500 text-zinc-950 p-2 rounded-md shrink-0">
          <Wrench className="w-4 h-4" aria-hidden="true" />
        </div>
        <div>
          <h4 className="font-bold text-amber-300 uppercase tracking-wider text-xs">Active Tuning Workshop Mode</h4>
          <p className="text-[11px] text-zinc-300 mt-0.5 leading-snug">
            Modify values using +/- controls inside the Tyre pressures, Electronics, and Mechanical sections.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
        <div className="flex flex-col gap-1 flex-1 min-w-[200px]">
          <input
            type="text"
            aria-label="Version note"
            placeholder="Version note (e.g. Sunset cooling adjustment)"
            value={versionNote}
            onChange={(e) => setVersionNote(e.target.value)}
            className="w-full bg-zinc-950 border border-zinc-700 text-zinc-100 px-3 py-1.5 rounded-lg text-base md:text-xs min-h-[44px] md:min-h-[38px] placeholder-zinc-500 outline-none focus:border-amber-500"
          />
        </div>

        <div className="flex flex-col gap-1 shrink-0 min-w-[160px]">
          <select
            aria-label="Target track for custom setup"
            value={targetTrack}
            onChange={(e) => setTargetTrack(e.target.value)}
            className="w-full bg-zinc-950 border border-zinc-700 text-zinc-100 px-3 py-1.5 rounded-lg text-base md:text-xs min-h-[44px] md:min-h-[38px] outline-none focus:border-amber-500 cursor-pointer font-sans"
          >
            {Object.entries(ACC_TRACKS).map(([key, name]) => (
              <option key={key} value={key}>
                {key === currentTrack ? `${name} (Current Track)` : name}
              </option>
            ))}
          </select>
        </div>

        <label className="flex items-center gap-2 text-xs text-zinc-200 cursor-pointer select-none font-semibold min-h-[44px] md:min-h-[38px]">
          <input
            type="checkbox"
            checked={isTeamWorkspace}
            onChange={(e) => setIsTeamWorkspace(e.target.checked)}
            className="accent-amber-500 w-4 h-4 rounded border-zinc-600 focus:ring-amber-500"
          />
          Share to Team Workspace
        </label>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-zinc-950 font-bold px-3.5 py-2 min-h-[44px] md:min-h-[38px] rounded-lg cursor-pointer transition-colors text-xs uppercase tracking-wider shadow-md active:scale-95 text-center"
          >
            {isSaving ? "Saving..." : "Save Variant"}
          </button>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-200 font-semibold px-3.5 py-2 min-h-[44px] md:min-h-[38px] rounded-lg cursor-pointer transition-colors text-xs active:scale-95 text-center"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
