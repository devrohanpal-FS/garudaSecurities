import React from 'react';
import { testimonialsData } from '../../data/testimonialsData';
import { VideoTestimonials } from './VideoTestimonials';
import { Star, CheckCircle, MapPin, Quote } from 'lucide-react';

export const TestimonialsSection = () => {
  return (
    <section className="py-20 bg-white text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200 px-3.5 py-1.5 rounded-full text-xs font-bold text-amber-700 mb-3 font-heading">
            <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
            <span>Google 4.9 ★ Rating</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900">
            What Our Clients Say About GarudaSecurities
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Read verified reviews from home owners, factory managers, school principals, and corporate executives across Delhi NCR.
          </p>
        </div>

        {/* Testimonials Cards Grid - Light Theme */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonialsData.map((item) => (
            <div
              key={item.id}
              className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex flex-col justify-between hover:border-brand-red/50 hover:bg-white transition-all shadow-xs hover:shadow-md"
            >
              <div className="space-y-4">
                {/* Header Rating & Verified */}
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-500 text-sm">
                    {'★'.repeat(item.rating)}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <CheckCircle className="w-3 h-3" />
                    <span>Verified</span>
                  </div>
                </div>

                <Quote className="w-8 h-8 text-brand-red/20" />

                <p className="text-xs text-slate-700 leading-relaxed italic">
                  "{item.review}"
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-200 flex items-center gap-3">
                <img
                  src={item.avatar}
                  alt={`${item.name} - ${item.role}`}
                  width="40"
                  height="40"
                  loading="lazy"
                  decoding="async"
                  className="w-10 h-10 rounded-full object-cover border border-slate-200 shadow-xs"
                />
                <div>
                  <h4 className="font-heading font-bold text-xs text-slate-900">{item.name}</h4>
                  <p className="text-[10px] text-slate-500 line-clamp-1">{item.role}</p>
                  <span className="text-[10px] text-brand-red font-medium flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3" />
                    {item.location}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Video Testimonials */}
        <VideoTestimonials />
      </div>
    </section>
  );
};
