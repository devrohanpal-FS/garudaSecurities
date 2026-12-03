import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { galleryData } from '../../data/galleryData';
import { useLeadModal } from '../../context/LeadModalContext';
import { Eye, MapPin, Camera, ChevronRight } from 'lucide-react';

export const ProjectsGallery = ({ hideSectionHeading = false }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const { setLightboxImage, openInspectionWithService } = useLeadModal();

  const categories = ['All', 'Home', 'Office', 'Commercial', 'Industrial', 'Hospital', 'School'];

  const filteredProjects =
    activeCategory === 'All' ? galleryData : galleryData.filter((g) => g.category === activeCategory);

  return (
    <section id="gallery" className="py-20 bg-white text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          {!hideSectionHeading && (
            <>
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-red font-heading">
                Proven Portfolio
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 mt-2">
                Recent Completed Security Projects
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-3">
                Explore our real-world CCTV camera installations across luxury homes, corporate headquarters, hospitals, and manufacturing units in Delhi NCR.
              </p>
            </>
          )}

          {/* Category Filter */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold font-heading transition-all ${
                  activeCategory === cat
                    ? 'bg-brand-red text-white shadow-md shadow-brand-red/20'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid - Light Theme */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((item) => (
            <div
              key={item.id}
              className="group bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div
                  onClick={() => setLightboxImage(item.afterImage)}
                  className="relative h-60 overflow-hidden cursor-pointer bg-slate-100"
                >
                  <img
                    src={item.afterImage}
                    alt={`${item.title} in ${item.location}`}
                    width="800"
                    height="533"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-md border border-slate-200 text-[11px] font-bold text-brand-red font-heading shadow-xs">
                    {item.category}
                  </div>

                  <div className="absolute top-3 right-3 bg-white text-slate-800 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100 shadow-md">
                    <Eye className="w-4 h-4 text-brand-red" />
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                    <div className="flex items-center gap-1.5 font-semibold">
                      <MapPin className="w-3.5 h-3.5 text-brand-red" />
                      <span>{item.location}</span>
                    </div>
                    <div className="flex items-center gap-1 bg-slate-900/80 px-2.5 py-1 rounded-lg text-[11px] font-mono text-emerald-400">
                      <Camera className="w-3 h-3" />
                      <span>{item.camerasInstalled} Cams</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-2">
                  <h3 className="text-base font-bold font-heading text-slate-900 group-hover:text-brand-red transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => openInspectionWithService(`Project Inquiry: ${item.title}`)}
                  className="w-full bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 py-2.5 rounded-xl text-xs font-bold font-heading transition-all shadow-xs"
                >
                  Book Similar Installation
                </button>
              </div>
            </div>
          ))}
        </div>

        {!hideSectionHeading && (
          <div className="text-center mt-10 flex flex-wrap justify-center gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-bold font-heading text-slate-800 hover:text-brand-red bg-slate-100 border border-slate-200 px-5 py-2.5 rounded-xl transition-all"
            >
              <span>View Completed Projects Portfolio</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
            <Link
              to="/services/commercial-cctv-installation"
              className="inline-flex items-center gap-1.5 text-xs font-bold font-heading text-brand-red hover:underline px-4 py-2.5"
            >
              <span>Commercial &amp; Industrial CCTV Solutions</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
