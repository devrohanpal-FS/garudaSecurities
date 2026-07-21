import React from 'react';
import { servicesData } from '../../data/servicesData';
import { useLeadModal } from '../../context/LeadModalContext';
import { ChevronRight, CheckCircle2, Star } from 'lucide-react';

export const ServicesGrid = () => {
  const { setActiveServiceModal, openInspectionWithService } = useLeadModal();

  return (
    <section id="services" className="py-20 bg-white text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-red font-heading">
            Our Core Offerings
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 mt-2">
            5 Essential Security & Smart Automation Services
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3">
            High-grade 4K CCTV installation, Video Audio Door Phones, 360° Home Security Systems, Smart Home Automation & Biometric Solutions for Delhi NCR.
          </p>
        </div>

        {/* Services Grid (Light Theme) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => (
            <div
              key={service.id}
              className="group bg-slate-50 border border-slate-200 hover:border-brand-red/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Service Image Header */}
                <div className="relative h-52 overflow-hidden bg-slate-100">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  
                  {service.popular && (
                    <div className="absolute top-3 right-3 bg-brand-red text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md shadow-md flex items-center gap-1 font-heading">
                      <Star className="w-3 h-3 fill-white" />
                      Popular
                    </div>
                  )}

                  <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-lg border border-slate-200 text-xs font-bold text-brand-red font-heading shadow-xs">
                    {service.category}
                  </div>
                </div>

                {/* Service Card Body */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold font-heading text-slate-900 group-hover:text-brand-red transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {service.shortDescription}
                  </p>

                  {/* Bullet Highlights */}
                  <div className="space-y-1.5 pt-2">
                    {service.features.slice(0, 3).map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                        <span className="line-clamp-1">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="p-6 pt-0 flex items-center gap-3">
                <button
                  onClick={() => setActiveServiceModal(service)}
                  className="flex-1 bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 py-2.5 rounded-xl text-xs font-bold font-heading transition-all shadow-xs"
                >
                  View Full Specs
                </button>
                <button
                  onClick={() => openInspectionWithService(service.title)}
                  className="bg-brand-red hover:bg-brand-redHover text-white px-4 py-2.5 rounded-xl text-xs font-bold font-heading transition-all shadow-md flex items-center justify-center"
                  title="Book Free Site Visit"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
