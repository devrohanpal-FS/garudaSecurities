import React from 'react';
import { useLocation } from 'react-router-dom';
import { useCity } from '../../context/CityContext';
import { useLeadModal } from '../../context/LeadModalContext';
import { BUSINESS_INFO, SEO_SERVICES, SEO_LOCATIONS } from '../../data/seoConfig';
import { trackEvent } from '../../utils/analytics';
import { Phone, MessageSquare, Calendar } from 'lucide-react';

export const buildWhatsAppHref = (message) =>
  `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const getContextualWhatsAppMessage = (pathname, cityName) => {
  const normalized = pathname === '/' ? '/' : `/${pathname.replace(/^\/+|\/+$/g, '')}/`;

  const matchedService = SEO_SERVICES.find((s) => s.path === normalized);
  if (matchedService) {
    return `Hello Garuda Security Services,\nI am interested in ${matchedService.title} in ${cityName}.\nPlease contact me regarding pricing and installation.`;
  }

  const matchedLocation = SEO_LOCATIONS.find((l) => l.path === normalized);
  if (matchedLocation) {
    return `Hello Garuda Security Services,\nI am looking for CCTV and security solutions in ${matchedLocation.cityName}.\nPlease share details and availability for a site visit.`;
  }

  return 'Hello Garuda Security Services,\nI am interested in your CCTV/security solutions.\nPlease contact me regarding pricing and installation.';
};

export const StickyFloatingButtons = () => {
  const { pathname } = useLocation();
  const { selectedCity } = useCity();
  const { openInspectionWithService } = useLeadModal();

  const whatsappHref = buildWhatsAppHref(
    getContextualWhatsAppMessage(pathname, selectedCity.name)
  );

  return (
    <>
      {/* Floating Side Action Buttons - Positioned cleanly above mobile sticky bar on < lg */}
      <div className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-40 flex flex-col gap-3">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent('whatsapp_click', {
              source: 'floating_button',
              page: pathname,
              city: selectedCity.name,
            })
          }
          aria-label="Chat with Garuda Security Services on WhatsApp"
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-2xl hover:scale-105 transition-all border-2 border-white/30 group relative"
          title="Chat on WhatsApp (+91 87662 69731)"
        >
          <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6" />
          <span className="hidden lg:block absolute right-full mr-3 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all pointer-events-none">
            WhatsApp Enquiry
          </span>
        </a>

        <a
          href={`tel:${BUSINESS_INFO.telephoneRaw}`}
          onClick={() =>
            trackEvent('phone_call_click', {
              source: 'floating_button',
              page: pathname,
              city: selectedCity.name,
            })
          }
          aria-label={`Call Garuda Security Services at ${BUSINESS_INFO.telephone}`}
          className="hidden lg:flex w-14 h-14 rounded-full bg-brand-red hover:bg-brand-redHover text-white items-center justify-center shadow-2xl hover:scale-105 transition-all border-2 border-white/30 group relative"
          title={`Call ${BUSINESS_INFO.telephone}`}
        >
          <Phone className="w-6 h-6" />
          <span className="absolute right-full mr-3 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all pointer-events-none">
            Call {BUSINESS_INFO.telephone}
          </span>
        </a>
      </div>

      {/* Sticky Mobile Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-slate-950/95 backdrop-blur-xl border-t border-slate-800 p-2.5 flex items-center gap-2 shadow-2xl">
        <a
          href={`tel:${BUSINESS_INFO.telephoneRaw}`}
          onClick={() =>
            trackEvent('phone_call_click', {
              source: 'mobile_sticky_bar',
              page: pathname,
              city: selectedCity.name,
            })
          }
          className="flex-1 bg-slate-900 border border-slate-800 text-white py-2.5 rounded-xl font-bold font-heading text-xs text-center flex items-center justify-center gap-1.5"
        >
          <Phone className="w-4 h-4 text-brand-red" />
          <span>Call Now</span>
        </a>

        <button
          type="button"
          onClick={() => {
            trackEvent('cta_click', { source: 'mobile_sticky_bar', page: pathname });
            openInspectionWithService('Mobile Sticky Bar');
          }}
          className="flex-1 bg-brand-red text-white py-2.5 rounded-xl font-bold font-heading text-xs text-center flex items-center justify-center gap-1.5 shadow-lg shadow-brand-red/30"
        >
          <Calendar className="w-4 h-4" />
          <span>Book Site Visit</span>
        </button>
      </div>
    </>
  );
};
