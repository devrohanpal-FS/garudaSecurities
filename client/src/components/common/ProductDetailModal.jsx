import React from 'react';
import { useLeadModal } from '../../context/LeadModalContext';
import { X, CheckCircle2, ChevronRight, FileText } from 'lucide-react';

export const ProductDetailModal = () => {
  const { activeProductModal, setActiveProductModal, openInspectionWithService } = useLeadModal();

  if (!activeProductModal) return null;

  const product = activeProductModal;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-2xl my-8 text-slate-900">
        <button
          onClick={() => setActiveProductModal(null)}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 border border-slate-200 text-slate-600 hover:text-slate-900 shadow-sm"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative h-64 overflow-hidden bg-slate-100">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-6">
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wider bg-white/95 px-3 py-1 rounded-md font-heading border border-slate-200 shadow-xs">
              {product.brand} • {product.category}
            </span>
            <h3 className="text-2xl font-extrabold font-heading text-white mt-1">{product.name}</h3>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{product.description}</p>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-red font-heading flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-brand-red" />
              <span>Full Datasheet Specifications:</span>
            </h4>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2 text-xs">
              {product.specs.map((spec, sIdx) => (
                <div key={sIdx} className="flex justify-between border-b border-slate-200/80 pb-2 last:border-0 last:pb-0">
                  <span className="text-slate-500">{spec.key}</span>
                  <span className="font-bold text-slate-900">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-red font-heading">
              Hardware Highlights & Features:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {product.features.map((feat, fIdx) => (
                <div key={fIdx} className="flex items-center gap-2 text-xs font-semibold text-slate-800 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4">
          <span className="text-xs font-bold text-emerald-700">In Stock • 100% Genuine OEM Seal</span>
          <button
            onClick={() => {
              const pName = product.name;
              setActiveProductModal(null);
              openInspectionWithService(`Product Order: ${pName}`);
            }}
            className="bg-brand-red hover:bg-brand-redHover text-white px-6 py-3 rounded-xl font-bold font-heading text-xs shadow-md transition-all flex items-center gap-2"
          >
            <span>Request Product Price & Installation</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
