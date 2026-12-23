import React, { useState, useMemo, useEffect, Suspense, lazy } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { Github, Upload, Wrench, Trash2, Loader2 } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useSetups } from "../context/SetupContext";
import { useGitHubSync, parseGithubPath } from "../hooks/useGitHubSync";
import SetupHeader from "../components/setups/SetupHeader";
import SetupFilterBar from "../components/setups/SetupFilterBar";
import SetupCard from "../components/setups/SetupCard";
import SetupInspector from "../components/setups/SetupInspector";
import SetupUploader from "../components/setups/SetupUploader";
import ImportedTeamList, { type ImportedSelection } from "../components/ImportedTeamList";
import { SetupItem, SavedSetupItem, dbDeleteSetup } from "../firebase";
import { ACC_CARS, ACC_TRACKS } from "../utils/accParser";

const ImportedSetupViewer = lazy(() => import("../components/ImportedSetupViewer"));

export default function CommunityPage() {
  const { setupId } = useParams<{ setupId?: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const {
    setupsList,
    refreshSetups,
    activeSetup,
    setActiveSetup,
    tunedSetupsList,
    refreshTunedSetups,
    deleteTunedSetup,
    allRatingsList,
    showToast,
    isMobile,
  } = useSetups();

  // Active tab within Community
  const [activeTab, setActiveTab] = useState<"shared" | "mytunes" | "team" | "github" | "upload">("shared");

  // Filters
  const [searchText, setSearchText] = useState("");
  const [carFilter, setCarFilter] = useState("all");
  const [trackFilter, setTrackFilter] = useState(searchParams.get("track") || "all");
  const [onlyPinnedCarsFilter, setOnlyPinnedCarsFilter] = useState(false);

  // Uploader modal state
  const [isUploaderOpen, setIsUploaderOpen] = useState(false);

  // Imported setup selection (when browsing JaxTune entries inside Shared Workspace)
  const [importedSelection, setImportedSelection] = useState<ImportedSelection | null>(null);

  // Mobile view state
  const [mobileView, setMobileView] = useState<"registry" | "inspection">(
    setupId ? "inspection" : "registry"
  );

  // GitHub Sync hook
  const {
    githubRepo,
    setGithubRepo,
    githubBranch,
    setGithubBranch,
    githubToken,
    setGithubToken,
    githubTree,
    githubStatus,
    githubError,
    isImportingFromGithub,
    handleScanGithubRepo,
    handleImportGithubSetup,
  } = useGitHubSync({
    onSetupImported: (setup) => {
      setActiveSetup(setup);
      navigate(`/setups/community/${setup.id}`);
      if (isMobile) setMobileView("inspection");
    },
    showToast,
    user,
    refreshSetupsList: refreshSetups,
  });

  // Sync setupId param
  useEffect(() => {
    if (setupId) {
      const found =
        setupsList.find((s) => s.id === setupId) ||
        tunedSetupsList.find((s) => s.id === setupId);

      if (found) {
        if ("rawData" in found) {
          setActiveSetup(found as SetupItem);
        }
        setMobileView("inspection");
      }
    } else {
      setMobileView("registry");
    }
  }, [setupId, setupsList, tunedSetupsList, setActiveSetup]);

  // Filter shared / team setups
  const filteredSharedSetups = useMemo(() => {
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
        const q = searchText.toLowerCase();
        const matches =
          setup.name.toLowerCase().includes(q) ||
          (setup.car || "").toLowerCase().includes(q) ||
          (setup.track || "").toLowerCase().includes(q) ||
          (setup.notes || "").toLowerCase().includes(q);
        if (!matches) return false;
      }
      if (carFilter !== "all" && setup.car !== carFilter) return false;
      if (trackFilter !== "all" && setup.track !== trackFilter) return false;
      return true;
    });
  }, [setupsList, searchText, carFilter, trackFilter, onlyPinnedCarsFilter, profile]);

  // Filter my tunes
  const filteredMyTunes = useMemo(() => {
    return tunedSetupsList.filter((tune) => {
      if (searchText.trim()) {
        const q = searchText.toLowerCase();
        const matches =
          (tune.versionNote || "").toLowerCase().includes(q) ||
          (tune.car || "").toLowerCase().includes(q) ||
          (tune.track || "").toLowerCase().includes(q);
        if (!matches) return false;
      }
      if (carFilter !== "all" && tune.car !== carFilter) return false;
      if (trackFilter !== "all" && tune.track !== trackFilter) return false;
      return true;
    });
  }, [tunedSetupsList, searchText, carFilter, trackFilter]);

  // GitHub matching files
  const githubMatches = useMemo(() => {
    return githubTree.filter((file) => {
      if (!file.path.toLowerCase().endsWith(".json")) return false;
      try {
        const parsed = parseGithubPath(file.path);
        if (carFilter !== "all" && parsed.carKey !== carFilter) return false;
        if (trackFilter !== "all" && parsed.trackKey !== trackFilter) return false;
        if (searchText.trim()) {
          const q = searchText.toLowerCase();
          if (!file.path.toLowerCase().includes(q)) return false;
        }
        return true;
      } catch {
        return false;
      }
    });
  }, [githubTree, carFilter, trackFilter, searchText]);

  const handleSelectSetup = (setup: SetupItem) => {
    setImportedSelection(null);
    setActiveSetup(setup);
    navigate(`/setups/community/${setup.id}`);
    if (isMobile) {
      setMobileView("inspection");
    }
  };

  const handleImportedSelect = (sel: ImportedSelection) => {
    setImportedSelection(sel);
    if (isMobile) {
      setMobileView("inspection");
    }
  };

  const handleSelectTune = (tune: SavedSetupItem) => {
    const asSetupItem: SetupItem = {
      id: tune.id,
      name: tune.versionNote || `${ACC_CARS[tune.car] || tune.car} Tuned Variant`,
      car: tune.car,
      track: tune.track,
      notes: tune.versionNote,
      rawData: tune.rawData,
      createdAt: tune.createdAt,
      updatedAt: tune.updatedAt,
      uploadedBy: user?.uid || "me",
      uploadedByName: tune.authorUsername,
    };
    handleSelectSetup(asSetupItem);
  };

  const handleDeleteSharedSetup = async (id: string, e: React.MouseEvent) => {
    if (!window.confirm("Are you sure you want to delete this shared setup?")) return;
    try {
      await dbDeleteSetup(id);
      showToast("Setup removed from community", "success");
      await refreshSetups();
    } catch (err) {
      showToast("Delete failed", "error");
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 pb-24 lg:pb-12 space-y-6">
      {/* Segmented header: Jaxtune | Community */}
      <SetupHeader />

      {/* Main Grid: Left Navigation / Tabs & Lists (Col 5) + Right Inspector (Col 7) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column */}
        <div
          className={`lg:col-span-5 space-y-4 ${
            isMobile && mobileView === "inspection" ? "hidden" : "block"
          }`}
        >
          {/* Community Secondary Tabs */}
          <div className="flex items-stretch bg-zinc-900 border border-zinc-800 p-1 rounded-xl gap-1 text-xs font-sans font-bold uppercase tracking-wider overflow-x-auto scrollbar-none">
            <div
              role="tablist"
              aria-label="Community setup collections"
              className="flex flex-1 gap-1 min-w-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "shared"}
                onClick={() => setActiveTab("shared")}
                className={`flex-1 py-2 px-3 rounded-lg transition-all whitespace-nowrap min-h-[44px] md:min-h-[40px] cursor-pointer ${
                  activeTab === "shared"
                    ? "bg-zinc-800 text-red-400 shadow-sm border border-zinc-700"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Shared ({filteredSharedSetups.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "mytunes"}
                onClick={() => setActiveTab("mytunes")}
                className={`flex-1 py-2 px-3 rounded-lg transition-all whitespace-nowrap min-h-[44px] md:min-h-[40px] cursor-pointer ${
                  activeTab === "mytunes"
                    ? "bg-zinc-800 text-red-400 shadow-sm border border-zinc-700"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                My Tunes ({filteredMyTunes.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "github"}
                onClick={() => setActiveTab("github")}
                className={`flex-1 py-2 px-3 rounded-lg transition-all whitespace-nowrap min-h-[44px] md:min-h-[40px] cursor-pointer flex items-center justify-center gap-1.5 ${
                  activeTab === "github"
                    ? "bg-zinc-800 text-red-400 shadow-sm border border-zinc-700"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => setIsUploaderOpen(true)}
              className="py-2 px-3 rounded-lg transition-all whitespace-nowrap min-h-[44px] md:min-h-[40px] bg-red-500/15 hover:bg-red-500/25 text-red-300 border border-red-500/35 cursor-pointer flex items-center gap-1.5 shrink-0"
            >
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Upload</span>
            </button>
          </div>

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

          {/* Tab 1: Shared Setups + Imported Library */}
          {activeTab === "shared" && (
            <div className="space-y-4">
              <div className="space-y-2.5">
                {filteredSharedSetups.length === 0 ? (
                  <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 text-center text-zinc-400">
                    <p className="text-xs font-mono">No shared community setups matched your filters.</p>
                  </div>
                ) : (
                  filteredSharedSetups.map((setup) => (
                    <SetupCard
                      key={setup.id}
                      setup={setup}
                      isActive={!importedSelection && activeSetup?.id === setup.id}
                      onSelect={handleSelectSetup}
                      onDelete={handleDeleteSharedSetup}
                    />
                  ))
                )}
              </div>

              <ImportedTeamList
                carFilter={carFilter}
                trackFilter={trackFilter}
                searchText={searchText}
                selected={importedSelection}
                onSelect={handleImportedSelect}
                pinnedCars={profile?.pinnedSeriesCars}
                onlyPinnedCars={onlyPinnedCarsFilter}
              />
            </div>
          )}

          {/* Tab 2: My Tunes */}
          {activeTab === "mytunes" && (
            <div className="space-y-2.5">
              {!user ? (
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 text-center text-zinc-300 space-y-2">
                  <p className="text-xs font-medium">Sign in to view and save your personal tuned variants.</p>
                </div>
              ) : filteredMyTunes.length === 0 ? (
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 text-center text-zinc-300 space-y-2">
                  <Wrench className="w-8 h-8 mx-auto text-zinc-500 mb-2" aria-hidden="true" />
                  <p className="text-xs font-semibold">No custom tuned variants saved yet.</p>
                  <p className="text-xs text-zinc-400">
                    Open any setup in the inspector, click &ldquo;Tune Parameters&rdquo;, modify values, and click &ldquo;Save Variant&rdquo;.
                  </p>
                </div>
              ) : (
                filteredMyTunes.map((tune) => (
                  <article
                    key={tune.id}
                    className="p-3.5 bg-zinc-900 hover:bg-zinc-800/70 border border-zinc-800 rounded-xl transition-all text-left relative group"
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <button
                        type="button"
                        onClick={() => handleSelectTune(tune)}
                        className="flex-1 min-w-0 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded"
                      >
                        <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider block truncate">
                          {ACC_CARS[tune.car]?.split(" ")[0] || tune.car} · {ACC_TRACKS[tune.track] || tune.track}
                        </span>
                        <h4 className="text-sm font-bold text-zinc-100 tracking-tight mt-0.5 truncate">
                          {tune.versionNote || "Tuned Variant"}
                        </h4>
                        <span className="text-[11px] text-zinc-400 mt-1 block tabular-nums">
                          Saved {new Date(tune.createdAt).toLocaleDateString()}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteTunedSetup(tune.id);
                        }}
                        className="opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100 min-h-[44px] min-w-[44px] sm:min-h-[32px] sm:min-w-[32px] flex items-center justify-center text-zinc-400 hover:text-red-400 hover:bg-red-500/15 rounded-lg transition-all cursor-pointer shrink-0"
                        title="Delete variant"
                        aria-label={`Delete tuned variant ${tune.versionNote || "Tuned Variant"}`}
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
          )}

          {/* Tab 3: GitHub Sync */}
          {activeTab === "github" && (
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-4 text-left font-sans">
              <div className="flex items-center justify-between pb-2.5 border-b border-zinc-800">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-100 flex items-center gap-1.5">
                  <Github className="w-4 h-4 text-zinc-300" aria-hidden="true" />
                  GitHub Repository Syncer
                </span>
                <span className="text-[11px] text-zinc-400 tabular-nums">
                  {githubTree.length} files scanned
                </span>
              </div>

              <div className="space-y-2.5">
                <input
                  type="text"
                  aria-label="GitHub owner and repository"
                  placeholder="owner/repo (e.g. jaxtune/ACC_Setups)"
                  value={githubRepo}
                  onChange={(e) => setGithubRepo(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2.5 min-h-[44px] md:min-h-[38px] text-base md:text-xs text-zinc-100 placeholder-zinc-500 focus:border-brand focus:outline-none"
                />
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    aria-label="GitHub branch"
                    placeholder="Branch (default: main)"
                    value={githubBranch}
                    onChange={(e) => setGithubBranch(e.target.value)}
                    className="flex-1 bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2.5 min-h-[44px] md:min-h-[38px] text-base md:text-xs text-zinc-100 placeholder-zinc-500 focus:border-brand focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleScanGithubRepo()}
                    className="px-4 py-2.5 min-h-[44px] md:min-h-[38px] bg-brand hover:bg-brand-hover text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shrink-0"
                  >
                    Scan Repo
                  </button>
                </div>
              </div>

              {githubError && (
                <div role="alert" className="p-3 bg-red-500/15 border border-red-500/30 text-red-300 text-xs rounded-lg">
                  {githubError}
                </div>
              )}

              {/* GitHub Matching Files List */}
              {githubMatches.length > 0 && (
                <div className="space-y-2 md:max-h-60 md:overflow-y-auto pr-1">
                  <span className="text-[11px] text-zinc-300 uppercase tracking-wider block font-bold">
                    Matching Setup Files ({githubMatches.length})
                  </span>
                  {githubMatches.map((item) => (
                    <button
                      type="button"
                      key={item.path}
                      onClick={() => handleImportGithubSetup(item.path, true)}
                      className="w-full p-3 min-h-[44px] bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 rounded-lg flex items-center justify-between text-xs cursor-pointer transition-colors text-left"
                    >
                      <div className="min-w-0 pr-2">
                        <span className="font-semibold text-zinc-100 truncate block">
                          {item.fileName}
                        </span>
                        <span className="text-[11px] text-zinc-400">
                          {ACC_CARS[item.carKey]?.split(" ")[0]} · {ACC_TRACKS[item.trackKey]}
                        </span>
                      </div>
                      <span className="text-[11px] text-red-400 font-bold shrink-0">
                        Inspect →
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Imported Viewer or Setup Inspector */}
        <div
          className={`lg:col-span-7 ${
            isMobile && mobileView === "registry" ? "hidden" : "block"
          }`}
        >
          {importedSelection ? (
            <Suspense
              fallback={
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-12 flex items-center justify-center gap-2 text-xs font-mono text-zinc-400">
                  <Loader2 className="w-4 h-4 animate-spin text-red-500" />
                  Loading JaxTune setup library…
                </div>
              }
            >
              <ImportedSetupViewer
                key={`${importedSelection.car}|${importedSelection.track}|${importedSelection.slot}`}
                initialCar={importedSelection.car}
                initialTrack={importedSelection.track}
                initialSlot={importedSelection.slot}
                pinnedCars={profile?.pinnedSeriesCars}
                onlyPinnedCars={onlyPinnedCarsFilter}
                onToggleOnlyPinnedCars={setOnlyPinnedCarsFilter}
                onBack={isMobile ? () => setMobileView("registry") : undefined}
              />
            </Suspense>
          ) : (
            <SetupInspector
              setup={activeSetup}
              onBack={isMobile ? () => setMobileView("registry") : undefined}
            />
          )}
        </div>
      </div>

      {/* Setup Uploader Modal */}
      <SetupUploader
        isOpen={isUploaderOpen}
        onClose={() => setIsUploaderOpen(false)}
        onSuccess={(newSetup) => {
          handleSelectSetup(newSetup);
        }}
      />
    </div>
  );
}
