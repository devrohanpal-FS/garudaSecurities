import React from 'react';
import { Link } from 'react-router-dom';
import { servicesData } from '../../data/servicesData';
import { useLeadModal } from '../../context/LeadModalContext';
import { trackEvent } from '../../utils/analytics';
import { Shield, Camera, Lock, Cpu, Fingerprint, ChevronRight } from 'lucide-react';

const serviceIcons = {
  'cctv-installation': Camera,
  'audio-video-door-phones': Lock,
  'smart-home-integration': Cpu,
  'biometric-attendance-systems': Fingerprint,
};

export const MegaMenu = ({ onClose }) => {
  const { openInspectionWithService } = useLeadModal();

  return (
    <div
      className="absolute top-full left-0 right-0 w-full bg-white/95 backdrop-blur-2xl border-b border-slate-200/90 shadow-2xl z-50 text-slate-900 py-8 px-4 sm:px-8 transition-all animate-fade-in"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-200">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-brand-red font-heading">
              Core Expertise
            </span>
            <h3 className="text-lg font-bold text-slate-900 font-heading">
              CCTV, Door Phones, Smart Security &amp; Biometrics
            </h3>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/services/"
              onClick={onClose}
              className="hidden md:inline-flex items-center gap-1 text-xs font-bold font-heading text-slate-700 hover:text-brand-red px-3 py-2 rounded-lg border border-slate-200 bg-slate-50"
            >
              <span>All 12 Services</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => {
                onClose();
                trackEvent('cta_click', { source: 'megamenu_survey' });
                openInspectionWithService('CCTV Camera Installation');
              }}
              className="hidden sm:inline-flex items-center gap-2 bg-brand-red hover:bg-brand-redHover text-white px-4 py-2 rounded-lg text-xs font-bold font-heading transition-all shadow-md"
            >
              <span>Request Free Site Survey</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 4 Core Services Clean Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {servicesData.map((srv) => {
            const Icon = serviceIcons[srv.id] || Shield;
            return (
              <Link
                key={srv.id}
                to={srv.path}
                onClick={onClose}
                className="group cursor-pointer p-4 rounded-2xl bg-slate-50 border border-slate-200 hover:border-brand-red/60 hover:bg-slate-100 transition-all flex flex-col justify-between shadow-sm hover:shadow-md"
              >
                <div className="space-y-2.5">
                  <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-brand-red group-hover:bg-brand-red group-hover:text-white transition-colors shadow-xs">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-heading text-slate-900 group-hover:text-brand-red transition-colors flex items-center justify-between">
                      <span>{srv.title}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-brand-red group-hover:translate-x-0.5 transition-transform" />
                    </h4>
                    <p className="text-[10px] text-slate-600 line-clamp-2 mt-1">{srv.shortDescription}</p>
                  </div>
                </div>
                <div className="pt-3 mt-3 border-t border-slate-200 flex items-center justify-between text-[10px] font-semibold text-brand-red">
                  <span>View Details</span>
                  <span className="text-emerald-600">✓ 1-Yr Warranty</span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Quick Links to Specialized & Commercial Services */}
        <div className="mt-5 pt-4 border-t border-slate-200 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
          <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">
            Specialized &amp; Commercial:
          </span>
          <Link to="/cctv-repair-maintenance/" onClick={onClose} className="font-semibold text-slate-700 hover:text-brand-red">
            CCTV Repair
          </Link>
          <span className="text-slate-300">•</span>
          <Link to="/cctv-amc/" onClick={onClose} className="font-semibold text-slate-700 hover:text-brand-red">
            CCTV AMC
          </Link>
          <span className="text-slate-300">•</span>
          <Link to="/access-control-systems/" onClick={onClose} className="font-semibold text-slate-700 hover:text-brand-red">
            Access Control
          </Link>
          <span className="text-slate-300">•</span>
          <Link to="/commercial-cctv-solutions/" onClick={onClose} className="font-semibold text-slate-700 hover:text-brand-red">
            Commercial CCTV
          </Link>
          <span className="text-slate-300">•</span>
          <Link to="/warehouse-cctv-installation/" onClick={onClose} className="font-semibold text-slate-700 hover:text-brand-red">
            Warehouse CCTV
          </Link>
          <span className="text-slate-300">•</span>
          <Link to="/industrial-cctv-solutions/" onClick={onClose} className="font-semibold text-slate-700 hover:text-brand-red">
            Industrial CCTV
          </Link>
          <span className="text-slate-300">•</span>
          <Link to="/housing-society-cctv-solutions/" onClick={onClose} className="font-semibold text-slate-700 hover:text-brand-red">
            Housing Society CCTV
          </Link>
          <span className="text-slate-300">•</span>
          <Link to="/networking-security-infrastructure/" onClick={onClose} className="font-semibold text-slate-700 hover:text-brand-red">
            Networking &amp; Fiber
          </Link>
        </div>
      </div>
    </div>
  );
};
