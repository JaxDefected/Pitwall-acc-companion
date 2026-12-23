import React from "react";
import { Trash2, Star, Gauge, MapPin } from "lucide-react";
import { SetupItem } from "../../firebase";
import { ACC_CARS, ACC_TRACKS } from "../../utils/accParser";
import { useAuth } from "../../hooks/useAuth";

interface SetupCardProps {
  setup: SetupItem;
  isActive: boolean;
  onSelect: (setup: SetupItem) => void;
  onDelete?: (id: string, e: React.MouseEvent) => void;
  avgRating?: number;
  reviewCount?: number;
}

export default function SetupCard({
  setup,
  isActive,
  onSelect,
  onDelete,
  avgRating,
  reviewCount,
}: SetupCardProps) {
  const { user } = useAuth();
  const isOwner = user && setup.uploadedBy === user.uid;

  const carName = ACC_CARS[setup.car] || setup.car;
  const trackName = ACC_TRACKS[setup.track] || setup.track;

  return (
    <article
      className={`p-3.5 rounded-xl border transition-all relative group text-left font-sans ${
        isActive
          ? "bg-zinc-800/90 border-red-500 shadow-lg shadow-red-500/10 ring-1 ring-red-500/50"
          : "bg-zinc-900/90 hover:bg-zinc-800/70 border-zinc-800 hover:border-zinc-700"
      }`}
    >
      {/* Top row: Car name & Owner delete button */}
      <div className="flex items-start justify-between gap-2 mb-1">
        <button
          type="button"
          onClick={() => onSelect(setup)}
          className="flex-1 min-w-0 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded"
        >
          <span className="text-[11px] font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5 truncate">
            <Gauge className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{carName}</span>
          </span>
          <h3 className="text-sm font-bold text-zinc-100 tracking-tight line-clamp-1 mt-1">
            {setup.name}
          </h3>
        </button>

        {isOwner && onDelete && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(setup.id, e);
            }}
            className="opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100 min-h-[44px] min-w-[44px] sm:min-h-[32px] sm:min-w-[32px] flex items-center justify-center text-zinc-400 hover:text-red-400 hover:bg-red-500/15 rounded-lg transition-all cursor-pointer shrink-0"
            title="Delete setup"
            aria-label={`Delete setup ${setup.name}`}
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={() => onSelect(setup)}
        className="w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded"
      >
        {/* Circuit & Ratings */}
        <div className="flex items-center justify-between text-xs text-zinc-300 mb-2">
          <span className="flex items-center gap-1.5 truncate">
            <MapPin className="w-3.5 h-3.5 text-zinc-400 shrink-0" aria-hidden="true" />
            <span className="truncate">{trackName}</span>
          </span>

          {avgRating !== undefined && avgRating > 0 && (
            <div className="flex items-center gap-1 shrink-0 bg-amber-500/15 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30 text-[11px] font-semibold tabular-nums">
              <Star className="w-3 h-3 fill-current" aria-hidden="true" />
              <span>{avgRating.toFixed(1)}</span>
              {reviewCount !== undefined && reviewCount > 0 && (
                <span className="text-zinc-300">({reviewCount})</span>
              )}
            </div>
          )}
        </div>

        {/* Notes preview */}
        {setup.notes && (
          <p className="text-xs text-zinc-300 line-clamp-2 leading-relaxed bg-zinc-950/60 p-2.5 rounded-lg border border-zinc-800/70 mb-2">
            {setup.notes}
          </p>
        )}

        {/* Footer: Author & Date */}
        <div className="flex items-center justify-between text-[11px] text-zinc-400 tabular-nums">
          <span>By @{setup.uploadedByName || "engineer"}</span>
          <span>{setup.createdAt ? new Date(setup.createdAt).toLocaleDateString() : ""}</span>
        </div>
      </button>
    </article>
  );
}
