import React from 'react';
import { useLeadModal } from '../../context/LeadModalContext';
import {
  ClipboardCheck,
  FileText,
  Wrench,
  Sliders,
  CheckCircle,
  GraduationCap,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

export const InstallationProcess = () => {
  const { openInspectionWithService } = useLeadModal();

  const steps = [
    {
      step: '01',
      title: 'Free On-Site Survey',
      desc: 'Our senior security engineer visits your property to evaluate entrance angles, blind spots, lighting, and cable routing.',
      icon: ClipboardCheck,
    },
    {
      step: '02',
      title: 'Custom System Quotation',
      desc: 'You receive a transparent bill-of-materials quote specifying exact camera models, hard drive storage days, and OEM pricing.',
      icon: FileText,
    },
    {
      step: '03',
      title: 'Concealed Conduit Cabling',
      desc: 'Certified technicians install heavy-duty ISI conduit pipes and run Cat6/Coaxial copper wiring with zero messy loose cables.',
      icon: Wrench,
    },
    {
      step: '04',
      title: 'Precision Camera Mounting',
      desc: 'Cameras are mounted at optimal focal heights with tamper-proof brackets, weather seals, and BNC/RJ45 connections.',
      icon: Sliders,
    },
    {
      step: '05',
      title: 'DVR Calibration & Testing',
      desc: 'We configure motion detection zones, color contrast, night vision IR range, and cloud remote smartphone streaming.',
      icon: CheckCircle,
    },
    {
      step: '06',
      title: 'Client Training & Handover',
      desc: 'Full hands-on training for your family or staff on playback retrieval, mobile apps, and official 5-year warranty certificate handover.',
      icon: GraduationCap,
    },
  ];

  return (
    <section className="py-20 bg-white text-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-red font-heading">
            Streamlined Execution Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 mt-2">
            6-Step Precision Installation Process
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3">
            From initial phone call to completed camera handover in under 24 hours. Neat, professional, and certified.
          </p>
        </div>

        {/* Process Timeline Grid - Light Theme */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="relative bg-slate-50 border border-slate-200 p-6 rounded-2xl hover:border-brand-red/60 transition-all duration-300 group flex flex-col justify-between shadow-xs hover:shadow-lg"
              >
                {/* Step Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-brand-red group-hover:bg-brand-red group-hover:text-white transition-all shadow-xs">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-3xl font-extrabold font-heading text-slate-300 group-hover:text-brand-red/40 transition-colors">
                    {s.step}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold font-heading text-slate-900 mb-2 group-hover:text-brand-red transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-200 flex items-center gap-1 text-[11px] font-bold text-slate-500 group-hover:text-brand-red transition-colors">
                  <span>Step {idx + 1} of 6 Complete</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Callout Banner */}
        <div className="mt-16 bg-gradient-to-r from-red-50 via-slate-50 to-red-50 border border-brand-red/20 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-xl font-bold font-heading text-slate-900 flex items-center justify-center sm:justify-start gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <span>Ready for a Same-Day Site Inspection?</span>
            </h4>
            <p className="text-xs sm:text-sm text-slate-600">
              Our engineers carry sample cameras, demonstration kits, and cable samples to your doorstep.
            </p>
          </div>
          <button
            onClick={() => openInspectionWithService('Process Banner Inspection')}
            className="bg-brand-red hover:bg-brand-redHover text-white px-6 py-3 rounded-xl font-bold font-heading text-sm shadow-md shadow-brand-red/20 transition-all flex-shrink-0"
          >
            Book Site Survey Now
          </button>
        </div>
      </div>
    </section>
  );
};
