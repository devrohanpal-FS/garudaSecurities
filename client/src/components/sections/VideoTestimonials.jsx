import React, { useState } from 'react';
import { videoTestimonialsData } from '../../data/testimonialsData';
import { Play, X, MapPin } from 'lucide-react';

export const VideoTestimonials = () => {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <div className="mt-16">
      <div className="text-center mb-8">
        <h3 className="text-xl font-bold font-heading text-slate-900">Client Video Testimonials</h3>
        <p className="text-xs text-slate-500">Watch real factory and school owners review our installation quality</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {videoTestimonialsData.map((vid) => (
          <div
            key={vid.id}
            onClick={() => setActiveVideo(vid)}
            className="group relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 aspect-video cursor-pointer shadow-md hover:border-brand-red transition-all"
          >
            <img src={vid.thumbnail} alt={`${vid.clientName} CCTV installation review thumbnail`} width="600" height="338" loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-brand-red text-white flex items-center justify-center shadow-xl shadow-brand-red/40 group-hover:scale-110 transition-transform">
                <Play className="w-6 h-6 fill-white ml-1" />
              </div>
            </div>

            <div className="absolute bottom-4 left-4 right-4 text-xs">
              <span className="font-bold text-white block text-sm font-heading">{vid.clientName}</span>
              <span className="text-slate-200 text-[11px] flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-brand-red" />
                {vid.location}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Video Modal Player */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-3xl bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xl">
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-slate-900 text-white hover:bg-brand-red"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="aspect-video">
              <iframe
                src={activeVideo.videoUrl}
                title={activeVideo.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
