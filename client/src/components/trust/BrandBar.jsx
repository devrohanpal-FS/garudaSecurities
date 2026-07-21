import React from 'react';
import { brandsData } from '../../data/brandsData';
import { ShieldCheck } from 'lucide-react';

export const BrandBar = () => {
  const marqueeBrands = [...brandsData, ...brandsData];

  return (
    <section className="bg-slate-100 border-y border-slate-200/80 py-8 text-slate-900 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
        <div className="flex items-center justify-between text-xs text-slate-600 uppercase tracking-widest font-semibold font-heading">
          <div className="flex items-center gap-2 text-brand-red">
            <ShieldCheck className="w-4 h-4" />
            <span>Authorized Enterprise Partners & Stockists</span>
          </div>
          <span className="hidden sm:inline">100% Genuine OEM Hardware Guarantee</span>
        </div>
      </div>

      {/* Infinite Marquee Container */}
      <div className="relative w-full flex overflow-x-hidden">
        {/* Gradient Fades on Edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-100 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-100 to-transparent z-10 pointer-events-none" />

        <div className="flex gap-8 items-center animate-marquee whitespace-nowrap py-2">
          {marqueeBrands.map((brand, idx) => (
            <div
              key={`${brand.id}-${idx}`}
              className="inline-flex items-center gap-3 bg-white border border-slate-200 px-5 py-3 rounded-xl hover:border-brand-red transition-all cursor-pointer group flex-shrink-0 shadow-xs hover:shadow-md"
            >
              <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-xs text-brand-red group-hover:bg-brand-red group-hover:text-white transition-colors">
                {brand.name.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <span className="font-heading font-bold text-sm text-slate-800 group-hover:text-brand-red transition-colors">
                  {brand.name}
                </span>
                <span className="block text-[10px] text-slate-500 font-medium">
                  {brand.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
