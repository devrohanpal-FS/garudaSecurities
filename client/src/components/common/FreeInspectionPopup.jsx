import React from 'react';
import { useLeadModal } from '../../context/LeadModalContext';
import { ContactForm } from '../contact/ContactForm';
import { X, Shield } from 'lucide-react';

export const FreeInspectionPopup = () => {
  const { isInspectionOpen, setIsInspectionOpen, prefilledService } = useLeadModal();

  if (!isInspectionOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative w-full max-w-xl bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-2xl my-8">
        {/* Header Strip */}
        <div className="bg-gradient-to-r from-brand-red to-red-700 p-5 flex items-center justify-between text-white">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h4 className="font-heading font-extrabold text-base text-white">Book Free On-Site Inspection</h4>
              <p className="text-[11px] text-slate-100">GarudaSecurities Doorstep Security Audit</p>
            </div>
          </div>
          <button
            onClick={() => setIsInspectionOpen(false)}
            className="p-1.5 rounded-full bg-white/20 text-white hover:bg-white/30"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 max-h-[80vh] overflow-y-auto bg-slate-50">
          <ContactForm prefilledServiceDefault={prefilledService} />
        </div>
      </div>
    </div>
  );
};
