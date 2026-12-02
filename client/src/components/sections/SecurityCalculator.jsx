import React, { useState } from 'react';
import { useLeadModal } from '../../context/LeadModalContext';
import { CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';

export const SecurityCalculator = () => {
  const { openInspectionWithService } = useLeadModal();

  const [propertyType, setPropertyType] = useState('Home / Flat');
  const [cameraCount, setCameraCount] = useState(4);
  const [storageDays, setStorageDays] = useState(15);
  const [resolution, setResolution] = useState('5MP HD');

  // Interactive Cost Calculation formula estimate
  const baseCostPerCamera = resolution === '4K Ultra HD' ? 3200 : resolution === '5MP HD' ? 2200 : 1600;
  const dvrBaseCost = cameraCount <= 4 ? 3800 : cameraCount <= 8 ? 6500 : cameraCount <= 16 ? 12500 : 24000;
  const hddCost = storageDays <= 15 ? 3200 : storageDays <= 30 ? 5800 : 9500;
  const installationWiring = cameraCount * 900;

  const estimatedMin = Math.round((cameraCount * baseCostPerCamera + dvrBaseCost + hddCost + installationWiring) * 0.95);
  const estimatedMax = Math.round((cameraCount * baseCostPerCamera + dvrBaseCost + hddCost + installationWiring) * 1.1);

  return (
    <section id="calculator" className="py-20 bg-white text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 px-4 py-1.5 rounded-full text-xs font-bold text-amber-700 mb-3">
            <Sparkles className="w-4 h-4 text-amber-600 animate-pulse" />
            <span>Interactive Cost Estimator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900">
            Calculate Your Security System Investment
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Configure your property requirements to get an instant, transparent estimate for cameras, storage, and professional installation.
          </p>
        </div>

        {/* Calculator Frame - Light Theme */}
        <div className="max-w-4xl mx-auto bg-slate-50 border border-slate-200 rounded-3xl overflow-hidden shadow-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Form Controls */}
          <div className="lg:col-span-7 space-y-6">
            {/* Property Type */}
            <div>
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2 font-heading">
                1. Property Type
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['Home / Flat', 'Office / Retail', 'Warehouse / Industry'].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setPropertyType(type)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold font-heading border transition-all ${
                      propertyType === type
                        ? 'bg-brand-red text-white border-brand-red shadow-md shadow-brand-red/20'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Camera Count Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-heading">
                  2. Number of CCTV Cameras
                </label>
                <span className="text-sm font-extrabold text-brand-red font-mono bg-red-50 border border-red-200 px-3 py-1 rounded-lg">
                  {cameraCount} Cameras
                </span>
              </div>
              <input
                type="range"
                min="2"
                max="32"
                value={cameraCount}
                onChange={(e) => setCameraCount(parseInt(e.target.value))}
                className="w-full accent-brand-red bg-slate-200 rounded-lg cursor-pointer h-2"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                <span>2 Cams</span>
                <span>8 Cams</span>
                <span>16 Cams</span>
                <span>32 Cams</span>
              </div>
            </div>

            {/* Resolution Selector */}
            <div>
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2 font-heading">
                3. Camera Video Quality
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['2MP Full HD', '5MP HD', '4K Ultra HD'].map((res) => (
                  <button
                    key={res}
                    type="button"
                    onClick={() => setResolution(res)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold font-heading border transition-all ${
                      resolution === res
                        ? 'bg-brand-red text-white border-brand-red shadow-md shadow-brand-red/20'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {res}
                  </button>
                ))}
              </div>
            </div>

            {/* Storage Days */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider font-heading">
                  4. Recording Backup Storage
                </label>
                <span className="text-xs font-bold text-slate-700 font-mono">
                  {storageDays} Days Recording
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[7, 15, 30].map((days) => (
                  <button
                    key={days}
                    type="button"
                    onClick={() => setStorageDays(days)}
                    className={`py-2 rounded-xl text-xs font-bold font-heading border transition-all ${
                      storageDays === days
                        ? 'bg-slate-200 text-brand-red border-brand-red font-extrabold'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    {days} Days HDD
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Estimated Summary Box */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-sm">
            <div className="border-b border-slate-100 pb-4">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 font-heading">
                Estimated Investment Range
              </span>
              <div className="text-3xl font-extrabold font-heading text-brand-red mt-1">
                ₹{estimatedMin.toLocaleString('en-IN')} - ₹{estimatedMax.toLocaleString('en-IN')}
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Includes cameras, DVR/NVR, HDD, power adapters, cabling & 1-year warranty.
              </p>
            </div>

            <div className="space-y-2 text-xs text-slate-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>{cameraCount}x {resolution} Cameras (Hikvision/CP Plus)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Surveillance HDD ({storageDays} Days Continuous Video)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Smartphone Live App Setup (iOS & Android)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>1-Year Comprehensive On-Site Warranty</span>
              </div>
            </div>

            <button
              onClick={() =>
                openInspectionWithService(
                  `Calculator Quote: ${cameraCount} Cams (${resolution}), ${propertyType}, Est: ₹${estimatedMin}-₹${estimatedMax}`
                )
              }
              className="w-full bg-brand-red hover:bg-brand-redHover text-white py-3.5 rounded-xl text-xs font-extrabold font-heading shadow-md shadow-brand-red/20 transition-all flex items-center justify-center gap-2"
            >
              <span>Lock This Estimated Price</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
