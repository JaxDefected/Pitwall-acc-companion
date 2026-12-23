import React from "react";
import { Link } from "react-router-dom";
import { Clock, Wrench, User, Shield, MessageSquare, BookOpen, Download, X, ExternalLink, LogIn } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

interface MoreSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenGuide: () => void;
}

export default function MoreSheet({ isOpen, onClose, onOpenGuide }: MoreSheetProps) {
  const { user, profile, login } = useAuth();
  const isAdmin = user?.email?.toLowerCase() === import.meta.env.VITE_ADMIN_EMAIL?.toLowerCase();

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end font-sans"
      role="dialog"
      aria-modal="true"
      aria-labelledby="more-sheet-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Sheet Content */}
      <div className="relative bg-zinc-900 border-t border-zinc-800 rounded-t-2xl p-5 pb-[calc(20px+env(safe-area-inset-bottom,16px))] max-h-[85dvh] overflow-y-auto z-10 space-y-4 animate-fade-in shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-400" aria-hidden="true" />
            <h2 id="more-sheet-title" className="text-xs font-bold uppercase tracking-wider text-zinc-200">
              Pitwall Tools &amp; Community
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center text-zinc-300 hover:text-white rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 cursor-pointer"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* User Profile Card */}
        {user ? (
          <Link
            to="/me"
            onClick={onClose}
            className="flex items-center gap-3 p-3.5 min-h-[56px] bg-zinc-950 border border-zinc-800 rounded-xl hover:border-zinc-700 transition-colors"
          >
            {user.photoURL ? (
              <img
                src={user.photoURL}
                referrerPolicy="no-referrer"
                alt={profile?.username || "Driver"}
                className="w-10 h-10 rounded-full border border-zinc-700 object-cover"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-sm font-bold text-white">
                {(profile?.username || "D").charAt(0).toUpperCase()}
              </div>
            )}
            <div className="flex flex-col flex-1 min-w-0">
              <span className="text-sm font-bold text-white truncate">
                @{profile?.username || "driver"}
              </span>
              <span className="text-xs text-zinc-400">View driver claim &amp; pinned cars →</span>
            </div>
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => {
              onClose();
              login();
            }}
            className="w-full min-h-[48px] flex items-center justify-center gap-2 p-3 bg-brand hover:bg-brand-hover text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-lg shadow-red-600/20 active:scale-95 transition-all cursor-pointer"
          >
            <LogIn className="w-4 h-4" aria-hidden="true" />
            Connect Driver Account
          </button>
        )}

        {/* Navigation Grid */}
        <div className="space-y-2.5">
          <Link
            to="/lap-times"
            onClick={onClose}
            className="flex items-center gap-3 p-3.5 min-h-[56px] bg-zinc-950/60 hover:bg-zinc-800 border border-zinc-800 rounded-xl transition-colors"
          >
            <div className="p-2 bg-red-500/15 rounded-lg text-red-400 shrink-0">
              <Clock className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-bold text-white uppercase tracking-wider">
                ACC Lap Times Reference
              </div>
              <div className="text-xs text-zinc-400 mt-0.5">Pace tiers &amp; track benchmark targets</div>
            </div>
          </Link>

          <Link
            to="/engineer"
            onClick={onClose}
            className="flex items-center gap-3 p-3.5 min-h-[56px] bg-zinc-950/60 hover:bg-zinc-800 border border-zinc-800 rounded-xl transition-colors"
          >
            <div className="p-2 bg-emerald-500/15 rounded-lg text-emerald-400 shrink-0">
              <Wrench className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-bold text-white uppercase tracking-wider">
                AI Race Engineer
              </div>
              <div className="text-xs text-zinc-400 mt-0.5">Setup diagnostics &amp; live telemetry assistant</div>
            </div>
          </Link>

          {/* LNR Discord Link */}
          <a
            href="https://discord.gg/SX2hjFAZj"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3.5 min-h-[56px] bg-[#5865F2]/15 hover:bg-[#5865F2]/25 border border-[#5865F2]/35 rounded-xl transition-colors"
          >
            <div className="p-2 bg-[#5865F2]/20 rounded-lg text-[#a3abff] shrink-0">
              <MessageSquare className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <span>Join Late Night Racing Discord</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#a3abff] shrink-0" aria-hidden="true" />
              </div>
              <div className="text-xs text-zinc-400 mt-0.5">League briefings, stewarding, and community chat</div>
            </div>
          </a>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenGuide();
            }}
            className="w-full flex items-center gap-3 p-3.5 min-h-[56px] bg-zinc-950/60 hover:bg-zinc-800 border border-zinc-800 rounded-xl transition-colors text-left cursor-pointer"
          >
            <div className="p-2 bg-cyan-500/15 rounded-lg text-cyan-400 shrink-0">
              <BookOpen className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-bold text-white uppercase tracking-wider">
                Master ACC Tuning Manual
              </div>
              <div className="text-xs text-zinc-400 mt-0.5">Tyre pressure compensation &amp; damper workbook</div>
            </div>
          </button>

          {isAdmin && (
            <Link
              to="/admin"
              onClick={onClose}
              className="flex items-center gap-3 p-3.5 min-h-[56px] bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/35 rounded-xl transition-colors"
            >
              <div className="p-2 bg-amber-500/20 rounded-lg text-amber-300 shrink-0">
                <Shield className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-white uppercase tracking-wider">
                  Admin Control Panel
                </div>
                <div className="text-xs text-zinc-300 mt-0.5">Review driver claims &amp; manual sync runs</div>
              </div>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
