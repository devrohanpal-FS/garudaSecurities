import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { SEOHead } from '../components/common/SEOHead';
import { blogsData } from '../data/blogsData';
import { SEO_SERVICES, SITE_URL, BUSINESS_INFO } from '../data/seoConfig';
import { getArticleSchema, getBreadcrumbSchema } from '../utils/schemaGenerator';
import { useLeadModal } from '../context/LeadModalContext';
import { trackEvent } from '../utils/analytics';
import { Calendar, Clock, User, ChevronRight, PhoneCall } from 'lucide-react';
import { NotFoundPage } from './CatalogProjectsPages';

export const BlogDetailPage = ({ blogSlug }) => {
  const params = useParams();
  const slug = blogSlug || params.slug;
  const { openInspectionWithService } = useLeadModal();

  const blog = blogsData.find((b) => b.slug === slug);
  if (!blog) {
    return <NotFoundPage />;
  }

  const canonicalPath = `/blog/${blog.slug}/`;
  const pageUrl = `${SITE_URL}${canonicalPath}`;
  const breadcrumbs = getBreadcrumbSchema([
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Blog', url: `${SITE_URL}/blog/` },
    { name: blog.title, url: pageUrl },
  ]);

  const articleSchema = getArticleSchema({
    title: blog.title,
    description: blog.excerpt,
    url: pageUrl,
    image: blog.image,
    datePublished: blog.publishedAt,
    authorName: blog.author,
  });

  const sections = blog.content
    .trim()
    .split('\n\n')
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <article className="pt-28 pb-20 bg-slate-50 text-slate-900 min-h-screen">
      <SEOHead
        title={blog.seoTitle || `${blog.title} | Garuda Security`}
        description={blog.excerpt}
        canonicalPath={canonicalPath}
        ogImage={blog.image}
        ogType="article"
        schemas={[breadcrumbs, articleSchema]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
          <Link to="/" className="hover:text-brand-red">Home</Link>
          <span>/</span>
          <Link to="/blog/" className="hover:text-brand-red">Blog</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold line-clamp-1">{blog.title}</span>
        </nav>

        <header className="space-y-4">
          <span className="inline-block text-xs font-extrabold uppercase tracking-wider bg-brand-red text-white px-3 py-1 rounded-md font-heading">
            {blog.category}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 leading-tight">
            {blog.title}
          </h1>
          <div className="flex flex-wrap items-center gap-5 text-xs text-slate-600">
            <span className="flex items-center gap-1.5 font-semibold text-slate-800">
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
        </header>

        <div className="rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-sm">
          <img
            src={blog.image}
            alt={blog.title}
            width="1000"
            height="600"
            loading="eager"
            fetchpriority="high"
            decoding="async"
            className="w-full h-72 sm:h-96 object-cover"
          />
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 space-y-5 shadow-xs">
          <p className="text-base text-slate-700 font-medium leading-relaxed border-l-4 border-brand-red pl-4">
            {blog.excerpt}
          </p>
          {sections.map((block, idx) =>
            block.startsWith('### ') ? (
              <h2 key={idx} className="text-xl font-bold font-heading text-slate-900 pt-2">
                {block.replace('### ', '')}
              </h2>
            ) : (
              <p key={idx} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {block}
              </p>
            )
          )}
        </div>

        {/* Internal Links to Services */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold font-heading text-slate-900">
            Explore Related Security Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SEO_SERVICES.slice(0, 6).map((srv) => (
              <Link
                key={srv.id}
                to={srv.path}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-brand-red text-xs font-bold text-slate-800 transition-all"
              >
                <span>{srv.h1}</span>
                <ChevronRight className="w-4 h-4 text-brand-red" />
              </Link>
            ))}
          </div>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                trackEvent('cta_click', { source: `blog_${blog.slug}` });
                openInspectionWithService('CCTV Camera Installation');
              }}
              className="bg-brand-red hover:bg-brand-redHover text-white px-5 py-2.5 rounded-xl font-bold font-heading text-xs shadow-md transition-all"
            >
              Request Free Site Survey
            </button>
            <a
              href={`tel:${BUSINESS_INFO.telephoneRaw}`}
              onClick={() => trackEvent('phone_call_click', { source: `blog_${blog.slug}` })}
              className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl font-bold font-heading text-xs inline-flex items-center gap-1.5"
            >
              <PhoneCall className="w-3.5 h-3.5 text-brand-red" />
              <span>Call {BUSINESS_INFO.telephone}</span>
            </a>
          </div>
        </section>
      </div>
    </article>
  );
};
