import React, { useState, useMemo, useEffect, Suspense, lazy } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { Database, Loader2 } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useSetups } from "../context/SetupContext";
import SetupHeader from "../components/setups/SetupHeader";
import SetupFilterBar from "../components/setups/SetupFilterBar";
import SetupCard from "../components/setups/SetupCard";
import SetupInspector from "../components/setups/SetupInspector";
import ImportedTeamList, { type ImportedSelection } from "../components/ImportedTeamList";
import { SetupItem } from "../firebase";

const ImportedSetupViewer = lazy(() => import("../components/ImportedSetupViewer"));

export default function JaxtunePage() {
  const { setupId } = useParams<{ setupId?: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { profile } = useAuth();
  const {
    setupsList,
    activeSetup,
    setActiveSetup,
    allRatingsList,
    isMobile,
  } = useSetups();

  const initialTrackParam = searchParams.get("track") || "all";

  // Filters
  const [searchText, setSearchText] = useState("");
  const [carFilter, setCarFilter] = useState("all");
  const [trackFilter, setTrackFilter] = useState(initialTrackParam);
  const [onlyPinnedCarsFilter, setOnlyPinnedCarsFilter] = useState(false);

  // Inspection source: 'library' shows 8,325 JaxTune setups (ImportedSetupViewer), 'custom' shows SetupInspector for a Firebase/curated setup
  const [viewSource, setViewSource] = useState<"library" | "custom">(
    setupId ? "custom" : "library"
  );
  const [importedSelection, setImportedSelection] = useState<ImportedSelection | null>(null);

  // Mobile view mode: 'registry' or 'inspection'
  const [mobileView, setMobileView] = useState<"registry" | "inspection">(
    setupId ? "inspection" : "registry"
  );

  useEffect(() => {
    const t = searchParams.get("track");
    if (t) {
      setTrackFilter(t);
    }
  }, [searchParams]);

  // Sync setupId param with activeSetup; when no setupId param, default to JaxTune library view on desktop and registry list on mobile
  useEffect(() => {
    if (setupId && setupsList.length > 0) {
      const found = setupsList.find((s) => s.id === setupId);
      if (found) {
        setActiveSetup(found);
        setViewSource("custom");
        setMobileView("inspection");
      }
    } else if (!setupId) {
      setMobileView("registry");
    }
  }, [setupId, setupsList, setActiveSetup]);

  // Filter Firebase / curated setups
  const filteredSetups = useMemo(() => {
    return setupsList.filter((setup) => {
      if (
        onlyPinnedCarsFilter &&
        profile?.pinnedSeriesCars &&
        profile.pinnedSeriesCars.length > 0 &&
        !profile.pinnedSeriesCars.includes(setup.car)
      ) {
        return false;
      }

      if (searchText.trim()) {
        const query = searchText.toLowerCase();
        const matchesName = setup.name.toLowerCase().includes(query);
        const matchesCar = (setup.car || "").toLowerCase().includes(query);
        const matchesTrack = (setup.track || "").toLowerCase().includes(query);
        const matchesNotes = (setup.notes || "").toLowerCase().includes(query);
        if (!matchesName && !matchesCar && !matchesTrack && !matchesNotes) {
          return false;
        }
      }

      if (carFilter !== "all" && setup.car !== carFilter) {
        return false;
      }

      if (trackFilter !== "all" && setup.track !== trackFilter) {
        return false;
      }

      return true;
    });
  }, [setupsList, searchText, carFilter, trackFilter, onlyPinnedCarsFilter, profile]);

  const handleSelectSetup = (setup: SetupItem) => {
    setActiveSetup(setup);
    setViewSource("custom");
    navigate(`/setups/jaxtune/${setup.id}`);
    if (isMobile) {
      setMobileView("inspection");
    }
  };

  const handleImportedSelect = (sel: ImportedSelection) => {
    setImportedSelection(sel);
    setViewSource("library");
    if (setupId) {
      navigate("/setups/jaxtune");
    }
    if (isMobile) {
      setMobileView("inspection");
    }
  };

  const handleBackToList = () => {
    setMobileView("registry");
    navigate("/setups/jaxtune");
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 pb-24 lg:pb-12 space-y-6">
      {/* Segmented header: Jaxtune | Community */}
      <SetupHeader />

      {/* Main Grid: Registry List (left) + Inspection Viewer (right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Filter, JaxTune Library Browser & Firebase Setups */}
        <div
          className={`lg:col-span-5 space-y-4 ${
            isMobile && mobileView === "inspection" ? "hidden" : "block"
          }`}
        >
          {/* Filter Bar */}
          <SetupFilterBar
            searchText={searchText}
            setSearchText={setSearchText}
            carFilter={carFilter}
            setCarFilter={setCarFilter}
            trackFilter={trackFilter}
            setTrackFilter={setTrackFilter}
            onlyPinnedCarsFilter={onlyPinnedCarsFilter}
            setOnlyPinnedCarsFilter={setOnlyPinnedCarsFilter}
          />

          {/* Quick Viewer Launch Banner */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-2.5 shadow-md text-left">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5" aria-hidden="true" />
                JaxTune Library Overview
              </span>
              {viewSource === "custom" && (
                <button
                  type="button"
                  onClick={() => {
                    setViewSource("library");
                    if (setupId) navigate("/setups/jaxtune");
                    if (isMobile) setMobileView("inspection");
                  }}
                  className="text-xs font-bold text-amber-300 hover:text-amber-200 underline cursor-pointer min-h-[44px] md:min-h-0"
                >
                  View Library →
                </button>
              )}
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Full ACC setup library across <strong className="text-zinc-100">54 cars × 25 circuits</strong> (Qualli-Fast, Qualli-Safe, Race-Fast, Race-Safe, Wet, Mixed &amp; Aggressive).
            </p>
            {isMobile && (
              <button
                type="button"
                onClick={() => {
                  setViewSource("library");
                  setMobileView("inspection");
                }}
                className="w-full py-2.5 min-h-[44px] bg-brand hover:bg-brand-hover text-white rounded-lg text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Open JaxTune Setup Viewer →
              </button>
            )}
          </div>

          {/* 8,325-setup Imported JaxTune Library Browser */}
          <ImportedTeamList
            carFilter={carFilter}
            trackFilter={trackFilter}
            searchText={searchText}
            selected={viewSource === "library" ? importedSelection : null}
            onSelect={handleImportedSelect}
            pinnedCars={profile?.pinnedSeriesCars}
            onlyPinnedCars={onlyPinnedCarsFilter}
          />

          {/* Cloud / Firebase Curated Setups */}
          <div className="space-y-3 pt-1">
            <div className="flex items-center justify-between text-xs text-zinc-300 px-1">
              <span className="font-bold uppercase tracking-wider">
                Cloud &amp; Team Setups ({filteredSetups.length})
              </span>
              <span className="text-[11px] text-zinc-400">Firebase Synced</span>
            </div>

            {filteredSetups.length === 0 ? (
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-center text-zinc-300 space-y-3">
                <p className="text-xs font-medium">No cloud team setups matched your filter parameters.</p>
                {(searchText || carFilter !== "all" || trackFilter !== "all" || onlyPinnedCarsFilter) && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchText("");
                      setCarFilter("all");
                      setTrackFilter("all");
                      setOnlyPinnedCarsFilter(false);
                    }}
                    className="px-4 py-2 min-h-[44px] md:min-h-[36px] bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Clear Filters
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-2.5">
                {filteredSetups.map((setup) => {
                  const setupRatings = allRatingsList.filter((r) => r.setupId === setup.id);
                  const avg =
                    setupRatings.length > 0
                      ? setupRatings.reduce((sum, r) => sum + r.rating, 0) / setupRatings.length
                      : 0;

                  return (
                    <SetupCard
                      key={setup.id}
                      setup={setup}
                      isActive={viewSource === "custom" && activeSetup?.id === setup.id}
                      onSelect={handleSelectSetup}
                      avgRating={avg}
                      reviewCount={setupRatings.length}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: JaxTune Imported Viewer (default) or Firebase Setup Inspector */}
        <div
          className={`lg:col-span-7 ${
            isMobile && mobileView === "registry" ? "hidden" : "block"
          }`}
        >
          {viewSource === "custom" ? (
            <SetupInspector
              setup={activeSetup}
              onBack={isMobile ? handleBackToList : undefined}
            />
          ) : (
            <Suspense
              fallback={
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-12 flex items-center justify-center gap-2 text-xs font-mono text-zinc-400">
                  <Loader2 className="w-4 h-4 animate-spin text-red-500" />
                  Loading JaxTune setup library…
                </div>
              }
            >
              <ImportedSetupViewer
                key={
                  importedSelection
                    ? `${importedSelection.car}|${importedSelection.track}|${importedSelection.slot}`
                    : `default|${carFilter}|${trackFilter}`
                }
                initialCar={importedSelection?.car || (carFilter !== "all" ? carFilter : undefined)}
                initialTrack={importedSelection?.track || (trackFilter !== "all" ? trackFilter : undefined)}
                initialSlot={importedSelection?.slot}
                pinnedCars={profile?.pinnedSeriesCars}
                onlyPinnedCars={onlyPinnedCarsFilter}
                onToggleOnlyPinnedCars={setOnlyPinnedCarsFilter}
                onBack={isMobile ? handleBackToList : undefined}
              />
            </Suspense>
          )}
        </div>
      </div>
    </div>
  );
}
