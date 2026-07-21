import React from 'react';
import { useExitIntent } from '../../hooks/useExitIntent';
import { useLeadModal } from '../../context/LeadModalContext';
import { X, Gift, ArrowRight } from 'lucide-react';

export const ExitIntentModal = () => {
  const { isExitIntentOpen, setIsExitIntentOpen, openInspectionWithService } = useLeadModal();

  useExitIntent(() => {
    setIsExitIntentOpen(true);
  });

  if (!isExitIntentOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-lg bg-white border-2 border-brand-red/40 rounded-3xl p-6 sm:p-8 text-center space-y-5 shadow-2xl animate-fade-in text-slate-900">
        <button
          onClick={() => setIsExitIntentOpen(false)}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-16 h-16 rounded-full bg-red-100 text-brand-red border border-red-200 flex items-center justify-center mx-auto shadow-md">
          <Gift className="w-8 h-8 animate-bounce" />
        </div>

        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-red font-heading">
            Wait! Before You Leave...
          </span>
          <h3 className="text-2xl font-extrabold font-heading text-slate-900 mt-1">
            Claim Free Security Camera Consultation & Site Survey
          </h3>
          <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">
            Get 10% OFF on 4K CCTV Camera Bundles + Free Installation Hard Drive Cable Package today!
          </p>
        </div>

        <div className="pt-2 space-y-3">
          <button
            onClick={() => {
              setIsExitIntentOpen(false);
              openInspectionWithService('Exit Intent Discount Offer');
            }}
            className="w-full bg-brand-red hover:bg-brand-redHover text-white py-3.5 rounded-xl font-extrabold font-heading text-sm shadow-md shadow-brand-red/20 transition-all flex items-center justify-center gap-2"
          >
            <span>Claim My Free Survey & Discount</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsExitIntentOpen(false)}
            className="text-xs text-slate-400 hover:text-slate-600 font-medium"
          >
            No thanks, I'll pay full price later
          </button>
        </div>
      </div>
    </div>
  );
};
