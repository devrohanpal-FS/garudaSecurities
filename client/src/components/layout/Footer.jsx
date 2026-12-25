import React from 'react';
import { Link } from 'react-router-dom';
import { useLeadModal } from '../../context/LeadModalContext';
import { SEO_LOCATIONS, BUSINESS_INFO } from '../../data/seoConfig';
import { trackEvent } from '../../utils/analytics';
import { buildWhatsAppHref } from '../common/StickyFloatingButtons';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  CheckCircle2,
  ChevronRight,
  ArrowUp,
} from 'lucide-react';

export const Footer = () => {
  const { openInspectionWithService } = useLeadModal();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappHref = buildWhatsAppHref(
    'Hello Garuda Security Services,\nI am interested in your CCTV/security solutions.\nPlease contact me regarding pricing and installation.'
  );

  return (
    <footer className="bg-white text-slate-900 border-t border-slate-200/90 pt-16 pb-20 lg:pb-12 relative overflow-hidden shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-200">
          {/* Column 1: Brand & Bio */}
          <div className="lg:col-span-2 space-y-5">
            <Link to="/" className="inline-flex items-center" aria-label="Garuda Security Services Home">
              <img
                src="/images/logo.png"
                alt="Garuda Security Services"
                width="112"
                height="56"
                loading="lazy"
                decoding="async"
                className="h-14 w-auto object-contain"
              />
            </Link>

            <p className="text-slate-600 text-sm leading-relaxed max-w-md">
              Founded by <strong>{BUSINESS_INFO.founder}</strong> with <strong>{BUSINESS_INFO.experienceYears}</strong> of hands-on experience, {BUSINESS_INFO.name} provides 4K CCTV installation, CCTV repair &amp; AMC, audio/video door phones, access control, biometrics, and commercial surveillance across Delhi NCR.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="flex items-center gap-1.5 text-xs text-slate-700 font-semibold bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-lg">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{BUSINESS_INFO.experienceYears} Experience</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-700 font-semibold bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-lg">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>1-Year Warranty</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/contact/"
                className="bg-brand-red hover:bg-brand-redHover text-white px-4 py-2.5 rounded-lg text-xs font-bold font-heading transition-all shadow-sm"
              >
                Request Site Survey
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { source: 'footer_cta_pill' })}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-lg text-xs font-bold font-heading transition-all shadow-sm inline-flex items-center gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp Quote</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 font-heading border-b border-slate-100 pb-2">
              Security Services
            </h3>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <Link to="/services/" className="hover:text-brand-red transition-colors flex items-center gap-1.5 font-semibold text-slate-800">
                  <ChevronRight className="w-3 h-3 text-brand-red" />
                  <span>All Security Services</span>
                </Link>
              </li>
              <li>
                <Link to="/cctv-installation/" className="hover:text-brand-red transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-brand-red" />
                  <span>CCTV Installation</span>
                </Link>
              </li>
              <li>
                <Link to="/cctv-repair-maintenance/" className="hover:text-brand-red transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-brand-red" />
                  <span>CCTV Repair &amp; Maintenance</span>
                </Link>
              </li>
              <li>
                <Link to="/cctv-amc/" className="hover:text-brand-red transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-brand-red" />
                  <span>CCTV AMC Services</span>
                </Link>
              </li>
              <li>
                <Link to="/audio-video-door-phones/" className="hover:text-brand-red transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-brand-red" />
                  <span>Audio &amp; Video Door Phones</span>
                </Link>
              </li>
              <li>
                <Link to="/access-control-systems/" className="hover:text-brand-red transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-brand-red" />
                  <span>Access Control Systems</span>
                </Link>
              </li>
              <li>
                <Link to="/biometric-attendance-systems/" className="hover:text-brand-red transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-brand-red" />
                  <span>Biometric Attendance</span>
                </Link>
              </li>
              <li>
                <Link to="/commercial-cctv-solutions/" className="hover:text-brand-red transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-brand-red" />
                  <span>Commercial CCTV</span>
                </Link>
              </li>
              <li>
                <Link to="/warehouse-cctv-installation/" className="hover:text-brand-red transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-brand-red" />
                  <span>Warehouse CCTV</span>
                </Link>
              </li>
              <li>
                <Link to="/industrial-cctv-solutions/" className="hover:text-brand-red transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-brand-red" />
                  <span>Industrial Surveillance</span>
                </Link>
              </li>
              <li>
                <Link to="/housing-society-cctv-solutions/" className="hover:text-brand-red transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-brand-red" />
                  <span>Housing Society CCTV</span>
                </Link>
              </li>
              <li>
                <Link to="/smart-home-integration/" className="hover:text-brand-red transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-brand-red" />
                  <span>Smart Home Integration</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Coverage Cities & Company */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 font-heading border-b border-slate-100 pb-2">
              Delhi NCR &amp; Company
            </h3>
            <ul className="space-y-2 text-xs text-slate-600">
              {SEO_LOCATIONS.map((loc) => (
                <li key={loc.id}>
                  <Link
                    to={loc.path}
                    className="hover:text-brand-red transition-colors text-left flex items-center gap-1.5"
                  >
                    <MapPin className="w-3 h-3 text-brand-red" />
                    <span>CCTV in {loc.cityName}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/about/" className="hover:text-brand-red transition-colors flex items-center gap-1.5 pt-1 font-semibold">
                  <ChevronRight className="w-3 h-3 text-brand-red" />
                  <span>About Us</span>
                </Link>
              </li>
              <li>
                <Link to="/products/" className="hover:text-brand-red transition-colors flex items-center gap-1.5 font-semibold">
                  <ChevronRight className="w-3 h-3 text-brand-red" />
                  <span>Products Catalog</span>
                </Link>
              </li>
              <li>
                <Link to="/projects/" className="hover:text-brand-red transition-colors flex items-center gap-1.5 font-semibold">
                  <ChevronRight className="w-3 h-3 text-brand-red" />
                  <span>Completed Projects</span>
                </Link>
              </li>
              <li>
                <Link to="/blog/" className="hover:text-brand-red transition-colors flex items-center gap-1.5 font-semibold">
                  <ChevronRight className="w-3 h-3 text-brand-red" />
                  <span>Buying Guides</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Hours */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 font-heading border-b border-slate-100 pb-2">
              Contact &amp; Support
            </h3>
            <div className="space-y-3 text-xs text-slate-700">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-red flex-shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-red flex-shrink-0" />
                <a
                  href={`tel:${BUSINESS_INFO.telephoneRaw}`}
                  onClick={() => trackEvent('phone_call_click', { source: 'footer' })}
                  className="hover:text-brand-red font-semibold text-slate-900"
                >
                  {BUSINESS_INFO.telephone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { source: 'footer_link' })}
                  className="hover:text-emerald-700 font-semibold text-slate-900"
                >
                  WhatsApp: {BUSINESS_INFO.whatsappDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-red flex-shrink-0" />
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  onClick={() => trackEvent('email_click', { source: 'footer' })}
                  className="hover:text-brand-red break-all"
                >
                  {BUSINESS_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-brand-red flex-shrink-0" />
                <span>{BUSINESS_INFO.workingHoursDisplay}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                trackEvent('cta_click', { source: 'footer_schedule_inspection' });
                openInspectionWithService('Footer Support Call');
              }}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-2.5 rounded-lg transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <span>Schedule On-Site Inspection</span>
            </button>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. Founded by {BUSINESS_INFO.founder}. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy/" className="hover:text-slate-800 transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service/" className="hover:text-slate-800 transition-colors">Terms of Service</Link>
            <a href="/sitemap.xml" className="hover:text-slate-800 transition-colors">Sitemap</a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="p-2 rounded-full bg-slate-100 border border-slate-200 text-slate-600 hover:text-brand-red hover:bg-slate-200 transition-all"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
