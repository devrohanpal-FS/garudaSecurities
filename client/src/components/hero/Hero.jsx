import React from 'react';
import { useCity } from '../../context/CityContext';
import { useLeadModal } from '../../context/LeadModalContext';
import { FloatingCards } from './FloatingCards';
import { BUSINESS_INFO } from '../../data/seoConfig';
import { trackEvent } from '../../utils/analytics';
import {
  ShieldCheck,
  PhoneCall,
  Calendar,
  CheckCircle,
  Camera,
  ArrowRight,
} from 'lucide-react';

export const Hero = () => {
  const { selectedCity } = useCity();
  const { openInspectionWithService } = useLeadModal();

  return (
    <section className="relative min-h-screen bg-slate-50 text-slate-900 flex items-center pt-28 pb-16 overflow-hidden">
      {/* Ambient Subtle Background (removed duplicate background image request for faster LCP) */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-slate-50 via-white to-red-50/40 pointer-events-none" />

      {/* Ambient Radial Gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Hero Column: Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Trust Pill */}
            <div className="inline-flex items-center gap-2 bg-white border border-slate-200 shadow-xs backdrop-blur-xl px-4 py-2 rounded-full text-xs font-semibold text-slate-700">
              <span className="flex h-2 w-2 rounded-full bg-brand-red animate-ping" />
              <span className="text-brand-red font-bold">8+ Years Delhi NCR Experience</span>
              <span className="text-slate-300">•</span>
              <span>Serving {selectedCity.name} NCR</span>
            </div>

            {/* Main Title */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-heading tracking-tight leading-none text-slate-900">
              CCTV Installation Services in{' '}
              <span className="text-gradient-red block mt-2">Delhi NCR</span>
            </h1>

            {/* Description */}
            <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Complete CCTV camera installation, repair, AMC, audio/video door phones, access control, and biometric attendance systems for homes, offices, warehouses, and societies across Delhi NCR.
            </p>

            {/* Bullet Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 max-w-xl mx-auto lg:mx-0 text-xs sm:text-sm font-semibold text-slate-700">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>1-Year Warranty</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Same-Day Site Visit</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Original OEM Gear</span>
              </div>
            </div>

            {/* Hero CTAs */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={() => {
                  trackEvent('cta_click', { source: 'hero_book_visit' });
                  openInspectionWithService('CCTV Camera Installation');
                }}
                className="w-full sm:w-auto bg-brand-red hover:bg-brand-redHover text-white px-8 py-4 rounded-xl text-base font-bold font-heading shadow-xl shadow-brand-red/25 hover:scale-[1.02] transition-all flex items-center justify-center gap-3 group"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Free Site Visit</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href={`tel:${BUSINESS_INFO.telephoneRaw}`}
                onClick={() => trackEvent('phone_call_click', { source: 'hero' })}
                className="w-full sm:w-auto bg-white hover:bg-slate-100 border border-slate-300 text-slate-900 px-7 py-4 rounded-xl text-base font-bold font-heading transition-all shadow-sm flex items-center justify-center gap-3"
              >
                <PhoneCall className="w-5 h-5 text-brand-red" />
                <span>Call {BUSINESS_INFO.telephone}</span>
              </a>
            </div>

            {/* Client Counter Strip */}
            <div className="pt-6 border-t border-slate-200/80 flex items-center justify-center lg:justify-start gap-6 text-xs text-slate-600">
              <div className="flex -space-x-2 overflow-hidden">
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover object-top shadow-xs" width="32" height="32" loading="eager" decoding="async" src="/images/testimonials/client-1.jpg" alt="Residential and commercial CCTV client in Delhi NCR" />
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover object-top shadow-xs" width="32" height="32" loading="eager" decoding="async" src="/images/testimonials/client-2.jpg" alt="Homeowner CCTV installation client in South Delhi" />
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover object-top shadow-xs" width="32" height="32" loading="eager" decoding="async" src="/images/testimonials/client-3.jpg" alt="Healthcare facility security client in Noida" />
              </div>
              <div>
                <p className="font-bold text-slate-900 text-sm">5,000+ Completed Projects</p>
                <p className="text-slate-500">Across Delhi, Noida, Gurgaon, Ghaziabad & Faridabad</p>
              </div>
            </div>
          </div>

          {/* Right Hero Column: Animated Camera Graphic & Floating Cards */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Card Container Frame */}
              <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-white/90 backdrop-blur-2xl p-4 sm:p-6 shadow-2xl">
                <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-square rounded-2xl overflow-hidden border border-slate-200">
                  <img
                    src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1000&q=80"
                    alt="4K IP CCTV surveillance camera installation by Garuda Security Services"
                    width="1000"
                    height="750"
                    loading="eager"
                    fetchpriority="high"
                    decoding="async"
                    className="w-full h-full object-cover filter brightness-95 contrast-105"
                  />
                  {/* Camera Scanning Laser Beam Animation Overlay */}
                  <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-brand-red to-transparent animate-pulse top-1/3 shadow-[0_0_15px_#E11D22]" />

                  {/* Camera HUD Interface overlay */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-200 text-[11px] font-mono text-emerald-600 flex items-center gap-2 shadow-sm font-bold">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    LIVE 4K FEED • 60 FPS
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3 rounded-xl border border-slate-200 flex items-center justify-between text-xs text-slate-900 shadow-md">
                    <div className="flex items-center gap-2">
                      <Camera className="w-4 h-4 text-brand-red" />
                      <span className="font-bold">AcuSense AI Motion Active</span>
                    </div>
                    <span className="text-slate-500 text-[10px]">Zero False Alerts</span>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <FloatingCards />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
