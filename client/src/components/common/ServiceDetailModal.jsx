import React from 'react';
import { useLeadModal } from '../../context/LeadModalContext';
import { X, CheckCircle2, ChevronRight } from 'lucide-react';

export const ServiceDetailModal = () => {
  const { activeServiceModal, setActiveServiceModal, openInspectionWithService } = useLeadModal();

  if (!activeServiceModal) return null;

  const service = activeServiceModal;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-2xl my-8 text-slate-900">
        <button
          onClick={() => setActiveServiceModal(null)}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 border border-slate-200 text-slate-600 hover:text-slate-900 shadow-sm"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative h-64 overflow-hidden bg-slate-100">
          <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-6">
            <span className="text-xs font-bold text-brand-red uppercase tracking-wider bg-white/95 px-3 py-1 rounded-md font-heading border border-slate-200 shadow-xs">
              {service.category}
            </span>
            <h3 className="text-2xl font-extrabold font-heading text-white mt-1">{service.title}</h3>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{service.fullDescription}</p>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-red font-heading">
              Technical Capabilities & Specs:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {service.features.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-slate-800 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-red font-heading">
              Key Business Benefits:
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {service.benefits.map((b, bIdx) => (
                <li key={bIdx} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-red" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-slate-500 block font-heading">Warranty Protection</span>
            <span className="text-xs font-semibold text-emerald-700">1-Year On-Site Included</span>
          </div>
          <button
            onClick={() => {
              const sTitle = service.title;
              setActiveServiceModal(null);
              openInspectionWithService(sTitle);
            }}
            className="bg-brand-red hover:bg-brand-redHover text-white px-6 py-3 rounded-xl font-bold font-heading text-xs shadow-md transition-all flex items-center gap-2"
          >
            <span>Book Installation For This Service</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
