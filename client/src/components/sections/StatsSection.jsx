import React from 'react';
import { useCounter } from '../../hooks/useCounter';
import { Building2, ShieldCheck, Clock, Award, ThumbsUp } from 'lucide-react';

export const StatsSection = () => {
  const countProjects = useCounter(5000, 2500);
  const countCorporate = useCounter(150, 2000);
  const countYears = useCounter(8, 1500);
  const countSatisfaction = useCounter(99, 2000);

  const stats = [
    {
      value: `${countProjects}+`,
      label: 'Completed Projects',
      desc: 'Homes, offices, schools & industrial plants',
      icon: ShieldCheck,
    },
    {
      value: `${countCorporate}+`,
      label: 'Corporate Clients',
      desc: 'MNCs, banks & IT Parks in Gurgaon & Noida',
      icon: Building2,
    },
    {
      value: `${countYears}+ Years`,
      label: 'Industry Experience',
      desc: '8+ years of hands-on security & CCTV expertise in Delhi NCR',
      icon: Award,
    },
    {
      value: '24x7',
      label: 'Emergency Support',
      desc: 'Dedicated technical response team',
      icon: Clock,
    },
    {
      value: `${countSatisfaction}%`,
      label: 'Customer Satisfaction',
      desc: '1,240+ 5-star Google & Facebook reviews',
      icon: ThumbsUp,
    },
  ];

  return (
    <section className="py-16 bg-slate-100 text-slate-900 border-y border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200 p-5 rounded-2xl text-center space-y-2 hover:border-brand-red/50 transition-all shadow-xs"
              >
                <div className="w-10 h-10 rounded-xl bg-red-50 text-brand-red flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs font-bold text-slate-800 font-heading">{stat.label}</div>
                <p className="text-[10px] text-slate-500 leading-tight">{stat.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
