import React from 'react';
import { Star, ShieldCheck, Clock } from 'lucide-react';

export const FloatingCards = () => {
  return (
    <>
      {/* Floating Card 1: Rating */}
      <div className="absolute -top-4 -left-4 sm:top-6 sm:-left-6 bg-white/95 backdrop-blur-xl border border-slate-200 p-3.5 sm:p-4 rounded-2xl shadow-xl animate-float z-20 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-200 flex items-center justify-center text-amber-500">
          <Star className="w-5 h-5 fill-amber-500 text-amber-500" />
        </div>
        <div>
          <div className="flex items-center gap-1">
            <span className="font-heading font-extrabold text-sm text-slate-900">4.9 / 5.0</span>
            <div className="flex text-amber-500">
              {'★'.repeat(5)}
            </div>
          </div>
          <p className="text-[11px] text-slate-500 font-medium">1,240+ Verified Reviews</p>
        </div>
      </div>

      {/* Floating Card 2: 24/7 Support */}
      <div className="absolute bottom-6 -left-4 sm:bottom-10 sm:-left-8 bg-white/95 backdrop-blur-xl border border-slate-200 p-3.5 sm:p-4 rounded-2xl shadow-xl animate-float [animation-delay:2s] z-20 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-red-100 border border-red-200 flex items-center justify-center text-brand-red">
          <Clock className="w-5 h-5" />
        </div>
        <div>
          <span className="font-heading font-bold text-xs text-slate-900 block">24x7 Emergency Response</span>
          <p className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            2-Hour Doorstep Technician
          </p>
        </div>
      </div>

      {/* Floating Card 3: 1-Year Warranty */}
      <div className="absolute top-1/2 -right-4 sm:-right-6 -translate-y-1/2 bg-white/95 backdrop-blur-xl border border-slate-200 p-3.5 sm:p-4 rounded-2xl shadow-xl animate-float [animation-delay:4s] z-20 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-600">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div>
          <span className="font-heading font-extrabold text-xs text-slate-900 block">1-Year Warranty</span>
          <p className="text-[10px] text-slate-500 font-medium">On-Site Replacement Included</p>
        </div>
      </div>
    </>
  );
};
