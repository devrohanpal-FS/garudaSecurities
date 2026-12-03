import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useScroll } from '../../hooks/useScroll';
import { useCity } from '../../context/CityContext';
import { useLeadModal } from '../../context/LeadModalContext';
import { BUSINESS_INFO } from '../../data/seoConfig';
import { MegaMenu } from './MegaMenu';
import { MobileNav } from './MobileNav';
import {
  Phone,
  MessageSquare,
  MapPin,
  ChevronDown,
  Menu,
  Sparkles,
  CalendarCheck,
} from 'lucide-react';

export const Header = () => {
  const isScrolled = useScroll(40);
  const { selectedCity, setSelectedCity, citiesData } = useCity();
  const { openInspectionWithService } = useLeadModal();
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);
  const closeTimeoutRef = useRef(null);

  const openMegaMenu = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setIsMegaMenuOpen(true);
  };

  const scheduleCloseMegaMenu = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = setTimeout(() => {
      setIsMegaMenuOpen(false);
      closeTimeoutRef.current = null;
    }, 150);
  };

  const closeMegaMenuImmediately = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setIsMegaMenuOpen(false);
  };

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  return (
    <>
      {/* Backdrop Blur Overlay when MegaMenu is open */}
      {isMegaMenuOpen && (
        <div
          onClick={closeMegaMenuImmediately}
          className="fixed inset-0 bg-slate-950/30 backdrop-blur-md z-30 transition-all duration-300 animate-fade-in"
        />
      )}

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isMegaMenuOpen
            ? 'bg-white/95 backdrop-blur-2xl border-b border-slate-200/90 shadow-md py-4'
            : isScrolled
            ? 'bg-white/90 backdrop-blur-xl border-b border-slate-200/90 shadow-sm py-3'
            : 'bg-white/80 backdrop-blur-md border-b border-slate-100 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center group" aria-label="Garuda Security Services Home">
              <img
                src="/assets%20/images/logo.png"
                alt="Garuda Security Services"
                width="112"
                height="56"
                className="h-12 sm:h-14 w-auto object-contain group-hover:scale-105 transition-transform"
              />
            </Link>

            {/* Clean Light Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {/* Services Mega Menu Toggle */}
              <div
                className="relative py-1"
                onMouseEnter={openMegaMenu}
                onMouseLeave={scheduleCloseMegaMenu}
              >
                <button
                  onClick={() => (isMegaMenuOpen ? closeMegaMenuImmediately() : openMegaMenu())}
                  className={`flex items-center gap-1.5 text-sm font-semibold transition-colors font-heading py-1 ${
                    isMegaMenuOpen ? 'text-brand-red' : 'text-slate-700 hover:text-brand-red'
                  }`}
                >
                  <span>Services (4)</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${isMegaMenuOpen ? 'rotate-180 text-brand-red' : ''}`}
                  />
                </button>
                {/* Hover bridge covering header bottom padding so moving cursor down into MegaMenu does not close it */}
                {isMegaMenuOpen && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full w-48 h-8 z-50" />
                )}
              </div>

              <Link to="/products" className="text-sm font-semibold text-slate-700 hover:text-brand-red font-heading transition-colors">
                Products
              </Link>
              <Link to="/#calculator" className="text-sm font-semibold text-slate-700 hover:text-brand-red font-heading transition-colors flex items-center gap-1">
                <span>Calculator</span>
                <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
              </Link>
              <Link to="/contact" className="text-sm font-semibold text-slate-700 hover:text-brand-red font-heading transition-colors">
                Contact
              </Link>

              {/* City Location Selector */}
              <div className="relative">
                <button
                  onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
                  className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-full transition-all"
                >
                  <MapPin className="w-3.5 h-3.5 text-brand-red" />
                  <span>{selectedCity.name}</span>
                  <ChevronDown className="w-3 h-3 text-slate-500" />
                </button>

                {isCityDropdownOpen && (
                  <div
                    onMouseLeave={() => setIsCityDropdownOpen(false)}
                    className="absolute right-0 top-full mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden py-1 z-50"
                  >
                    <div className="px-3 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                      Service Areas (Delhi NCR)
                    </div>
                    {citiesData.map((city) => (
                      <button
                        key={city.id}
                        onClick={() => {
                          setSelectedCity(city);
                          setIsCityDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 text-xs font-medium transition-colors flex items-center justify-between ${
                          selectedCity.id === city.id
                            ? 'bg-brand-red/10 text-brand-red font-bold'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span>{city.name}</span>
                        {selectedCity.id === city.id && <span className="text-[10px]">Active</span>}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </nav>

            {/* Action CTAs */}
            <div className="flex items-center gap-3">
              {/* Quick Phone Call Pill */}
              <a
                href={`tel:${selectedCity.phone}`}
                className="hidden sm:flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-brand-red bg-slate-100 border border-slate-200 px-3.5 py-2 rounded-full transition-all"
              >
                <Phone className="w-3.5 h-3.5 text-brand-red animate-pulse" />
                <span>{selectedCity.phone}</span>
              </a>

              {/* WhatsApp Link */}
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=Hi%20GarudaSecurities,%20I%20need%20a%20CCTV%20Installation%20quote%20for%20${selectedCity.name}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:flex items-center justify-center w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200 hover:bg-emerald-600 hover:text-white transition-all shadow-xs"
                title="Chat on WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>

              {/* Primary CTA Button */}
              <button
                onClick={() => openInspectionWithService('Light Header CTA')}
                className="relative group overflow-hidden rounded-xl bg-brand-red hover:bg-brand-redHover text-white px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold font-heading shadow-md shadow-brand-red/20 transition-all flex items-center gap-2"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book Site Visit</span>
              </button>

              {/* Mobile Nav Toggle */}
              <button
                onClick={() => setIsMobileNavOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden p-2 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* MegaMenu Dropdown at top-full of Header */}
        {isMegaMenuOpen && (
          <div
            onMouseEnter={openMegaMenu}
            onMouseLeave={scheduleCloseMegaMenu}
          >
            <MegaMenu onClose={closeMegaMenuImmediately} />
          </div>
        )}
      </header>

      <MobileNav isOpen={isMobileNavOpen} onClose={() => setIsMobileNavOpen(false)} />
    </>
  );
};
