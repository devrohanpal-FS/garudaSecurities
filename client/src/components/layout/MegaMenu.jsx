import React from 'react';
import { servicesData } from '../../data/servicesData';
import { useLeadModal } from '../../context/LeadModalContext';
import { Shield, Camera, Lock, Home, Cpu, Fingerprint, ChevronRight } from 'lucide-react';

const serviceIcons = {
  'cctv-installation': Camera,
  'video-audio-door-phone': Lock,
  'home-security-system': Home,
  'smart-home-integration': Cpu,
  'biometric-services': Fingerprint,
};

export const MegaMenu = ({ onClose }) => {
  const { setActiveServiceModal, openInspectionWithService } = useLeadModal();

  return (
    <div
      onMouseLeave={onClose}
      className="absolute top-full left-0 right-0 w-full bg-white/95 backdrop-blur-2xl border-b border-slate-200/90 shadow-2xl z-50 text-slate-900 py-8 px-4 sm:px-8 transition-all animate-fade-in"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-200">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-brand-red font-heading">
              Core Expertise
            </span>
            <h3 className="text-lg font-bold text-slate-900 font-heading">Our 5 Core Security & Automation Solutions</h3>
          </div>
          <button
            onClick={() => {
              onClose();
              openInspectionWithService('MegaMenu Custom Solution');
            }}
            className="hidden sm:inline-flex items-center gap-2 bg-brand-red hover:bg-brand-redHover text-white px-4 py-2 rounded-lg text-xs font-bold font-heading transition-all shadow-md"
          >
            <span>Request Free Site Survey</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* 5 Core Services Clean Cards Grid - Light Theme */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {servicesData.map((srv) => {
            const Icon = serviceIcons[srv.id] || Shield;
            return (
              <div
                key={srv.id}
                onClick={() => {
                  setActiveServiceModal(srv);
                  onClose();
                }}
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
                  <span className="text-emerald-600">✓ 5-Yr Warranty</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
