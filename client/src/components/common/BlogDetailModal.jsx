import React from 'react';
import { Link } from 'react-router-dom';
import { useLeadModal } from '../../context/LeadModalContext';
import { getBlogPath } from '../../data/blogsData';
import { X, Calendar, Clock, User, ArrowRight } from 'lucide-react';

export const BlogDetailModal = () => {
  const { activeBlogModal, setActiveBlogModal, openInspectionWithService } = useLeadModal();

  if (!activeBlogModal) return null;

  const blog = activeBlogModal;
  const blogPath = getBlogPath(blog);
  const plainPreview = blog.content
    .replace(/^#{1,4}\s+/gm, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*/g, '')
    .replace(/^\s*>\s*/gm, '')
    .replace(/^\|.*\|$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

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
          <img src={blog.image} alt={blog.imageAlt || blog.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 space-y-2">
            <span className="text-xs font-bold text-white uppercase tracking-wider bg-brand-red px-3 py-1 rounded-md font-heading shadow-xs">
              {blog.category}
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-white">{blog.title}</h3>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-5 max-h-[52vh] overflow-y-auto">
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
              Updated: {blog.updatedAt || blog.publishedAt}
            </span>
          </div>

          <p className="text-sm font-medium text-slate-800 border-l-4 border-brand-red pl-3 leading-relaxed">
            {blog.excerpt}
          </p>

          <div className="text-slate-700 text-xs sm:text-sm leading-relaxed space-y-4 font-sans whitespace-pre-line line-clamp-[14]">
            {plainPreview}
          </div>
        </div>

        <div className="p-5 sm:p-6 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <Link
            to={blogPath}
            onClick={() => setActiveBlogModal(null)}
            className="text-xs font-bold font-heading text-brand-red hover:underline inline-flex items-center gap-1.5"
          >
            <span>Open Full Guide (with Tables &amp; FAQs)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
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
