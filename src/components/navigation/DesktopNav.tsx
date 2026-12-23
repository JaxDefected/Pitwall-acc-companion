import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Gauge, Clock, Wrench, ChevronDown, MessageSquare, Shield, User, LogIn, ExternalLink } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

export default function DesktopNav() {
  const location = useLocation();
  const { user, profile, loading: authLoading, login } = useAuth();
  const [isSetupsDropdownOpen, setIsSetupsDropdownOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  const navLinkClass = (path: string) =>
    `px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 min-h-[38px] ${
      isActive(path)
        ? "text-red-400 bg-red-500/15 border border-red-500/30"
        : "text-zinc-300 hover:text-white hover:bg-zinc-900"
    }`;

  const isAdmin = user?.email?.toLowerCase() === import.meta.env.VITE_ADMIN_EMAIL?.toLowerCase();

  return (
    <header className="hidden lg:flex bg-zinc-950/95 border-b border-zinc-800 sticky top-0 z-40 backdrop-blur-md px-6 py-2.5 items-center justify-between font-sans">
      {/* Brand & Left Navigation */}
      <div className="flex items-center gap-6">
        <Link to="/" className="flex items-center gap-2.5 group rounded-lg px-1 py-1">
          <div className="bg-brand text-white px-2.5 py-1 rounded text-[11px] font-extrabold tracking-widest shadow-md shadow-red-600/20 group-hover:bg-brand-hover transition-colors">
            PITWALL
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-white flex items-center gap-1.5 leading-none">
              <Gauge className="text-red-400 w-4 h-4" aria-hidden="true" />
              PitWall
              <span className="text-[11px] text-zinc-400 font-medium border-l border-zinc-800 pl-2">
                LNR ACC Companion
              </span>
            </span>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="flex items-center gap-1">
          <Link to="/" aria-current={isActive("/") ? "page" : undefined} className={navLinkClass("/")}>
            Home
          </Link>
          <Link to="/series" aria-current={isActive("/series") ? "page" : undefined} className={navLinkClass("/series")}>
            Series
          </Link>
          <Link to="/stats" aria-current={isActive("/stats") ? "page" : undefined} className={navLinkClass("/stats")}>
            Stats
          </Link>

          {/* Setups Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setIsSetupsDropdownOpen(true)}
            onMouseLeave={() => setIsSetupsDropdownOpen(false)}
          >
            <div className="flex items-center">
              <Link
                to="/setups/jaxtune"
                aria-current={location.pathname.startsWith("/setups") ? "page" : undefined}
                onClick={() => setIsSetupsDropdownOpen(false)}
                className={`px-3 py-2 rounded-l-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1 min-h-[38px] ${
                  location.pathname.startsWith("/setups")
                    ? "text-red-400 bg-red-500/15 border border-r-0 border-red-500/30"
                    : "text-zinc-300 hover:text-white hover:bg-zinc-900"
                }`}
              >
                Setups
              </Link>
              <button
                type="button"
                aria-label="Toggle Setups Menu"
                aria-expanded={isSetupsDropdownOpen}
                onClick={() => setIsSetupsDropdownOpen((prev) => !prev)}
                className={`px-2 py-2 rounded-r-lg text-xs font-semibold transition-all cursor-pointer flex items-center min-h-[38px] ${
                  location.pathname.startsWith("/setups")
                    ? "text-red-400 bg-red-500/15 border border-l-0 border-red-500/30"
                    : "text-zinc-300 hover:text-white hover:bg-zinc-900"
                }`}
              >
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isSetupsDropdownOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
            </div>

            {isSetupsDropdownOpen && (
              <div className="absolute top-full left-0 pt-1.5 w-60 z-50">
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl py-1.5 animate-fade-in font-sans">
                  <Link
                    to="/setups/jaxtune"
                    onClick={() => setIsSetupsDropdownOpen(false)}
                    className="block px-4 py-2.5 hover:bg-zinc-800 text-left transition-colors"
                  >
                    <div className="text-xs font-bold text-white uppercase tracking-wider">
                      Jaxtune Setups
                    </div>
                    <div className="text-[11px] text-zinc-400 mt-0.5">Curated baseline ACC setups</div>
                  </Link>
                  <div className="border-t border-zinc-800 my-1"></div>
                  <Link
                    to="/setups/community"
                    onClick={() => setIsSetupsDropdownOpen(false)}
                    className="block px-4 py-2.5 hover:bg-zinc-800 text-left transition-colors"
                  >
                    <div className="text-xs font-bold text-white uppercase tracking-wider">
                      Community Tunes
                    </div>
                    <div className="text-[11px] text-zinc-400 mt-0.5">My Tunes, Team Workspace &amp; Sync</div>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link to="/lap-times" aria-current={isActive("/lap-times") ? "page" : undefined} className={navLinkClass("/lap-times")}>
            <Clock className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
            Lap Times
          </Link>
          <Link to="/engineer" aria-current={isActive("/engineer") ? "page" : undefined} className={navLinkClass("/engineer")}>
            <Wrench className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
            Engineer
          </Link>

          {isAdmin && (
            <Link to="/admin" aria-current={isActive("/admin") ? "page" : undefined} className={navLinkClass("/admin")}>
              <Shield className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
              Admin
            </Link>
          )}
        </nav>
      </div>

      {/* Right Side: Discord Link & User Profile / Login */}
      <div className="flex items-center gap-3">
        {/* Discord Join Link */}
        <a
          href="https://discord.gg/SX2hjFAZj"
          target="_blank"
          rel="noopener noreferrer"
          title="Join Late Night Racing on Discord"
          className="flex items-center gap-1.5 px-3 py-2 min-h-[38px] bg-[#5865F2]/15 hover:bg-[#5865F2]/25 border border-[#5865F2]/40 rounded-lg text-[11px] font-bold text-[#a3abff] transition-all"
        >
          <MessageSquare className="w-3.5 h-3.5 text-[#8c96ff]" aria-hidden="true" />
          <span>LNR Discord</span>
          <ExternalLink className="w-3 h-3 opacity-80" aria-hidden="true" />
        </a>

        {/* Auth / Profile */}
        {authLoading ? (
          <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 px-3 py-2 min-h-[38px] rounded-lg text-zinc-300 text-xs font-medium animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" aria-hidden="true"></span>
            Syncing...
          </div>
        ) : user ? (
          <Link
            to="/me"
            aria-current={isActive("/me") ? "page" : undefined}
            className="flex items-center gap-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 px-3 py-1.5 min-h-[38px] rounded-lg transition-all group"
          >
            {user.photoURL ? (
              <img
                src={user.photoURL}
                referrerPolicy="no-referrer"
                alt={profile?.username || "Driver"}
                className="w-6 h-6 rounded-full border border-zinc-700 object-cover group-hover:border-red-400"
              />
            ) : (
              <div className="w-6 h-6 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-[11px] text-zinc-200 font-bold group-hover:border-red-400">
                {(profile?.username || user.displayName || "D").charAt(0).toUpperCase()}
              </div>
            )}
            <div className="flex flex-col text-left">
              <span className="text-xs font-bold text-zinc-100 group-hover:text-white truncate max-w-[120px]">
                @{profile?.username || "driver"}
              </span>
              <span className="text-[10px] text-red-400 uppercase tracking-wider font-semibold leading-none mt-0.5">
                Crew Connected
              </span>
            </div>
          </Link>
        ) : (
          <button
            type="button"
            onClick={login}
            className="flex items-center gap-1.5 bg-brand hover:bg-brand-hover text-white text-xs font-bold uppercase tracking-wider px-4 py-2 min-h-[38px] rounded-lg transition-all shadow-md shadow-red-600/20 active:scale-95 cursor-pointer"
          >
            <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
            Connect Driver
          </button>
        )}
      </div>
    </header>
  );
}
