import React from 'react';
import { useCity } from '../../context/CityContext';
import { useLeadModal } from '../../context/LeadModalContext';
import { BUSINESS_INFO } from '../../data/seoConfig';
import { trackEvent } from '../../utils/analytics';
import { PhoneCall, Calendar, ShieldCheck } from 'lucide-react';

export const CTABanner = () => {
  const { selectedCity } = useCity();
  const { openInspectionWithService } = useLeadModal();

  return (
    <section className="py-16 bg-gradient-to-r from-brand-red via-red-600 to-red-700 text-white relative overflow-hidden shadow-xl">
      {/* Background Decorative Circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center lg:text-left max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-white font-heading">
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
              <span>Same-Day Doorstep Service Available in {selectedCity.name}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white">
              Need CCTV Camera Installation Today?
            </h2>
            <p className="text-slate-100 text-sm sm:text-base">
              Get an instant quote or book a free on-site security inspection with our senior engineer now. Zero obligation!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
            <button
              type="button"
              onClick={() => {
                trackEvent('cta_click', { source: 'cta_banner', city: selectedCity.name });
                openInspectionWithService('CCTV Camera Installation');
              }}
              className="w-full sm:w-auto bg-white hover:bg-slate-100 text-slate-900 px-8 py-4 rounded-xl text-base font-extrabold font-heading shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5 text-brand-red" />
              <span>Book Free Site Inspection</span>
            </button>

            <a
              href={`tel:${BUSINESS_INFO.telephoneRaw}`}
              onClick={() => trackEvent('phone_call_click', { source: 'cta_banner', city: selectedCity.name })}
              className="w-full sm:w-auto bg-slate-900 hover:bg-slate-950 border border-slate-800 text-white px-7 py-4 rounded-xl text-base font-extrabold font-heading transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <PhoneCall className="w-5 h-5 text-brand-red" />
              <span>Call {BUSINESS_INFO.telephone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
