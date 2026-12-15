import React from 'react';
import { Award, ShieldCheck, Zap, DollarSign } from 'lucide-react';

export const GuaranteeBadges = () => {
  const badges = [
    {
      icon: Award,
      title: '8+ Years Experience',
      desc: 'Led by Himanshu Pal across Delhi NCR residential & commercial sites',
    },
    {
      icon: ShieldCheck,
      title: '1-Year Warranty',
      desc: 'On-site hardware replacement & free labor warranty',
    },
    {
      icon: Zap,
      title: 'Same-Day Installation',
      desc: 'Immediate technician dispatch across Delhi NCR',
    },
    {
      icon: DollarSign,
      title: 'Transparent Pricing',
      desc: 'Zero hidden cable charges or surprise add-ons',
    },
  ];

  return (
    <div className="bg-white py-10 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((b, i) => {
            const Icon = b.icon;
            return (
              <div
                key={i}
                className="flex items-center gap-4 bg-slate-50 border border-slate-200 p-4 rounded-xl hover:border-brand-red/40 hover:bg-slate-100/80 transition-all shadow-xs"
              >
                <div className="w-12 h-12 rounded-xl bg-red-100 border border-red-200 flex items-center justify-center text-brand-red flex-shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-heading font-bold text-sm text-slate-900">{b.title}</h2>
                  <p className="text-xs text-slate-500 mt-0.5">{b.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
