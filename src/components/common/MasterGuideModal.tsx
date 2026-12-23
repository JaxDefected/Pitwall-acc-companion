import React, { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { BookOpen, X } from "lucide-react";
import { dbFetchGuide } from "../../firebase";

interface MasterGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DEFAULT_GUIDE = `
# ASSETTO CORSA COMPETIZIONE (ACC) MASTER TROUBLESHOOTING GUIDE

## SECTION 1: TYRES & TEMPERATURES
- **Optimal dry slick hot tyre pressures**: **26.0 PSI - 27.0 PSI** (Aim for 26.8 PSI Hot). NEVER target a cold starting pressure of ~26.8 PSI! Cold starting pressures are dialed in typical ranges of 23.0 PSI - 24.5 PSI depending on air/track temps.
- **Optimal wet hot tyre pressures**: **29.5 PSI - 30.5 PSI** (Aim for 30.0 PSI Hot).
- **Tyre temperatures**: Optimal range is 70°C to 90°C. Lower temperatures cause under-grip; higher temperatures cause rapid wear and sliding.
- **Camber**: Higher negative camber increases lateral cornering grip but increases inner tyre wear and temperature. Max out for qualifying; back off slightly for endurance stints.
- **Toe**: Front Toe-Out (negative) sharpens turn-in; Rear Toe-In (positive) stabilizes corner exit under power.

## SECTION 2: HANDLING & BALANCE SOLUTIONS

### Corner Entry Understeer (Car won't turn in under braking)
1. Move Brake Bias backward (e.g. 54% -> 52%).
2. Soften Front Anti-Roll Bar (ARB) or stiffen Rear ARB.
3. Lower Front Ride Height or raise Rear Ride Height (increases aero rake).
4. Decrease Differential Preload (allows wheels to rotate independently off-throttle).

### Corner Entry Oversteer (Rear snaps under braking)
1. Move Brake Bias forward (e.g. 54% -> 56%).
2. Stiffen Front ARB or soften Rear ARB.
3. Increase Rear Wing or lower Rear Ride Height.
4. Increase Differential Preload (locks axles on off-throttle deceleration).

### Mid-Corner Understeer (Car pushes wide at apex)
1. Soften Front ARB or stiffen Rear ARB.
2. Soften Front Springs / Wheel Rates.
3. Increase Aero Rake (lower front / raise rear).

### Corner Exit Oversteer (Rear slides or spins on throttle)
1. Soften Rear ARB or Rear Wheel Rates (lets outer tyre dig in for traction).
2. Reduce Differential Preload (smoother power delivery).
3. Increase Rear Wing angle.
4. Increase Traction Control (TC1).
5. Soften Rear Rebound Dampers.
`;

export default function MasterGuideModal({ isOpen, onClose }: MasterGuideModalProps) {
  const [guideText, setGuideText] = useState(DEFAULT_GUIDE);

  useEffect(() => {
    if (isOpen) {
      dbFetchGuide()
        .then((text) => {
          if (text) setGuideText(text);
        })
        .catch(() => {});
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="master-guide-title"
    >
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm animate-fade-in" onClick={onClose} aria-hidden="true" />

      <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl max-w-3xl w-full p-5 sm:p-6 shadow-2xl z-10 max-h-[85dvh] overflow-y-auto space-y-4 animate-fade-in text-left font-sans">
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-zinc-800">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-2 bg-red-500/15 text-red-400 rounded-lg shrink-0">
              <BookOpen className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 id="master-guide-title" className="text-sm font-bold uppercase tracking-wider text-zinc-100">
                Master ACC Engineering &amp; Troubleshooting Guide
              </h2>
              <p className="text-xs text-zinc-400">
                Official sim racing chassis dynamics manual
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close troubleshooting guide"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center text-zinc-300 hover:text-white rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="prose prose-invert prose-xs max-w-none font-sans text-zinc-300 leading-relaxed space-y-4">
          <ReactMarkdown>{guideText}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
}
