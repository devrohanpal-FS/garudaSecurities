import React from 'react';
import { useCity } from '../../context/CityContext';
import { useLeadModal } from '../../context/LeadModalContext';
import {
  Shield,
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  ChevronRight,
  ArrowUp,
} from 'lucide-react';

export const Footer = () => {
  const { citiesData, setSelectedCity } = useCity();
  const { openInspectionWithService } = useLeadModal();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white text-slate-900 border-t border-slate-200/90 pt-16 pb-12 relative overflow-hidden shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-200">
          {/* Column 1: Brand & Bio */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-red flex items-center justify-center shadow-md shadow-brand-red/20 text-white">
                <Shield className="w-6 h-6" />
              </div>
              <span className="font-heading font-extrabold text-2xl text-slate-900 tracking-wider">
                GARUDA<span className="text-brand-red">SECURITIES</span>
              </span>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed max-w-md">
              India’s premier enterprise security solutions company. Specializing in 4K CCTV installation, Video Door Phones, 360° Home Security Systems, Smart Home Automation, and Biometrics across Delhi NCR.
            </p>

            <div className="flex items-center gap-4 pt-2">
              <div className="flex items-center gap-1.5 text-xs text-slate-700 font-semibold bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-lg">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>ISO 9001:2015 Certified</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-700 font-semibold bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-lg">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>5-Year Warranty</span>
              </div>
            </div>

            <div className="pt-2">
              <p className="text-xs font-semibold text-slate-600 mb-2">Subscribe to Security Tips & Offers:</p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert('Thank you for subscribing to GarudaSecurities Security Newsletter!');
                }}
                className="flex items-center gap-2 max-w-md"
              >
                <input
                  type="email"
                  required
                  placeholder="Enter your business email"
                  className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 text-xs text-slate-900 placeholder-slate-400 focus:border-brand-red outline-none flex-1 shadow-xs"
                />
                <button
                  type="submit"
                  className="bg-brand-red hover:bg-brand-redHover text-white px-4 py-2 rounded-lg text-xs font-bold font-heading transition-all shadow-sm"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 font-heading border-b border-slate-100 pb-2">
              Core Security Services
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li>
                <a href="#services" className="hover:text-brand-red transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-brand-red" />
                  <span>CCTV Installation</span>
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-brand-red transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-brand-red" />
                  <span>Video Audio Door Phone</span>
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-brand-red transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-brand-red" />
                  <span>Home Security System</span>
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-brand-red transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-brand-red" />
                  <span>Smart Home Integration</span>
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-brand-red transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-brand-red" />
                  <span>Biometric Services</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Coverage Cities */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 font-heading border-b border-slate-100 pb-2">
              Delhi NCR Coverage
            </h4>
            <ul className="space-y-2 text-xs text-slate-600">
              {citiesData.map((city) => (
                <li key={city.id}>
                  <button
                    onClick={() => {
                      setSelectedCity(city);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-brand-red transition-colors text-left flex items-center gap-1.5"
                  >
                    <MapPin className="w-3 h-3 text-brand-red" />
                    <span>{city.name}</span>
                    <span className="text-[10px] text-slate-400">({city.hubs.length} Hubs)</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Hours */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 font-heading border-b border-slate-100 pb-2">
              Contact & Support
            </h4>
            <div className="space-y-3 text-xs text-slate-700">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-red flex-shrink-0 mt-0.5" />
                <span>Plot 42, Corporate Security Hub, Sector 63, Noida, UP 201301</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-red flex-shrink-0" />
                <a href="tel:+919876543210" className="hover:text-brand-red font-semibold text-slate-900">
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-red flex-shrink-0" />
                <a href="mailto:info@garudasecurities.com" className="hover:text-brand-red">
                  info@garudasecurities.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-brand-red flex-shrink-0" />
                <span>Mon - Sun: 24 Hours Support</span>
              </div>
            </div>

            <button
              onClick={() => openInspectionWithService('Footer Light Support Call')}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-2.5 rounded-lg transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <span>Schedule On-Site Inspection</span>
            </button>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 GarudaSecurities India Private Limited. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-800 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-800 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-800 transition-colors">Sitemap</a>
            <button
              onClick={scrollToTop}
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
