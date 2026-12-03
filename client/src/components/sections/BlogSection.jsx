import React from 'react';
import { Link } from 'react-router-dom';
import { blogsData } from '../../data/blogsData';
import { useLeadModal } from '../../context/LeadModalContext';
import { Calendar, Clock, ArrowRight, ChevronRight } from 'lucide-react';

export const BlogSection = () => {
  const { setActiveBlogModal } = useLeadModal();

  return (
    <section className="py-20 bg-white text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-red font-heading">
            Knowledge Center &amp; Insights
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 mt-2">
            Security Buying Guides &amp; Expert Articles
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Stay informed with security camera buying tips, fire alarm compliance rules, and smart home automation guides.
          </p>
        </div>

        {/* Blog Cards - Light Theme */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogsData.map((blog) => (
            <div
              key={blog.id}
              className="group bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:border-brand-red/50 transition-all flex flex-col justify-between"
            >
              <div>
                <div
                  onClick={() => setActiveBlogModal(blog)}
                  className="relative h-48 overflow-hidden bg-slate-100 cursor-pointer"
                >
                  <img
                    src={blog.image}
                    alt={blog.title}
                    width="800"
                    height="480"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-brand-red text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md shadow-md font-heading">
                    {blog.category}
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-4 text-[11px] text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-brand-red" />
                      {blog.readTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      {blog.publishedAt}
                    </span>
                  </div>

                  <h3 className="text-base font-bold font-heading text-slate-900 group-hover:text-brand-red transition-colors line-clamp-2">
                    <Link to={`/blog/${blog.slug}`} className="hover:underline">
                      {blog.title}
                    </Link>
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {blog.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between text-xs font-bold font-heading">
                <Link
                  to={`/blog/${blog.slug}`}
                  className="text-brand-red hover:underline inline-flex items-center gap-1.5"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  onClick={() => setActiveBlogModal(blog)}
                  className="text-slate-500 hover:text-slate-900 text-[11px]"
                >
                  Quick Preview
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-bold font-heading text-slate-800 hover:text-brand-red bg-slate-100 border border-slate-200 px-5 py-2.5 rounded-xl transition-all"
          >
            <span>Explore All Security Buying Guides</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
