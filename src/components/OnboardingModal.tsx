import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { RefreshCw, CheckCircle, AlertTriangle } from "lucide-react";
import { ACC_CARS } from "../utils/accParser";
import { dbCheckUsernameAvailable } from "../firebase";

export interface OnboardingModalProps {
  isOpen: boolean;
  user: {
    displayName?: string | null;
    email?: string | null;
  } | null;
  onDisconnect: () => Promise<void>;
  onSaveProfile: (username: string, pinnedCars: string[]) => Promise<void>;
  onSuccess: (username: string) => void;
  onError: (errorMsg: string) => void;
}

export default function OnboardingModal({
  isOpen,
  user,
  onDisconnect,
  onSaveProfile,
  onSuccess,
  onError,
}: OnboardingModalProps) {
  const [username, setUsername] = useState<string>("");
  const [pinnedCars, setPinnedCars] = useState<string[]>([]);
  const [isCheckingUsername, setIsCheckingUsername] = useState<boolean>(false);
  const [usernameAvailable, setUsernameAvailable] = useState<boolean | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleCheckUsername = async (val: string) => {
    setUsername(val);
    if (val.trim().length < 3) {
      setUsernameAvailable(null);
      return;
    }
    setIsCheckingUsername(true);
    try {
      const isOk = await dbCheckUsernameAvailable(val);
      setUsernameAvailable(isOk);
    } catch (err) {
      console.error(err);
      setUsernameAvailable(true); // default true for safety on connectivity limits
    } finally {
      setIsCheckingUsername(false);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const cleanUsername = username.trim();
      await onSaveProfile(cleanUsername, pinnedCars);
      onSuccess(cleanUsername);
    } catch (err: any) {
      console.error(err);
      const msg = err.message || err.toString() || "Server write failed.";
      onError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen || !user) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="onboarding-title"
        className="fixed inset-0 bg-zinc-950/85 backdrop-blur-md z-[150] flex items-center justify-center p-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] font-sans"
      >
        <motion.div
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 20 }}
          className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-xl w-full p-5 sm:p-8 shadow-2xl relative text-zinc-100 max-h-[90dvh] overflow-y-auto"
        >
          <div className="text-center mb-6">
            <span className="text-[11px] font-bold text-red-400 bg-red-500/10 border border-red-500/20 px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-2">
              Driver Onboarding Required
            </span>
            <h2 id="onboarding-title" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-100 mt-1">
              Connect Driver Profile
            </h2>
            <p className="text-zinc-400 text-xs sm:text-sm mt-2 max-w-md mx-auto leading-relaxed">
              Hi <strong className="text-zinc-200 font-semibold">{user.displayName || user.email}</strong>, let&apos;s configure your central Sim Racing telemetry handle and class rules.
            </p>
          </div>

          <div className="space-y-5">
            {/* 1. Username Input with real-time validation */}
            <div>
              <label htmlFor="onboarding-username" className="block text-zinc-300 text-xs font-semibold uppercase tracking-wider mb-2">
                Sim Racing Username <span className="text-red-400">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 inset-y-0 flex items-center text-zinc-400 font-mono text-sm pointer-events-none">@</span>
                <input
                  id="onboarding-username"
                  type="text"
                  placeholder="e.g. Apex_Driver"
                  value={username}
                  onChange={(e) => {
                    const val = e.target.value.replace(/[^a-zA-Z0-9_\-]/g, "");
                    handleCheckUsername(val);
                  }}
                  className={`w-full bg-zinc-950 text-zinc-100 pl-8 pr-11 py-2.5 border rounded-lg font-semibold text-base md:text-sm min-h-[44px] placeholder-zinc-500 focus:outline-none focus:ring-1 transition-all ${
                    usernameAvailable === true
                      ? "border-emerald-500 focus:border-emerald-400 focus:ring-emerald-500"
                      : usernameAvailable === false
                      ? "border-red-500 focus:border-red-400 focus:ring-red-500"
                      : "border-zinc-700 focus:border-brand focus:ring-brand"
                  }`}
                />
                <div className="absolute right-3.5 inset-y-0 flex items-center gap-1.5 pointer-events-none">
                  {isCheckingUsername ? (
                    <RefreshCw className="w-4 h-4 animate-spin text-zinc-400" />
                  ) : usernameAvailable === true ? (
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                  ) : usernameAvailable === false ? (
                    <AlertTriangle className="w-4 h-4 text-red-400" />
                  ) : null}
                </div>
              </div>

              {/* Status explanation line */}
              <span className="text-xs mt-1.5 block font-medium leading-normal">
                {username.trim().length === 0 ? (
                  <span className="text-zinc-400">Usernames can contain letters, numbers, underscores, and dashes.</span>
                ) : username.trim().length < 3 ? (
                  <span className="text-amber-300 font-semibold">Username must be at least 3 characters long.</span>
                ) : isCheckingUsername ? (
                  <span className="text-zinc-400">Checking registry database...</span>
                ) : usernameAvailable === true ? (
                  <span className="text-emerald-400 font-semibold">✓ This handle is clear and authentic!</span>
                ) : usernameAvailable === false ? (
                  <span className="text-red-400 font-semibold">✕ This handle is already registered by another driver.</span>
                ) : (
                  <span className="text-zinc-400 font-semibold">Perfect fit.</span>
                )}
              </span>
            </div>

            {/* 2. Pinned Series Cars Multi-Select Selector */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <span className="block text-zinc-300 text-xs font-semibold uppercase tracking-wider">
                  Pinned Series Cars
                </span>
                <span className="text-[11px] text-zinc-400 font-semibold uppercase tracking-wider">Optional Filter</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed mb-3">
                Select your current racing series cars to pin them across setups and telemetry views.
              </p>

              <div className="space-y-3">
                {(() => {
                  const groups: Record<string, Array<[string, string]>> = {
                    "GT3 Class": [],
                    "GT4 Class": [],
                    "GT2 / GTC / Cup / Other": [],
                  };

                  Object.entries(ACC_CARS).forEach(([carKey, carName]) => {
                    const lowerKey = carKey.toLowerCase();
                    if (lowerKey.includes("gt4")) {
                      groups["GT4 Class"].push([carKey, carName]);
                    } else if (
                      lowerKey.includes("gt3") ||
                      lowerKey.includes("vantage") ||
                      lowerKey.includes("huracan") ||
                      lowerKey.includes("r8_lms") ||
                      lowerKey.includes("m6") ||
                      lowerKey.includes("991") ||
                      lowerKey.includes("992")
                    ) {
                      if (!lowerKey.includes("cup") && !lowerKey.includes("gt2") && !lowerKey.includes("challenge") && !lowerKey.includes("supertrofeo")) {
                        groups["GT3 Class"].push([carKey, carName]);
                      } else {
                        groups["GT2 / GTC / Cup / Other"].push([carKey, carName]);
                      }
                    } else {
                      groups["GT2 / GTC / Cup / Other"].push([carKey, carName]);
                    }
                  });

                  Object.keys(groups).forEach((key) => {
                    groups[key].sort((a, b) => a[1].localeCompare(b[1]));
                  });

                  return Object.entries(groups).map(([groupName, items]) => {
                    if (items.length === 0) return null;

                    return (
                      <div key={groupName} className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-3">
                        <h3 className="text-[11px] font-bold uppercase tracking-wider text-zinc-300 mb-2 pb-1.5 border-b border-zinc-800">
                          {groupName} ({items.length})
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans">
                          {items.map(([carKey, carName]) => {
                            const isChecked = pinnedCars.includes(carKey);
                            return (
                              <label
                                key={carKey}
                                className={`flex items-center gap-2.5 p-2.5 min-h-[44px] rounded-lg border cursor-pointer select-none transition-all ${
                                  isChecked
                                    ? "bg-red-500/15 border-red-500/40 text-red-200 font-semibold"
                                    : "bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-200"
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={isChecked}
                                  onChange={() => {
                                    if (isChecked) {
                                      setPinnedCars(pinnedCars.filter((k) => k !== carKey));
                                    } else {
                                      setPinnedCars([...pinnedCars, carKey]);
                                    }
                                  }}
                                  className="accent-brand w-4 h-4 cursor-pointer shrink-0"
                                />
                                <span className="truncate pr-1 text-xs font-sans font-medium" title={carName}>
                                  {carName}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    );
                  });
                })()}
              </div>
            </div>

            {/* Onboarding buttons */}
            <div className="pt-3 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={onDisconnect}
                className="flex-1 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-200 font-semibold py-2.5 px-4 min-h-[44px] rounded-lg cursor-pointer text-xs uppercase tracking-wider text-center transition-colors"
              >
                Disconnect Profile
              </button>
              <button
                type="button"
                disabled={
                  isSubmitting ||
                  isCheckingUsername ||
                  usernameAvailable !== true ||
                  username.trim().length < 3
                }
                onClick={handleSubmit}
                className="flex-1 bg-brand hover:bg-brand-hover disabled:opacity-50 disabled:hover:bg-brand text-white font-bold py-2.5 px-4 min-h-[44px] rounded-lg cursor-pointer text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-md active:scale-95 select-none transition-colors"
              >
                {isSubmitting ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-white" />
                ) : (
                  "Initialize Pilot Profile"
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
