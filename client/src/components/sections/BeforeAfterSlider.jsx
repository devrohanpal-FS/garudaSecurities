import React, { useState } from 'react';
import { Sparkles, CheckCircle, XCircle } from 'lucide-react';

export const BeforeAfterSlider = () => {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleSliderChange = (e) => {
    setSliderPosition(e.target.value);
  };

  return (
    <section className="py-20 bg-slate-50 text-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-red font-heading">
            Quality Transformation Standard
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 mt-2">
            Messy Local Wiring vs. GarudaSecurities Precision
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3">
            Drag the interactive slider below to see how our certified engineers transform messy, hazardous wire tangles into neat, labeled, conduit-protected systems.
          </p>
        </div>

        {/* Interactive Comparison Frame - Light Theme */}
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden border-2 border-slate-200 bg-slate-100 aspect-video shadow-xl select-none">
            {/* After Image (GarudaSecurities Clean Wiring) - Bottom Layer */}
            <div className="absolute inset-0 w-full h-full">
              <img
                src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80"
                alt="Garuda Security Services clean labeled conduit CCTV server cabling"
                width="1200"
                height="675"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-emerald-600/95 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-extrabold text-white flex items-center gap-2 shadow-lg font-heading">
                <CheckCircle className="w-4 h-4" />
                <span>AFTER: GarudaSecurities Certified Conduit Setup</span>
              </div>
            </div>

            {/* Before Image (Messy Unorganized Wiring) - Top Layer Clipped */}
            <div
              className="absolute inset-0 h-full overflow-hidden border-r-2 border-brand-red"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src="https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80"
                alt="Unorganized loose CCTV cabling before conduit installation"
                width="1200"
                height="675"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover filter contrast-125 brightness-90 max-w-none"
                style={{ width: '100%' }}
              />
              <div className="absolute top-4 left-4 bg-red-600/95 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-extrabold text-white flex items-center gap-2 shadow-lg font-heading">
                <XCircle className="w-4 h-4" />
                <span>BEFORE: Messy Unlabeled Wire Tangle</span>
              </div>
            </div>

            {/* Slider Drag Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-brand-red cursor-ew-resize z-20 pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -left-4 -translate-y-1/2 w-9 h-9 rounded-full bg-brand-red border-2 border-white text-white flex items-center justify-center shadow-xl">
                <span className="text-xs font-bold font-mono">↔</span>
              </div>
            </div>

            {/* Hidden Input Range for Dragging */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPosition}
              onChange={handleSliderChange}
              aria-label="Compare unorganized loose CCTV wiring with clean conduit installation"
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
            />
          </div>

          <div className="mt-4 text-center text-xs text-slate-500 flex items-center justify-center gap-2 font-medium">
            <Sparkles className="w-4 h-4 text-brand-red" />
            <span>Slide left and right to inspect cable management quality</span>
          </div>
        </div>
      </div>
    </section>
  );
};
