import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Sparkles, Users } from "lucide-react";

export default function SetupHeader() {
  const location = useLocation();
  const isJaxtune = location.pathname.startsWith("/setups/jaxtune");
  const isCommunity = location.pathname.startsWith("/setups/community");

  return (
    <div className="w-full mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800 pb-4 font-sans">
      <div>
        <h1 className="text-lg sm:text-xl font-extrabold text-zinc-100 tracking-tight">
          ACC Setup Lab &amp; Telemetry
        </h1>
        <p className="text-xs text-zinc-400 mt-0.5">
          {isJaxtune
            ? "Verified, curated baseline setups crafted by Jaxtune for competitive ACC league pace."
            : "Community tuning workspace, team cloud variants, GitHub repositories, and custom setups."}
        </p>
      </div>

      {/* Segmented Control */}
      <nav aria-label="Setup library views" className="flex bg-zinc-900 border border-zinc-800 p-1 rounded-xl gap-1 shrink-0 self-start sm:self-auto">
        <Link
          to="/setups/jaxtune"
          aria-current={isJaxtune ? "page" : undefined}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all min-h-[44px] ${
            isJaxtune
              ? "bg-zinc-800 text-red-400 shadow-sm border border-zinc-700"
              : "text-zinc-400 hover:text-zinc-100"
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-red-400" aria-hidden="true" />
          <span>Jaxtune</span>
        </Link>

        <Link
          to="/setups/community"
          aria-current={isCommunity ? "page" : undefined}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all min-h-[44px] ${
            isCommunity
              ? "bg-zinc-800 text-red-400 shadow-sm border border-zinc-700"
              : "text-zinc-400 hover:text-zinc-100"
          }`}
        >
          <Users className="w-3.5 h-3.5 text-red-400" aria-hidden="true" />
          <span>Community</span>
        </Link>
      </nav>
    </div>
  );
}
