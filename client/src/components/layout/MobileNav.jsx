import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCity } from '../../context/CityContext';
import { useLeadModal } from '../../context/LeadModalContext';
import { BUSINESS_INFO } from '../../data/seoConfig';
import { trackEvent } from '../../utils/analytics';
import { buildWhatsAppHref, getContextualWhatsAppMessage } from '../common/StickyFloatingButtons';
import { X, Phone, MessageSquare, MapPin, ChevronRight } from 'lucide-react';

export const MobileNav = ({ isOpen, onClose }) => {
  const { pathname } = useLocation();
  const { selectedCity, setSelectedCity, citiesData } = useCity();
  const { openInspectionWithService } = useLeadModal();

  if (!isOpen) return null;

  const whatsappHref = buildWhatsAppHref(
    getContextualWhatsAppMessage(pathname, selectedCity.name)
  );

  return (
    <div className="fixed inset-0 z-50 lg:hidden bg-white text-slate-900 flex flex-col justify-between overflow-y-auto">
      <div className="p-6">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
          <Link to="/" onClick={onClose} className="flex items-center">
            <img
              src="/images/logo.png"
              alt="Garuda Security Services"
              width="96"
              height="48"
              className="h-12 w-auto object-contain"
            />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="p-2 rounded-full bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-900"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Location Selector */}
        <div className="mb-6 p-4 rounded-xl bg-slate-50 border border-slate-200">
          <label htmlFor="mobile-city-select" className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 mb-2">
            <MapPin className="w-4 h-4 text-brand-red" />
            Select Service Location
          </label>
          <select
            id="mobile-city-select"
            value={selectedCity.id}
            onChange={(e) => {
              const city = citiesData.find((c) => c.id === e.target.value);
              if (city) setSelectedCity(city);
            }}
            className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-sm text-slate-800 font-medium focus:border-brand-red outline-none shadow-xs"
          >
            {citiesData.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.hubs.slice(0, 2).join(', ')})
              </option>
            ))}
          </select>
        </div>

        {/* Quick Nav Links */}
        <nav aria-label="Mobile navigation" className="space-y-2 font-heading font-semibold text-base text-slate-800">
          <Link to="/services/" onClick={onClose} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-100 transition-all">
            <span>All Security Services</span>
            <ChevronRight className="w-5 h-5 text-brand-red" />
          </Link>
          <Link to="/cctv-installation/" onClick={onClose} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-100 transition-all">
            <span>CCTV Installation</span>
            <ChevronRight className="w-5 h-5 text-brand-red" />
          </Link>
          <Link to="/cctv-repair-maintenance/" onClick={onClose} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-100 transition-all">
            <span>CCTV Repair &amp; Maintenance</span>
            <ChevronRight className="w-5 h-5 text-brand-red" />
          </Link>
          <Link to="/cctv-amc/" onClick={onClose} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-100 transition-all">
            <span>CCTV AMC Services</span>
            <ChevronRight className="w-5 h-5 text-brand-red" />
          </Link>
          <Link to="/audio-video-door-phones/" onClick={onClose} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-100 transition-all">
            <span>Audio &amp; Video Door Phones</span>
            <ChevronRight className="w-5 h-5 text-brand-red" />
          </Link>
          <Link to="/access-control-systems/" onClick={onClose} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-100 transition-all">
            <span>Access Control &amp; Biometrics</span>
            <ChevronRight className="w-5 h-5 text-brand-red" />
          </Link>
          <Link to="/products/" onClick={onClose} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-100 transition-all">
            <span>Products Catalog</span>
            <ChevronRight className="w-5 h-5 text-brand-red" />
          </Link>
          <Link to="/projects/" onClick={onClose} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-100 transition-all">
            <span>Completed Projects</span>
            <ChevronRight className="w-5 h-5 text-brand-red" />
          </Link>
          <Link to="/about/" onClick={onClose} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-100 transition-all">
            <span>About Garuda Security</span>
            <ChevronRight className="w-5 h-5 text-brand-red" />
          </Link>
          <Link to="/blog/" onClick={onClose} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-100 transition-all">
            <span>Buying Guides &amp; Blog</span>
            <ChevronRight className="w-5 h-5 text-brand-red" />
          </Link>
          <Link to="/contact/" onClick={onClose} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-100 transition-all">
            <span>Contact &amp; Map</span>
            <ChevronRight className="w-5 h-5 text-brand-red" />
          </Link>
        </nav>
      </div>

      <div className="p-6 border-t border-slate-200 space-y-3 bg-slate-50">
        <button
          type="button"
          onClick={() => {
            onClose();
            trackEvent('cta_click', { source: 'mobile_nav_book_visit' });
            openInspectionWithService('Mobile Nav Quote');
          }}
          className="w-full bg-brand-red hover:bg-brand-redHover text-white py-3.5 rounded-xl font-bold font-heading text-center shadow-md shadow-brand-red/20 transition-all"
        >
          Book Free Site Inspection
        </button>
        <div className="grid grid-cols-2 gap-3 pt-1">
          <a
            href={`tel:${BUSINESS_INFO.telephoneRaw}`}
            onClick={() => trackEvent('phone_call_click', { source: 'mobile_nav' })}
            className="flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-800 py-3 rounded-xl font-semibold text-sm shadow-xs"
          >
            <Phone className="w-4 h-4 text-brand-red" />
            <span>Call Now</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { source: 'mobile_nav' })}
            className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-semibold text-sm shadow-xs"
          >
            <MessageSquare className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};
