import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/common/SEOHead';
import { blogsData } from '../data/blogsData';
import { STATIC_PAGES_SEO, SITE_URL } from '../data/seoConfig';
import { getBreadcrumbSchema } from '../utils/schemaGenerator';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

export const BlogIndexPage = () => {
  const breadcrumbs = getBreadcrumbSchema([
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Blog', url: `${SITE_URL}/blog/` },
  ]);

  return (
    <div className="pt-28 pb-20 bg-slate-50 text-slate-900 min-h-screen">
      <SEOHead
        title={STATIC_PAGES_SEO.blogIndex.title}
        description={STATIC_PAGES_SEO.blogIndex.description}
        canonicalPath={STATIC_PAGES_SEO.blogIndex.path}
        schemas={[breadcrumbs]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex items-center gap-2">
          <Link to="/" className="hover:text-brand-red">Home</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">Blog</span>
        </nav>

        <header className="max-w-3xl space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-red font-heading">
            Knowledge Center &amp; Buying Guides
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-slate-900">
            CCTV, Biometrics &amp; Security Guides
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Practical technical guides on camera resolution, surveillance storage, touchless access control, and commercial safety compliance.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogsData.map((blog) => (
            <article
              key={blog.id}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:border-brand-red/50 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 bg-slate-100 overflow-hidden">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    width="800"
                    height="500"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-brand-red text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md font-heading">
                    {blog.category}
                  </span>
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
                  <h2 className="text-lg font-bold font-heading text-slate-900">
                    <Link to={`/blog/${blog.slug}/`} className="hover:text-brand-red transition-colors">
                      {blog.title}
                    </Link>
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed">{blog.excerpt}</p>
                </div>
              </div>
              <div className="p-6 pt-0">
                <Link
                  to={`/blog/${blog.slug}/`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold font-heading text-brand-red hover:underline"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
