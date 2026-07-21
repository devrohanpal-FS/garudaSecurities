import React from 'react';
import { useLeadModal } from '../../context/LeadModalContext';
import { X, Calendar, Clock, User } from 'lucide-react';

export const BlogDetailModal = () => {
  const { activeBlogModal, setActiveBlogModal, openInspectionWithService } = useLeadModal();

  if (!activeBlogModal) return null;

  const blog = activeBlogModal;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-2xl my-8 text-slate-900">
        <button
          onClick={() => setActiveBlogModal(null)}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 border border-slate-200 text-slate-600 hover:text-slate-900 shadow-sm"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative h-64 sm:h-80 overflow-hidden bg-slate-100">
          <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 space-y-2">
            <span className="text-xs font-bold text-white uppercase tracking-wider bg-brand-red px-3 py-1 rounded-md font-heading shadow-xs">
              {blog.category}
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">{blog.title}</h3>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6 max-h-[55vh] overflow-y-auto">
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 border-b border-slate-100 pb-4">
            <span className="flex items-center gap-1.5 text-slate-800 font-bold">
              <User className="w-4 h-4 text-brand-red" />
              {blog.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-slate-400" />
              {blog.readTime}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-slate-400" />
              Published: {blog.publishedAt}
            </span>
          </div>

          <div className="text-slate-700 text-xs sm:text-sm leading-relaxed space-y-4 font-sans whitespace-pre-line">
            {blog.content}
          </div>
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <span className="text-xs text-slate-500">GarudaSecurities Security Knowledge Desk</span>
          <button
            onClick={() => {
              setActiveBlogModal(null);
              openInspectionWithService(`Blog Article Consultation: ${blog.title}`);
            }}
            className="bg-brand-red hover:bg-brand-redHover text-white px-5 py-2.5 rounded-xl font-bold font-heading text-xs shadow-md transition-all"
          >
            Consult With Author Engineer
          </button>
        </div>
      </div>
    </div>
  );
};
