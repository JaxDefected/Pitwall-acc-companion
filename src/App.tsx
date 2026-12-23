import React, { useState, useEffect, Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate, Link, useLocation } from "react-router-dom";
import { MessageSquare, ExternalLink } from "lucide-react";
import { SetupProvider, useSetups } from "./context/SetupContext";
import { useAuth } from "./hooks/useAuth";
import DesktopNav from "./components/navigation/DesktopNav";
import MobileNav from "./components/navigation/MobileNav";
import MoreSheet from "./components/navigation/MoreSheet";
import ToastContainer from "./components/common/ToastContainer";
import OnboardingModal from "./components/OnboardingModal";
import MasterGuideModal from "./components/common/MasterGuideModal";

// Route-level code splitting via React.lazy
const HomePage = lazy(() => import("./pages/HomePage"));
const SeriesPage = lazy(() => import("./pages/SeriesPage"));
const RoundDetailPage = lazy(() => import("./pages/RoundDetailPage"));
const StatsPage = lazy(() => import("./pages/StatsPage"));
const DriverProfilePage = lazy(() => import("./pages/DriverProfilePage"));
const MyProfilePage = lazy(() => import("./pages/MyProfilePage"));
const JaxtunePage = lazy(() => import("./pages/JaxtunePage"));
const CommunityPage = lazy(() => import("./pages/CommunityPage"));
const LapTimesRoute = lazy(() => import("./pages/LapTimesRoute"));
const EngineerRoute = lazy(() => import("./pages/EngineerRoute"));
const AdminPage = lazy(() => import("./pages/AdminPage"));

class RouteErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; errorMessage: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, errorMessage: error?.message || "Unexpected rendering error" };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="max-w-xl mx-auto my-16 p-6 bg-zinc-900 border border-zinc-800 rounded-2xl text-center space-y-4">
          <h2 className="text-base font-mono font-bold uppercase text-red-500">
            Page Render Error
          </h2>
          <p className="text-xs font-mono text-zinc-400">{this.state.errorMessage}</p>
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, errorMessage: "" })}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-mono font-bold uppercase cursor-pointer"
            >
              Retry
            </button>
            <Link
              to="/"
              onClick={() => this.setState({ hasError: false, errorMessage: "" })}
              className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg text-xs font-mono font-bold uppercase"
            >
              Home
            </Link>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function PageLoadingFallback() {
  return (
    <div className="flex-1 flex items-center justify-center min-h-[50vh]" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-red-400 border-t-transparent rounded-full animate-spin" aria-hidden="true" />
        <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
          Loading telemetry...
        </span>
      </div>
    </div>
  );
}

function getPageTitle(pathname: string): string {
  if (pathname === "/") return "Pitwall — Late Night Racing ACC Series";
  if (pathname.startsWith("/series/round/")) return "Round Details — Pitwall";
  if (pathname.startsWith("/series")) return "Series Calendar & Standings — Pitwall";
  if (pathname.startsWith("/stats")) return "Pace & Race Stats — Pitwall";
  if (pathname.startsWith("/drivers/")) return "Driver Profile — Pitwall";
  if (pathname.startsWith("/me")) return "My Profile — Pitwall";
  if (pathname.startsWith("/setups/community")) return "Community Tunes — Pitwall";
  if (pathname.startsWith("/setups/jaxtune") || pathname.startsWith("/setups")) return "Jaxtune Setups — Pitwall";
  if (pathname.startsWith("/lap-times")) return "ACC Lap Times Reference — Pitwall";
  if (pathname.startsWith("/engineer")) return "AI Race Engineer — Pitwall";
  if (pathname.startsWith("/admin")) return "Admin Console — Pitwall";
  return "Pitwall — LNR ACC Series Companion";
}

function AppContent() {
  const location = useLocation();
  const { user, needsOnboarding, logout, saveProfileData } = useAuth();
  const { showToast } = useSetups();

  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  useEffect(() => {
    document.title = getPageTitle(location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen min-h-dvh bg-zinc-950 font-sans text-zinc-100 flex flex-col antialiased selection:bg-brand selection:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-brand focus:text-white focus:font-bold focus:text-xs focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Desktop Sticky Header Navigation */}
      <DesktopNav />

      {/* Main Page Route Area */}
      <main id="main-content" tabIndex={-1} className="flex-1 w-full max-w-full outline-none">
        <RouteErrorBoundary>
          <Suspense fallback={<PageLoadingFallback />}>
            <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/series" element={<SeriesPage />} />
            <Route path="/series/round/:roundId" element={<RoundDetailPage />} />
            <Route path="/stats" element={<StatsPage />} />
            <Route path="/drivers/:driverId" element={<DriverProfilePage />} />
            <Route path="/me" element={<MyProfilePage />} />
            <Route path="/setups" element={<Navigate to="/setups/jaxtune" replace />} />
            <Route path="/setups/jaxtune" element={<JaxtunePage />} />
            <Route path="/setups/jaxtune/:setupId" element={<JaxtunePage />} />
            <Route path="/setups/community" element={<CommunityPage />} />
            <Route path="/setups/community/:setupId" element={<CommunityPage />} />
            <Route path="/lap-times" element={<LapTimesRoute />} />
            <Route path="/engineer" element={<EngineerRoute />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </RouteErrorBoundary>
      </main>

      {/* Global Footer */}
      <footer className="bg-zinc-950 border-t border-zinc-900 py-6 px-4 sm:px-6 mb-[calc(4rem+env(safe-area-inset-bottom,0px))] lg:mb-0 text-center text-xs text-zinc-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
              Pitwall Companion v2.0 · Powered by Jaxtune
            </span>
            <span aria-hidden="true" className="text-zinc-600">·</span>
            <button
              type="button"
              onClick={() => setIsGuideOpen(true)}
              className="text-zinc-200 hover:text-white cursor-pointer underline underline-offset-4 min-h-[44px] sm:min-h-0 px-2 py-1 text-xs font-medium"
            >
              ACC Tuning Manual
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://discord.gg/SX2hjFAZj"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#9aa2ff] hover:text-[#b4baff] transition-colors min-h-[44px] sm:min-h-0 px-2 py-1 text-xs font-medium"
            >
              <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Late Night Racing Discord</span>
              <ExternalLink className="w-3 h-3 opacity-80" aria-hidden="true" />
            </a>
            <span className="text-[11px] uppercase tracking-wider text-zinc-400">
              Crafted for ACC &amp; Late Night Racing
            </span>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar (5 slots: Home, Series, Stats, Setups, More) */}
      <MobileNav onOpenMore={() => setIsMoreOpen(true)} />

      {/* Mobile More Sheet */}
      <MoreSheet
        isOpen={isMoreOpen}
        onClose={() => setIsMoreOpen(false)}
        onOpenGuide={() => setIsGuideOpen(true)}
      />

      {/* Master ACC Tuning Guide Modal */}
      <MasterGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />

      {/* Full Screen Onboarding Modal */}
      <OnboardingModal
        isOpen={!!(needsOnboarding && user)}
        user={user}
        onDisconnect={logout}
        onSaveProfile={saveProfileData}
        onSuccess={(cleanUsername) => showToast(`Welcome, @${cleanUsername}`, "success")}
        onError={(msg) => showToast(`Connection failed: ${msg}`, "error")}
      />

      {/* Global Floating Toast Notifications */}
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <SetupProvider>
        <AppContent />
      </SetupProvider>
    </BrowserRouter>
  );
}
