import { useState, useMemo, useEffect } from "react";
import laptimesDataImport from "../data/acc_laptimes.json";
import { Clock, Info, ShieldAlert, Award, Compass, Droplets, Flame, Wrench, Zap, BookOpen, Sparkles, ChevronDown, ChevronUp } from "lucide-react";
import { CIRCUIT_NOTES } from "../data/circuitNotes";
import { CAR_NOTES_DATA, TRACKS_MAP_DATA } from "../data/carNotesData";

// Safe JSON casting to prevent type errors
const laptimesData = laptimesDataImport as any;

export function secondsToLapTime(secs: number | null | undefined): string {
  if (secs === null || secs === undefined) return "—";
  const roundedSecs = Math.round(secs * 1000) / 1000;
  const minutes = Math.floor(roundedSecs / 60);
  const remaining = (roundedSecs - minutes * 60).toFixed(3).padStart(6, '0');
  return `${minutes}:${remaining}`;
}

const GT3_COLUMNS = [
  { label: "Qualy", key: "qualy", desc: "Benchmark lap time" },
  { label: "Race Pace (100%)", key: "p100", desc: "GT3 base race pace" },
  { label: "Race Pace (101%)", key: "p101", desc: "Alien" },
  { label: "Race Pace (102%)", key: "p102", desc: "Competitive" },
  { label: "Race Pace (103%)", key: "p103", desc: "Good" },
  { label: "Race Pace (104%)", key: "p104", desc: "Midpack" },
  { label: "Race Pace (105%)", key: "p105", desc: "—" },
  { label: "Race Pace (106%)", key: "p106", desc: "—" },
  { label: "Race Pace (107%)", key: "p107", desc: "Tail-ender" }
];

const GT4_COLUMNS = [
  { label: "Reference", key: "reference_time", desc: "Benchmark lap time" },
  { label: "Race Pace (101%)", key: "p101", desc: "Alien" },
  { label: "Race Pace (102%)", key: "p102", desc: "Competitive" },
  { label: "Race Pace (103%)", key: "p103", desc: "Good" },
  { label: "Race Pace (104%)", key: "p104", desc: "Midpack" },
  { label: "Race Pace (105%)", key: "p105", desc: "—" },
  { label: "Race Pace (106%)", key: "p106", desc: "—" },
  { label: "Race Pace (107%)", key: "p107", desc: "Tail-ender" }
];

export default function LapTimesPage() {
  const [selectedClass, setSelectedClass] = useState<"GT2" | "GT3" | "GT4">(() => {
    if (typeof window !== "undefined") {
      const p = new URLSearchParams(window.location.search);
      const c = p.get("class")?.toUpperCase();
      if (c === "GT2" || c === "GT3" || c === "GT4") return c;
    }
    return "GT3";
  });
  const [selectedCar, setSelectedCar] = useState<string>(() => {
    if (typeof window !== "undefined") {
      return new URLSearchParams(window.location.search).get("car") || "";
    }
    return "";
  });
  const [selectedTrack, setSelectedTrack] = useState<string>(() => {
    if (typeof window !== "undefined") {
      const p = new URLSearchParams(window.location.search);
      const trk = p.get("circuit") || p.get("track") || (p.get("laptimes") !== "true" ? p.get("laptimes") : null);
      return trk || "";
    }
    return "";
  });
  const [isBriefingOpen, setIsBriefingOpen] = useState<boolean>(true);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const [mapSrc, setMapSrc] = useState<string>("");
  const [isDataReady, setIsDataReady] = useState<boolean>(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsDataReady(true);
    }, 120);
    return () => clearTimeout(timer);
  }, []);

  // Track Map Dynamic Asset Recovery
  useEffect(() => {
    if (selectedTrack && TRACKS_MAP_DATA[selectedTrack]) {
      setMapSrc(TRACKS_MAP_DATA[selectedTrack].svg_url || "");
    } else {
      setMapSrc("");
    }
  }, [selectedTrack]);

  // Default close on mobile, open on desktop on track load/change
  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsBriefingOpen(window.innerWidth >= 1024);
    }
  }, [selectedTrack]);

  // Get cars for selected class sorted alphabetically
  const availableCars = useMemo(() => {
    if (!laptimesData?.classes?.[selectedClass]?.cars) return [];
    return [...laptimesData.classes[selectedClass].cars].sort((a: any, b: any) =>
      a.car.localeCompare(b.car)
    );
  }, [selectedClass]);

  // Find the selected car object
  const activeCarObj = useMemo(() => {
    return availableCars.find((c: any) => c.car === selectedCar);
  }, [selectedCar, availableCars]);

  // Get track list sorted alphabetically for selected car or all available cars in class
  const availableTracks = useMemo(() => {
    if (activeCarObj?.tracks) {
      return Object.keys(activeCarObj.tracks).sort();
    }
    if (!availableCars) return [];
    const allTracksSet = new Set<string>();
    for (const c of availableCars) {
      if (c?.tracks) {
        for (const t in c.tracks) {
          allTracksSet.add(t);
        }
      }
    }
    return Array.from(allTracksSet).sort();
  }, [activeCarObj, availableCars]);

  // Deep-linking recovery: resolve car & track names case-insensitively against available items
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const carParam = params.get("car");
    const trackParam = params.get("circuit") || params.get("track") || (params.get("laptimes") !== "true" ? params.get("laptimes") : null);

    if (carParam && availableCars.length > 0) {
      const matched = availableCars.find((c: any) =>
        c.car.toLowerCase() === carParam.toLowerCase() ||
        c.car.toLowerCase().includes(carParam.toLowerCase())
      );
      if (matched && matched.car !== selectedCar) {
        setSelectedCar(matched.car);
      }
    }

    if (trackParam && availableTracks.length > 0) {
      const matched = availableTracks.find((t: string) =>
        t.toLowerCase() === trackParam.toLowerCase() ||
        t.toLowerCase().includes(trackParam.toLowerCase())
      );
      if (matched && matched !== selectedTrack) {
        setSelectedTrack(matched);
      }
    }
  }, [availableCars, availableTracks]);

  // Synchronize URL parameters on user selection change
  useEffect(() => {
    if (typeof window === "undefined" || !isDataReady) return;
    const params = new URLSearchParams(window.location.search);
    const isLapTimesView = params.get("tab") === "laptimes" || params.has("circuit") || params.has("laptimes");
    if (!isLapTimesView) return;

    params.set("tab", "laptimes");
    params.set("class", selectedClass);
    if (selectedCar) {
      params.set("car", selectedCar);
    } else {
      params.delete("car");
    }
    if (selectedTrack) {
      params.set("circuit", selectedTrack);
      params.delete("track");
    } else {
      params.delete("circuit");
      params.delete("track");
    }

    const qs = params.toString();
    const newUrl = `${window.location.pathname}${qs ? `?${qs}` : ""}`;
    if (window.location.search !== `?${qs}`) {
      window.history.replaceState(window.history.state, "", newUrl);
    }
  }, [selectedClass, selectedCar, selectedTrack, isDataReady]);

  // Handle class shift as clean reset
  const handleClassChange = (cls: "GT2" | "GT3" | "GT4") => {
    setSelectedClass(cls);
    setSelectedCar("");
    setSelectedTrack("");
  };

  // Get active track laptimes data
  const trackData = useMemo(() => {
    if (!activeCarObj || !selectedTrack) return null;
    return activeCarObj.tracks[selectedTrack];
  }, [activeCarObj, selectedTrack]);

  const columns = selectedClass === "GT3" ? GT3_COLUMNS : GT4_COLUMNS;

  // Detect whether all values for selected track are null
  const isAllNull = useMemo(() => {
    if (!trackData) return true;
    return columns.every(col => trackData[col.key] === null || trackData[col.key] === undefined);
  }, [trackData, columns]);

  return (
    <div id="laptimes-panel-container" className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-4 md:p-6 flex flex-col gap-6 font-sans text-zinc-100">
      
      {/* Top Header Card */}
      <div className="flex items-start sm:items-center gap-3 border-b border-zinc-800 pb-4">
        <Clock className="w-5 h-5 text-red-400 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
        <div>
          <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-zinc-100">
            ACC Lap Times Reference
          </h1>
          <p className="text-zinc-400 text-xs sm:text-sm mt-0.5">
            Review expected race pace benchmarks and qualifying targets across GT2, GT3, and GT4 configurations.
          </p>
        </div>
      </div>

      {!isDataReady ? (
        <div className="space-y-4 animate-pulse py-2">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="h-14 bg-zinc-800 rounded-xl" />
            <div className="h-14 bg-zinc-800 rounded-xl" />
            <div className="h-14 bg-zinc-800 rounded-xl" />
          </div>
          <div className="space-y-3 pt-2">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-12 bg-zinc-800 rounded-xl" />
            ))}
          </div>
        </div>
      ) : (
        <>
          {/* Selector Controls Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs bg-zinc-950/60 p-3.5 md:p-4 border border-zinc-800 rounded-xl">
        
        {/* Class selector */}
        <div className="flex flex-col gap-1.5" role="group" aria-label="Category Selection">
          <span className="text-zinc-300 font-semibold uppercase tracking-wider text-[11px]">1. Select Category</span>
          <div className="flex bg-zinc-900 p-1 rounded-lg border border-zinc-800 gap-1">
            {(["GT2", "GT3", "GT4"] as const).map((cls) => (
              <button
                key={cls}
                type="button"
                aria-pressed={selectedClass === cls}
                onClick={() => handleClassChange(cls)}
                className={`flex-1 py-2.5 md:py-2 rounded-md transition-all cursor-pointer font-bold min-h-[44px] md:min-h-[38px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                  selectedClass === cls
                    ? "bg-zinc-800 text-red-400 border border-zinc-700 shadow-xs"
                    : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {cls}
              </button>
            ))}
          </div>
        </div>

        {/* Car selector */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="laptimes-car-select" className="text-zinc-300 font-semibold uppercase tracking-wider text-[11px]">2. Vehicle Selector</label>
          <select
            id="laptimes-car-select"
            className="w-full bg-zinc-900 border border-zinc-700 hover:border-zinc-600 px-3 py-2.5 rounded-lg text-zinc-100 text-base md:text-xs outline-none focus:border-brand focus-visible:ring-2 focus-visible:ring-brand min-h-[44px] cursor-pointer"
            value={selectedCar}
            onChange={(e) => {
              const newCar = e.target.value;
              setSelectedCar(newCar);
              if (newCar) {
                const carObj = availableCars.find((c: any) => c.car === newCar);
                const hasTrack = carObj && carObj.tracks && selectedTrack && (selectedTrack in carObj.tracks);
                if (!hasTrack) {
                  setSelectedTrack("");
                }
              }
            }}
          >
            <option value="">Select a car</option>
            {availableCars.map((c: any) => (
              <option key={c.car} value={c.car}>
                {c.car}
              </option>
            ))}
          </select>
        </div>

        {/* Track selector */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="laptimes-track-select" className="text-zinc-300 font-semibold uppercase tracking-wider text-[11px]">3. Circuit Selector</label>
          <select
            id="laptimes-track-select"
            className="w-full bg-zinc-900 border border-zinc-700 hover:border-zinc-600 px-3 py-2.5 rounded-lg text-zinc-100 text-base md:text-xs outline-none focus:border-brand focus-visible:ring-2 focus-visible:ring-brand min-h-[44px] cursor-pointer"
            value={selectedTrack}
            onChange={(e) => setSelectedTrack(e.target.value)}
          >
            <option value="">Select a track</option>
            {availableTracks.map((track: string) => (
              <option key={track} value={track}>
                {track}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Display */}
      <div className="pt-1">
        
        {/* State 0: Neither selected */}
        {!selectedCar && !selectedTrack && (
          <div className="flex flex-col items-center justify-center py-14 text-center bg-zinc-950/60 border border-dashed border-zinc-800 rounded-xl p-6 max-w-md mx-auto w-full animate-fade-in">
            <Clock className="w-9 h-9 text-zinc-500 mb-3" aria-hidden="true" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-200">Explore Pace Targets</h2>
            <p className="text-zinc-400 text-xs mt-1.5 leading-relaxed max-w-sm">
              Choose a vehicle or circuit above to inspect BoP targets, 102% lap time benchmarks, and engineering notes.
            </p>
          </div>
        )}

        {/* State A: ONLY selectedCar (selectedTrack is empty) */}
        {selectedCar && !selectedTrack && (() => {
          const carNote = CAR_NOTES_DATA[selectedCar];
          if (!carNote) {
            return (
              <div className="text-center text-zinc-400 text-xs py-10">
                Engineering profile notes not registered for this vehicle.
              </div>
            );
          }
          return (
            <div id="car-engineering-profile" className="w-full flex flex-col gap-5 text-zinc-100 animate-fade-in">
              {/* Header banner */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Wrench className="w-5 h-5 text-red-400 shrink-0" aria-hidden="true" />
                  <div>
                    <h2 className="text-sm md:text-base font-extrabold uppercase tracking-wider text-zinc-100">
                      {selectedCar}
                    </h2>
                    <span className="text-[11px] text-zinc-400 font-semibold uppercase tracking-wider block mt-0.5">
                      Technical Specifications &amp; Engineering Profile
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 bg-zinc-900 border border-zinc-700 rounded-md text-[11px] font-bold uppercase tracking-wider text-zinc-200">
                    Engine: {carNote.engine_layout || "Standard"} Layout
                  </span>
                  <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider border ${
                    carNote.difficulty.toLowerCase().includes("beginner") ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-300" :
                    carNote.difficulty.toLowerCase().includes("advanced") ? "bg-red-500/15 border-red-500/30 text-red-300" :
                    "bg-amber-500/15 border-amber-500/30 text-amber-300"
                  }`}>
                    Class: {carNote.difficulty}
                  </span>
                </div>
              </div>

              {/* Main content grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
                {/* Left Column: Summary and Driving characteristics */}
                <div className="flex flex-col gap-4">
                  <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-4 md:p-5">
                    <h3 className="font-bold text-[11px] text-zinc-300 uppercase tracking-wider mb-2.5 flex items-center gap-1.5 border-b border-zinc-800 pb-2">
                      <BookOpen className="w-3.5 h-3.5 text-red-400" aria-hidden="true" />
                      General Overview
                    </h3>
                    <p className="text-xs text-zinc-200 leading-relaxed whitespace-normal italic bg-zinc-900 border border-zinc-800 p-3.5 rounded-lg">
                      &ldquo;{carNote.car_notes}&rdquo;
                    </p>
                  </div>

                  <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-4 md:p-5">
                    <h3 className="font-bold text-[11px] text-zinc-300 uppercase tracking-wider mb-3 flex items-center gap-1.5 border-b border-zinc-800 pb-2">
                      <Compass className="w-3.5 h-3.5 text-zinc-300" aria-hidden="true" />
                      Driving Style Adjustments
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {carNote.driving_style.map((style, i) => (
                        <span key={i} className="px-2.5 py-1 bg-zinc-900 border border-zinc-700 text-zinc-200 text-xs font-semibold rounded-md uppercase tracking-wide">
                          {style}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-4 md:p-5">
                    <h3 className="font-bold text-[11px] text-zinc-300 uppercase tracking-wider mb-2.5 flex items-center gap-1.5 border-b border-zinc-800 pb-2">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                      Setup Sensitivity
                    </h3>
                    <p className="text-xs text-zinc-200 leading-relaxed bg-zinc-900 border border-zinc-800 p-3.5 rounded-lg whitespace-normal break-words">
                      {carNote.setup_sensitivity}
                    </p>
                  </div>
                </div>

                {/* Right Column: Strengths, Weaknesses, Best tracks */}
                <div className="flex flex-col gap-4">
                  <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-4 md:p-5">
                    <h3 className="font-bold text-[11px] text-zinc-300 uppercase tracking-wider mb-3 flex items-center gap-1.5 border-b border-zinc-800 pb-2">
                      <Award className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                      Strengths
                    </h3>
                    <ul className="flex flex-col gap-2 pl-0 text-xs text-zinc-200 list-none">
                      {carNote.strengths.map((str, i) => (
                        <li key={i} className="flex gap-2 items-start text-xs">
                          <span className="text-emerald-400 shrink-0 font-bold" aria-hidden="true">✓</span>
                          <span className="leading-relaxed text-zinc-200">{str}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-4 md:p-5">
                    <h3 className="font-bold text-[11px] text-zinc-300 uppercase tracking-wider mb-3 flex items-center gap-1.5 border-b border-zinc-800 pb-2">
                      <ShieldAlert className="w-3.5 h-3.5 text-rose-400" aria-hidden="true" />
                      Weaknesses &amp; Constraints
                    </h3>
                    <ul className="flex flex-col gap-2 pl-0 text-xs text-zinc-200 list-none">
                      {carNote.weaknesses.map((weak, i) => (
                        <li key={i} className="flex gap-2 items-start text-xs">
                          <span className="text-rose-400 shrink-0 font-bold" aria-hidden="true">!</span>
                          <span className="leading-relaxed text-zinc-200">{weak}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-4 md:p-5">
                    <h3 className="font-bold text-[11px] text-zinc-300 uppercase tracking-wider mb-2.5 flex items-center gap-1.5 border-b border-zinc-800 pb-2">
                      <Compass className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                      Recommended Circuits
                    </h3>
                    <div className="flex flex-wrap gap-1.5 bg-zinc-900 border border-zinc-800 p-3 rounded-lg">
                      {carNote.best_tracks.map((track, i) => (
                        <span key={i} className="px-2.5 py-1 bg-sky-500/15 border border-sky-500/30 text-sky-300 text-[11px] font-bold uppercase tracking-wider rounded-md">
                          {track}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Competition Meta Note */}
              <div className="bg-red-500/10 border border-red-500/25 rounded-xl p-4 flex gap-3 text-xs text-zinc-200 items-start mt-1">
                <Info className="w-4 h-4 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-bold uppercase tracking-wider text-[11px] text-red-300 block mb-0.5">Competition Outlook Overview</span>
                  <p className="font-medium text-zinc-200 leading-relaxed whitespace-normal break-words">{carNote.meta_note}</p>
                </div>
              </div>
            </div>
          );
        })()}

        {/* State B: ONLY Track is selected (Car is empty/all) */}
        {!selectedCar && selectedTrack && (() => {
          const trackMap = TRACKS_MAP_DATA[selectedTrack];
          const leaderboard = availableCars
            .map((c: any) => {
              const p102 = c.tracks?.[selectedTrack]?.p102;
              return {
                carName: c.car,
                p102: p102,
              };
            })
            .filter(item => item.p102 !== null && item.p102 !== undefined)
            .sort((a, b) => (a.p102 as number) - (b.p102 as number));

          return (
            <div className="flex flex-col gap-6 animate-fade-in">
              
              {/* Track Map Prominently */}
              {trackMap ? (
                <div className="bg-zinc-950/60 border border-zinc-800 p-5 rounded-xl flex flex-col items-center justify-center max-w-md mx-auto w-full group select-none">
                  <div className="w-full flex justify-between items-center text-[11px] text-zinc-400 mb-3 border-b border-zinc-800 pb-2">
                    <span className="uppercase tracking-wider font-bold">ACC Circuit Map</span>
                    <span className="uppercase bg-zinc-800 px-2 py-0.5 rounded text-zinc-300 font-semibold">Vector Map</span>
                  </div>
                  <div className="bg-zinc-100 p-4 rounded-lg border border-zinc-700 w-full flex items-center justify-center min-h-[180px]">
                    {imageErrors[selectedTrack] || (!trackMap.svg_url && !mapSrc) ? (
                      <div className="flex flex-col items-center justify-center p-6 text-center select-none">
                        <svg className="w-16 h-16 text-zinc-500 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.25} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                        </svg>
                        <span className="text-xs font-bold tracking-wider text-zinc-600 uppercase">Circuit Map Unavailable</span>
                      </div>
                    ) : (
                      <img 
                        src={mapSrc || trackMap.svg_url} 
                        alt={`${selectedTrack} Track Outline`}
                        referrerPolicy="no-referrer"
                        onError={() => {
                          const notes = trackMap.notes || "";
                          const primaryUrl = trackMap.svg_url || "";
                          const currentSrc = mapSrc || primaryUrl;
                          
                          if (notes.includes("if 404, try ") && currentSrc === primaryUrl) {
                            const match = notes.match(/if 404, try\s+([^\s"';,]+)/i);
                            if (match && match[1]) {
                              let filename = match[1].trim();
                              filename = filename.replace(/^(file|File):/, "");
                              filename = filename.replace(/[.,;'"\s]+$/, "");
                              const fallbackUrl = `https://commons.wikimedia.org/wiki/Special:FilePath/${filename}`;
                              setMapSrc(fallbackUrl);
                              return;
                            }
                          }
                          setImageErrors(prev => ({ ...prev, [selectedTrack]: true }));
                        }}
                        className="max-h-[160px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="mt-3 text-center w-full">
                    <h2 className="text-zinc-100 font-bold text-sm uppercase tracking-wider">
                      {trackMap.full_name || selectedTrack}
                    </h2>
                    {trackMap.notes && (
                      <p className="text-xs text-zinc-400 mt-1 max-w-sm mx-auto leading-normal">
                        {trackMap.notes}
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="bg-zinc-950/60 border border-zinc-800 p-6 rounded-xl text-center max-w-md mx-auto w-full">
                  <h2 className="text-zinc-100 font-bold text-sm uppercase tracking-wider">
                    {selectedTrack} Circuit
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1">Vector map outline not registered.</p>
                </div>
              )}

              {/* 102% Target Laptime Table */}
              <div className="max-w-xl mx-auto w-full border border-zinc-800 rounded-xl overflow-hidden bg-zinc-950/60 text-zinc-100">
                <div className="bg-zinc-950 text-zinc-100 font-bold text-xs px-4 py-3 border-b border-zinc-800 uppercase tracking-wider flex items-center gap-2">
                  <Award className="w-4 h-4 text-red-400 shrink-0" aria-hidden="true" />
                  <span>102% Target Competitiveness Leaderboard — {selectedTrack}</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-zinc-900/80 border-b border-zinc-800 text-zinc-300 text-[11px] uppercase font-bold tracking-wider">
                        <th scope="col" className="px-4 py-3">Car</th>
                        <th scope="col" className="px-4 py-3 text-right">102% Target Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800/80">
                      {leaderboard.length > 0 ? (
                        leaderboard.map((item, idx) => (
                          <tr key={item.carName} className="hover:bg-zinc-800/40 transition-colors">
                            <td className="px-4 py-3 font-semibold text-zinc-100 flex items-center gap-2">
                              <span className="text-[11px] text-zinc-400 font-bold tabular-nums w-5">{idx + 1}.</span>
                              <span>{item.carName}</span>
                            </td>
                            <td className="px-4 py-3 text-right font-bold tabular-nums text-red-400 text-[13px] whitespace-nowrap">
                              {secondsToLapTime(item.p102)}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={2} className="px-4 py-8 text-center text-zinc-400">
                            No 102% target pace data recorded for any {selectedClass} car at this circuit.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          );
        })()}
        {/* State C: BOTH selectedTrack and selectedCar are selected */}
        {selectedCar && selectedTrack && (
          isAllNull ? (
            <div className="flex flex-col items-center justify-center py-14 text-center bg-zinc-950/60 border border-dashed border-zinc-800 rounded-xl p-6 max-w-xl mx-auto w-full animate-fade-in">
              <Clock className="w-10 h-10 text-zinc-400 mb-3" aria-hidden="true" />
              <h2 className="text-sm font-bold text-zinc-100 uppercase tracking-wider">
                {selectedClass} Target Lap Times
              </h2>
              <p className="text-zinc-400 text-xs mt-2.5 max-w-xs leading-relaxed">
                {selectedClass} target lap times are coming soon in a future update.
              </p>
            </div>
          ) : (
            trackData && (() => {
              const circ = CIRCUIT_NOTES[selectedTrack];
              const carNote = CAR_NOTES_DATA[selectedCar];
              return (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-fade-in">
                  
                  {/* Left Column: Lap Time Benchmarks */}
                  <div className="lg:col-span-6 flex flex-col gap-0 w-full min-w-0">
                    <div className="border border-zinc-800 rounded-xl overflow-x-auto bg-zinc-950/60">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-zinc-950 text-zinc-200 font-bold uppercase text-[11px] tracking-wider border-b border-zinc-800">
                            <th scope="col" className="px-4 py-3 pl-5">Pace Label</th>
                            <th scope="col" className="px-4 py-3">Estimated</th>
                            <th scope="col" className="px-4 py-3 whitespace-nowrap">
                              <span className="inline-flex items-center gap-1.5">
                                <Award className="w-3.5 h-3.5 text-red-400" aria-hidden="true" />
                                Target Tier
                              </span>
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-800 text-zinc-200">
                          {columns.map((col) => {
                            const value = trackData[col.key];
                            const timeStr = secondsToLapTime(value);
                            const isBenchmark = col.key === "qualy" || col.key === "reference_time";
                            const isBaseRatio = col.key === "p100";
                            
                            return (
                              <tr
                                key={col.key}
                                className={`transition-colors hover:bg-zinc-800/40 ${isBenchmark ? "bg-red-500/10" : ""}`}
                              >
                                <td className="px-4 py-3 pl-5 font-semibold text-zinc-100 whitespace-nowrap">
                                  {col.label}
                                </td>
                                <td className={`px-4 py-3 text-[13px] tabular-nums font-bold ${isBenchmark || isBaseRatio ? "text-red-400" : "text-zinc-100"}`}>
                                  <div className="flex items-center gap-1.5">
                                    <span>{timeStr}</span>
                                    {trackData.estimated && (
                                      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30 shrink-0 tracking-wide" title="Estimated BoP Lap Time">
                                        EST*
                                      </span>
                                    )}
                                  </div>
                                </td>
                                <td className="px-4 py-3 text-zinc-400 whitespace-nowrap">
                                  {col.desc === "—" ? (
                                    <span className="text-zinc-500">—</span>
                                  ) : col.desc || (
                                    <span className="text-zinc-500">—</span>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                      {trackData.estimated && (
                        <div className="bg-amber-500/10 border-t border-zinc-800 px-4 py-2.5 flex items-center gap-2 text-xs text-amber-200 text-left">
                          <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                          <span>* <strong>Estimated BoP Lap Time:</strong> Simulated using GT2/GT3 pace proportions and BoP offsets.</span>
                        </div>
                      )}
                    </div>

                    {/* GT4 BoP Ballast Note */}
                    {selectedClass === "GT4" && trackData.bop && trackData.bop !== "0" && trackData.bop !== "" && (
                      <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-3.5 flex items-start gap-2.5 text-xs text-zinc-300 mt-3 text-left">
                        <Info className="w-4 h-4 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <span className="font-bold uppercase tracking-wider text-[11px] text-zinc-400 block mb-0.5">Balance of Performance</span>
                          <span className="whitespace-normal break-words">BoP ballast at time of data collection: <strong className="text-zinc-100 font-bold">{trackData.bop}</strong></span>
                        </div>
                      </div>
                    )}

                    {/* GT3 Setup Typology Tag Note */}
                    {selectedClass === "GT3" && trackData.setup_tag && (
                      <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-3.5 flex items-start gap-2.5 text-xs text-zinc-300 mt-3 text-left">
                        <Info className="w-4 h-4 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <span className="font-bold uppercase tracking-wider text-[11px] text-zinc-400 block mb-0.5">Setup Schema</span>
                          <span className="whitespace-normal break-words">Recommended setup type: <strong className="text-zinc-100 font-bold uppercase tracking-wider">{trackData.setup_tag}</strong></span>
                        </div>
                      </div>
                    )}

                    {/* Supplementary Car details list structured beautifully under the lap times table */}
                    {carNote && (
                      <div className="border border-zinc-800 rounded-xl overflow-hidden flex flex-col bg-zinc-950/60 mt-5">
                        <div className="bg-zinc-950 text-zinc-100 font-bold text-xs px-4 py-3 border-b border-zinc-800 uppercase tracking-wider flex items-center gap-2">
                          <Wrench className="w-4 h-4 text-red-400 shrink-0" aria-hidden="true" />
                          <span>Engineering Profile: {selectedCar}</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 text-xs text-left">
                          <div className="flex flex-col gap-2.5">
                            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3">
                              <strong className="text-zinc-400 font-bold uppercase text-[11px] tracking-wider block mb-1">General Car Character</strong>
                              <span className="italic leading-relaxed text-xs text-zinc-200 block">
                                &ldquo;{carNote.car_notes}&rdquo;
                              </span>
                            </div>
                            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3">
                              <strong className="text-zinc-400 font-bold uppercase text-[11px] tracking-wider block mb-1">Recommended Driving Styles</strong>
                              <div className="flex flex-wrap gap-1.5 mt-1.5">
                                {carNote.driving_style.map((style, i) => (
                                  <span key={i} className="px-2 py-0.5 bg-zinc-800 border border-zinc-700 text-zinc-200 text-[11px] font-semibold rounded uppercase tracking-wider">
                                    {style}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-col gap-2.5">
                            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3">
                              <strong className="text-zinc-400 font-bold uppercase text-[11px] tracking-wider block mb-1">Engine &amp; Layout Profile</strong>
                              <span className="text-zinc-100 text-xs uppercase font-bold tracking-wide block mt-1">
                                {carNote.engine_layout || "Standard"} Layout • {carNote.difficulty} class
                              </span>
                              <span className="text-xs text-zinc-400 leading-normal block mt-1">
                                Sensitivity Focus: <span className="font-semibold text-zinc-200">{carNote.setup_sensitivity}</span>
                              </span>
                            </div>

                            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3 flex flex-col sm:grid sm:grid-cols-2 gap-3 h-auto min-h-0">
                              <div className="flex flex-col h-auto">
                                <strong className="text-zinc-400 font-bold uppercase text-[11px] tracking-wider block mb-1.5">Key Advantages</strong>
                                <ul className="pl-0 flex flex-col gap-1.5 text-xs">
                                  {carNote.strengths.slice(0, 2).map((s, idx) => (
                                    <li key={idx} className="text-zinc-200 leading-relaxed text-left flex gap-1.5 items-start break-words whitespace-normal" title={s}>
                                      <span className="text-emerald-400 font-bold shrink-0" aria-hidden="true">✓</span>
                                      <span>{s}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              
                              <div className="flex flex-col h-auto">
                                <strong className="text-zinc-400 font-bold uppercase text-[11px] tracking-wider block mb-1.5">Key Constraints</strong>
                                <ul className="pl-0 flex flex-col gap-1.5 text-xs">
                                  {carNote.weaknesses.slice(0, 2).map((w, idx) => (
                                    <li key={idx} className="text-zinc-200 leading-relaxed text-left flex gap-1.5 items-start break-words whitespace-normal" title={w}>
                                      <span className="text-rose-400 font-bold shrink-0" aria-hidden="true">!</span>
                                      <span>{w}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Dynamic Circuit Notes & Setup Briefing Panel */}
                  <div className="lg:col-span-6 flex flex-col gap-5 w-full min-w-0">
                    {circ ? (
                      <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl overflow-hidden flex flex-col">
                        <button
                          type="button"
                          onClick={() => setIsBriefingOpen(!isBriefingOpen)}
                          aria-expanded={isBriefingOpen}
                          className="w-full flex items-center justify-between p-4 md:p-5 min-h-[48px] bg-zinc-950 hover:bg-zinc-800/70 border-b border-zinc-800 transition-colors text-left outline-none cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Compass className="w-5 h-5 text-red-400 shrink-0" aria-hidden="true" />
                            <span className="font-bold text-xs sm:text-sm tracking-wide text-zinc-100 uppercase truncate">
                              Crew Briefing: {selectedTrack}
                            </span>
                          </div>
                          <div className="flex items-center gap-2.5 shrink-0">
                            {!isBriefingOpen && (
                              <span className="hidden sm:inline-block px-2 py-0.5 bg-zinc-800 text-zinc-200 text-[11px] font-bold rounded uppercase tracking-wider">
                                {circ.acc_speed_category.replace(/_/g, " ")}
                              </span>
                            )}
                            <ChevronDown className={`w-4 h-4 text-zinc-400 transition-transform duration-200 ${isBriefingOpen ? "rotate-180" : ""}`} aria-hidden="true" />
                          </div>
                        </button>

                        {isBriefingOpen && (
                          <div className="p-4 md:p-5 flex flex-col gap-4 animate-fade-in transition-all text-left">
                            <div className="flex flex-wrap gap-1.5 pb-1">
                              <span className="px-2.5 py-0.5 bg-zinc-800 text-zinc-200 text-[11px] font-bold rounded uppercase tracking-wider whitespace-nowrap">
                                Speed: {circ.acc_speed_category.replace(/_/g, " ")}
                              </span>
                              <span className={`px-2.5 py-0.5 text-[11px] font-bold rounded uppercase tracking-wider whitespace-nowrap border ${
                                circ.acc_overtaking_difficulty === "easy" ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-300" :
                                circ.acc_overtaking_difficulty === "medium" ? "bg-amber-500/15 border-amber-500/30 text-amber-300" : "bg-red-500/15 border-red-500/30 text-red-300"
                              }`}>
                                Overtaking: {circ.acc_overtaking_difficulty}
                              </span>
                              <span className={`px-2.5 py-0.5 text-[11px] font-bold rounded uppercase tracking-wider whitespace-nowrap border ${
                                circ.acc_wet_weather_risk === "low" ? "bg-sky-500/15 border-sky-500/30 text-sky-300" :
                                circ.acc_wet_weather_risk === "medium" ? "bg-blue-500/20 border-blue-500/40 text-blue-200" : "bg-blue-500/30 border-blue-400/50 text-blue-100"
                              }`}>
                                Wet Risk: {circ.acc_wet_weather_risk.replace(/_/g, " ")}
                              </span>
                            </div>

                            <div className="text-xs text-zinc-200 leading-relaxed bg-zinc-900 border border-zinc-800 p-3.5 md:p-4 rounded-lg italic whitespace-normal break-words">
                              &ldquo;{circ.circuit_notes}&rdquo;
                            </div>

                            <div className="flex flex-col gap-3 text-xs text-zinc-200">
                              <div className="flex gap-2.5 items-start">
                                <Zap className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                                <div className="flex-1 min-w-0">
                                  <strong className="text-zinc-100 font-bold uppercase text-[11px] tracking-wider block mb-0.5">Aero &amp; Downforce</strong>
                                  <span className="text-zinc-300 leading-relaxed text-xs block whitespace-normal break-words">{circ.setup_notes.downforce}</span>
                                </div>
                              </div>

                              <div className="flex gap-2.5 items-start">
                                <Droplets className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
                                <div className="flex-1 min-w-0">
                                  <strong className="text-zinc-100 font-bold uppercase text-[11px] tracking-wider block mb-0.5">Tyre Thermal Bounds</strong>
                                  <span className="text-zinc-300 leading-relaxed text-xs block whitespace-normal break-words">{circ.setup_notes.tyres}</span>
                                </div>
                              </div>

                              <div className="flex gap-2.5 items-start">
                                <Wrench className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" aria-hidden="true" />
                                <div className="flex-1 min-w-0">
                                  <strong className="text-zinc-100 font-bold uppercase text-[11px] tracking-wider block mb-0.5">Braking Strategy</strong>
                                  <span className="text-zinc-300 leading-relaxed text-xs block whitespace-normal break-words">{circ.setup_notes.brakes}</span>
                                </div>
                              </div>

                              {circ.setup_notes.fuel?.stint_recommendation && (
                                <div className="flex gap-2.5 items-start">
                                  <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                                  <div className="flex-1 min-w-0">
                                    <strong className="text-zinc-100 font-bold uppercase text-[11px] tracking-wider block mb-0.5">Race Stint Fuel</strong>
                                    <span className="text-zinc-300 leading-relaxed text-xs block whitespace-normal break-words">{circ.setup_notes.fuel.stint_recommendation}</span>
                                  </div>
                                </div>
                              )}
                            </div>

                            {circ.key_corners && circ.key_corners.length > 0 && (
                              <div className="border-t border-zinc-800 pt-3.5 flex flex-col gap-2">
                                <div className="flex items-center gap-1.5 mb-1">
                                  <Flame className="w-4 h-4 text-red-400 shrink-0" aria-hidden="true" />
                                  <span className="font-bold text-[11px] tracking-wider text-zinc-100 uppercase">
                                    Crucial Corners &amp; Telemetry Alignments
                                  </span>
                                </div>
                                <ul className="flex flex-col gap-2 text-xs text-zinc-200 list-none pl-0">
                                  {circ.key_corners.map((corner, i) => (
                                    <li key={i} className="flex gap-2.5 items-start bg-zinc-900 border border-zinc-800 p-2.5 rounded-lg">
                                      <span className="text-[11px] font-bold tabular-nums text-red-300 bg-red-500/15 border border-red-500/25 px-1.5 py-0.5 rounded leading-none mt-0.5 shrink-0">
                                        0{i + 1}
                                      </span>
                                      <span className="leading-snug text-zinc-200 text-xs whitespace-normal break-words">{corner}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="bg-zinc-950/60 border border-dashed border-zinc-800 rounded-xl p-5 text-center flex flex-col items-center justify-center py-12">
                        <BookOpen className="w-8 h-8 text-zinc-500 mb-2" aria-hidden="true" />
                        <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-200">No Briefing Loaded</h3>
                        <p className="text-zinc-400 text-xs mt-1">Select a track circuit to unlock expert lap guidance notes.</p>
                      </div>
                    )}
                  </div>

                </div>
              );
            })()
          )
        )}

      </div>
        </>
      )}
    </div>
  );
}
        
