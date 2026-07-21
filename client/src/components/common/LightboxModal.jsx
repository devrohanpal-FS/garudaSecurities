import React from 'react';
import { useLeadModal } from '../../context/LeadModalContext';
import { X } from 'lucide-react';

export const LightboxModal = () => {
  const { lightboxImage, setLightboxImage } = useLeadModal();

  if (!lightboxImage) return null;

  return (
    <div
      onClick={() => setLightboxImage(null)}
      className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
    >
      <div className="relative max-w-5xl max-h-[90vh] overflow-hidden rounded-2xl border border-slate-800 shadow-2xl">
        <button
          onClick={() => setLightboxImage(null)}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-950/80 text-white hover:bg-brand-red transition-all"
        >
          <X className="w-6 h-6" />
        </button>
        <img src={lightboxImage} alt="Project Preview" className="w-full h-full object-contain max-h-[85vh]" />
      </div>
    </div>
  );
};
