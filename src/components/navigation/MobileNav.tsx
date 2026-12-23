import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Trophy, BarChart2, Gauge, Menu } from "lucide-react";

interface MobileNavProps {
  onOpenMore: () => void;
}

export default function MobileNav({ onOpenMore }: MobileNavProps) {
  const location = useLocation();

  const isHome = location.pathname === "/";
  const isSeries = location.pathname.startsWith("/series");
  const isStats = location.pathname.startsWith("/stats") || location.pathname.startsWith("/drivers");
  const isSetups = location.pathname.startsWith("/setups");

  const tabItemClass = (isActive: boolean) =>
    `flex-1 py-1.5 flex flex-col items-center justify-center gap-1 transition-all min-h-[56px] select-none font-sans ${
      isActive
        ? "text-red-400 font-bold"
        : "text-zinc-400 hover:text-zinc-100 font-medium"
    }`;

  return (
    <nav
      id="mobile-bottom-nav"
      aria-label="Mobile Navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-zinc-950/95 border-t border-zinc-800 backdrop-blur-lg pb-[env(safe-area-inset-bottom,0px)] flex items-center justify-around px-1 shadow-2xl"
    >
      {/* 1. Home */}
      <Link to="/" aria-current={isHome ? "page" : undefined} className={tabItemClass(isHome)}>
        <Home className={`w-5 h-5 ${isHome ? "text-red-400" : "text-zinc-400"}`} aria-hidden="true" />
        <span className="text-[11px] tracking-tight">Home</span>
      </Link>

      {/* 2. Series */}
      <Link to="/series" aria-current={isSeries ? "page" : undefined} className={tabItemClass(isSeries)}>
        <Trophy className={`w-5 h-5 ${isSeries ? "text-red-400" : "text-zinc-400"}`} aria-hidden="true" />
        <span className="text-[11px] tracking-tight">Series</span>
      </Link>

      {/* 3. Stats */}
      <Link to="/stats" aria-current={isStats ? "page" : undefined} className={tabItemClass(isStats)}>
        <BarChart2 className={`w-5 h-5 ${isStats ? "text-red-400" : "text-zinc-400"}`} aria-hidden="true" />
        <span className="text-[11px] tracking-tight">Stats</span>
      </Link>

      {/* 4. Setups */}
      <Link to="/setups/jaxtune" aria-current={isSetups ? "page" : undefined} className={tabItemClass(isSetups)}>
        <Gauge className={`w-5 h-5 ${isSetups ? "text-red-400" : "text-zinc-400"}`} aria-hidden="true" />
        <span className="text-[11px] tracking-tight">Setups</span>
      </Link>

      {/* 5. More */}
      <button
        type="button"
        onClick={onOpenMore}
        className={tabItemClass(false)}
        aria-label="Open More options menu"
      >
        <Menu className="w-5 h-5 text-zinc-400" aria-hidden="true" />
        <span className="text-[11px] tracking-tight">More</span>
      </button>
    </nav>
  );
}
