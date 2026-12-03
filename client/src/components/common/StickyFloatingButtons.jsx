import React from 'react';
import { useCity } from '../../context/CityContext';
import { useLeadModal } from '../../context/LeadModalContext';
import { BUSINESS_INFO } from '../../data/seoConfig';
import { trackEvent } from '../../utils/analytics';
import { Phone, MessageSquare, Calendar } from 'lucide-react';

export const StickyFloatingButtons = () => {
  const { selectedCity } = useCity();
  const { openInspectionWithService } = useLeadModal();

  return (
    <>
      {/* Floating Side Action Buttons (Desktop & Tablet) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {/* WhatsApp Floating Button */}
        <a
          href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=Hi%20GarudaSecurities,%20I%20need%20a%20CCTV%20Installation%20quote%20for%20${selectedCity.name}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', { source: 'floating_button', city: selectedCity.name })}
          aria-label="Chat on WhatsApp"
          className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-all border-2 border-white/20 group"
          title="Chat on WhatsApp"
        >
          <MessageSquare className="w-6 h-6 fill-white" />
          <span className="absolute right-full mr-3 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all pointer-events-none">
            WhatsApp Instant Quote
          </span>
        </a>

        {/* Direct Call Floating Button */}
        <a
          href={`tel:${selectedCity.phone}`}
          onClick={() => trackEvent('phone_call_click', { source: 'floating_button', city: selectedCity.name })}
          aria-label="Call Senior Security Engineer"
          className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-brand-red hover:bg-brand-redHover text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-all border-2 border-white/20 group animate-pulse"
          title="Call Senior Security Engineer"
        >
          <Phone className="w-6 h-6" />
          <span className="absolute right-full mr-3 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all pointer-events-none">
            Call {selectedCity.phone}
          </span>
        </a>
      </div>

      {/* Sticky Mobile Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-slate-950/95 backdrop-blur-xl border-t border-slate-800 p-2.5 flex items-center gap-2 shadow-2xl">
        <a
          href={`tel:${selectedCity.phone}`}
          className="flex-1 bg-slate-900 border border-slate-800 text-white py-2.5 rounded-xl font-bold font-heading text-xs text-center flex items-center justify-center gap-1.5"
        >
          <Phone className="w-4 h-4 text-brand-red" />
          <span>Call Expert</span>
        </a>

        <button
          onClick={() => openInspectionWithService('Mobile Sticky Bar')}
          className="flex-1 bg-brand-red text-white py-2.5 rounded-xl font-bold font-heading text-xs text-center flex items-center justify-center gap-1.5 shadow-lg shadow-brand-red/30"
        >
          <Calendar className="w-4 h-4" />
          <span>Book Site Visit</span>
        </button>
      </div>
    </>
  );
};
