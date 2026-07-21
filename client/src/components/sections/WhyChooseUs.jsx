import React from 'react';
import {
  UserCheck,
  Tag,
  ShieldCheck,
  CheckCircle,
  Zap,
  Clock,
  Wrench,
  Cloud,
} from 'lucide-react';

export const WhyChooseUs = () => {
  const cards = [
    {
      icon: UserCheck,
      title: 'Certified Security Engineers',
      desc: 'Our installation team consists of Hikvision & CP Plus certified network engineers with 10+ years field expertise.',
    },
    {
      icon: Tag,
      title: 'Affordable Transparent Pricing',
      desc: 'Direct OEM distributor rates. Zero hidden cabling fees, extra adapter charges, or surprise invoice add-ons.',
    },
    {
      icon: ShieldCheck,
      title: '5-Year Comprehensive Warranty',
      desc: 'Complete hardware replacement and zero visit fees for 5 years. Unmatched peace of mind for your investment.',
    },
    {
      icon: CheckCircle,
      title: '100% Original Products',
      desc: 'Strict zero-cloning guarantee. All DVRs, NVRs, and cameras come with official brand serial numbers and warranty seals.',
    },
    {
      icon: Zap,
      title: 'Same-Day Site Survey & Setup',
      desc: 'Rapid deployment squads across Delhi, Noida, Gurgaon, Ghaziabad, and Faridabad ready within 2 hours.',
    },
    {
      icon: Clock,
      title: '24x7 Emergency Tech Support',
      desc: 'Dedicated hotline and WhatsApp support desk. Get instant assistance whenever your feeds or playback require help.',
    },
    {
      icon: Wrench,
      title: 'Hassle-Free AMC & Standby Gear',
      desc: 'Annual Maintenance Contracts with guaranteed standby camera replacements so your property is never unmonitored.',
    },
    {
      icon: Cloud,
      title: 'Offsite Remote Cloud Backup',
      desc: 'Protect against physical DVR theft. Video footage is encrypted and synced live to high-security offsite cloud servers.',
    },
  ];

  return (
    <section id="why-us" className="py-20 bg-slate-50 text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-red font-heading">
            The GarudaSecurities Advantage
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 mt-2">
            Why 5,000+ Property Owners Trust Our Security Architecture
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-4">
            We don’t just install cameras; we build enterprise security systems designed to last for years with zero downtime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="group relative bg-white border border-slate-200 p-6 rounded-2xl hover:border-brand-red/60 hover:shadow-xl transition-all duration-300 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-brand-red group-hover:bg-brand-red group-hover:text-white group-hover:scale-110 transition-all mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold font-heading text-slate-900 group-hover:text-brand-red transition-colors mb-2">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{card.desc}</p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-500">
                  <span>Standard Guarantee</span>
                  <span className="text-emerald-600 font-bold">✓ Included</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
