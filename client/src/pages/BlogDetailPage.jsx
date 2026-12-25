import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { SEOHead } from '../components/common/SEOHead';
import {
  blogsData,
  getBlogPath,
  getCategoryMeta,
  getRelatedBlogs,
  getLatestBlogs,
  getPopularBlogs,
} from '../data/blogsData';
import { SEO_SERVICES, SEO_LOCATIONS, SITE_URL, BUSINESS_INFO } from '../data/seoConfig';
import { getArticleSchema, getBreadcrumbSchema, getFAQSchema } from '../utils/schemaGenerator';
import { useLeadModal } from '../context/LeadModalContext';
import { trackEvent } from '../utils/analytics';
import { buildWhatsAppHref } from '../components/common/StickyFloatingButtons';
import {
  Calendar,
  Clock,
  User,
  ChevronRight,
  PhoneCall,
  MessageSquare,
  ShieldCheck,
  ListChecks,
  ArrowRight,
  BookOpen,
  Share2,
  Check,
  Copy,
  TrendingUp,
} from 'lucide-react';
import { NotFoundPage } from './CatalogProjectsPages';

const slugifyHeading = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');

const renderInline = (text) => {
  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, i) => {
    if (!part) return null;

    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      if (href.startsWith('/')) {
        return (
          <Link
            key={i}
            to={href}
            className="text-brand-red font-semibold underline decoration-red-200 underline-offset-2 hover:decoration-brand-red transition-colors"
          >
            {label}
          </Link>
        );
      }
      return (
        <a
          key={i}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-red font-semibold underline decoration-red-200 underline-offset-2 hover:decoration-brand-red transition-colors"
        >
          {label}
        </a>
      );
    }

    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-bold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={i} className="italic text-slate-800">
          {part.slice(1, -1)}
        </em>
      );
    }

    return part;
  });
};

const parseContentBlocks = (rawContent) => {
  const allLines = rawContent
    .trim()
    .split('\n')
    .map((line) => line.trim());

  const headings = [];
  const blocks = [];
  let i = 0;

  while (i < allLines.length) {
    const line = allLines[i];

    if (!line) {
      i += 1;
      continue;
    }

    if (line.startsWith('### ')) {
      const text = line.replace(/^###\s+/, '');
      const id = slugifyHeading(text);
      headings.push({ text, id });
      blocks.push({ type: 'h2', text, id });
      i += 1;
      continue;
    }

    if (line.startsWith('> ')) {
      const calloutLines = [];
      while (i < allLines.length && allLines[i].startsWith('> ')) {
        calloutLines.push(allLines[i].replace(/^>\s+/, ''));
        i += 1;
      }
      blocks.push({ type: 'callout', text: calloutLines.join(' ') });
      continue;
    }

    if (line.startsWith('|')) {
      const tableLines = [];
      while (i < allLines.length && allLines[i].startsWith('|')) {
        tableLines.push(allLines[i]);
        i += 1;
      }
      if (tableLines.length >= 2) {
        const parseRow = (row) =>
          row
            .replace(/^\||\|$/g, '')
            .split('|')
            .map((cell) => cell.trim());

        const headers = parseRow(tableLines[0]);
        const dataLines = tableLines.slice(1).filter((l) => !/^\|[\s:|-]+\|$/.test(l));
        const rows = dataLines.map(parseRow);
        blocks.push({ type: 'table', headers, rows });
      }
      continue;
    }

    if (line.startsWith('- ')) {
      const items = [];
      while (i < allLines.length && allLines[i].startsWith('- ')) {
        items.push(allLines[i].replace(/^-\s+/, ''));
        i += 1;
      }
      blocks.push({ type: 'ul', items });
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const items = [];
      while (i < allLines.length && /^\d+\.\s+/.test(allLines[i])) {
        items.push(allLines[i].replace(/^\d+\.\s+/, ''));
        i += 1;
      }
      blocks.push({ type: 'ol', items });
      continue;
    }

    const paraLines = [];
    while (
      i < allLines.length &&
      allLines[i] &&
      !allLines[i].startsWith('### ') &&
      !allLines[i].startsWith('> ') &&
      !allLines[i].startsWith('|') &&
      !allLines[i].startsWith('- ') &&
      !/^\d+\.\s+/.test(allLines[i])
    ) {
      paraLines.push(allLines[i]);
      i += 1;
    }
    blocks.push({ type: 'p', text: paraLines.join(' ') });
  }

  return { blocks, headings };
};

export const BlogDetailPage = ({ blogSlug }) => {
  const params = useParams();
  const slug = blogSlug || params.slug;
  const { openInspectionWithService } = useLeadModal();
  const [copied, setCopied] = useState(false);

  const blog = blogsData.find((b) => b.slug === slug);
  if (!blog) {
    return <NotFoundPage />;
  }

  const canonicalPath = getBlogPath(blog);
  const pageUrl = `${SITE_URL}${canonicalPath}`;
  const categoryMeta = getCategoryMeta(blog.categoryKey || blog.category);
  const { blocks, headings } = parseContentBlocks(blog.content);
  const wordCount = blog.content.trim().split(/\s+/).filter(Boolean).length;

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
    dateModified: blog.updatedAt || blog.publishedAt,
    authorName: blog.author,
    keywords: blog.keywords,
    articleSection: blog.category,
    wordCount,
  });

  const faqSchema = blog.faqs?.length ? getFAQSchema(blog.faqs) : null;
  const schemas = [breadcrumbs, articleSchema, faqSchema].filter(Boolean);

  const relatedBlogs = getRelatedBlogs(blog, 4);
  const popularBlogs = getPopularBlogs(4, blog.id);
  const latestBlogs = getLatestBlogs(4, blog.id);

  const allTargets = [
    ...SEO_SERVICES.map((s) => ({ path: s.path, label: s.h1, tag: s.category })),
    ...SEO_LOCATIONS.map((l) => ({
      path: l.path,
      label: l.h1,
      tag: `${l.cityName} Service Area`,
    })),
  ];

  const relatedLinks = blog.relatedServicePaths?.length
    ? blog.relatedServicePaths
        .map((p) => allTargets.find((t) => t.path === p))
        .filter(Boolean)
    : allTargets.filter((t) => t.path === categoryMeta.servicePath).slice(0, 4);

  const whatsappHref = buildWhatsAppHref(
    `Hello Garuda Security Services,\nI read your guide "${blog.title}" and would like ${categoryMeta.ctaLabel.toLowerCase()}.`
  );

  const encodedUrl = encodeURIComponent(pageUrl);
  const encodedTitle = encodeURIComponent(blog.title);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopied(true);
      trackEvent('blog_share_click', { platform: 'copy_link', slug: blog.slug });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors in unsupported contexts
    }
  };

  return (
    <article className="pt-28 pb-20 bg-slate-50 text-slate-900 min-h-screen">
      <SEOHead
        title={blog.seoTitle || `${blog.title} | Garuda Security`}
        description={blog.excerpt}
        canonicalPath={canonicalPath}
        ogImage={blog.image}
        ogType="article"
        schemas={schemas}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
          <Link to="/" className="hover:text-brand-red">Home</Link>
          <span>/</span>
          <Link to="/blog/" className="hover:text-brand-red">Blog</Link>
          <span>/</span>
          <span className="text-slate-600">{blog.category}</span>
          <span>/</span>
          <span className="text-slate-900 font-semibold line-clamp-1">{blog.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Primary Article Column */}
          <div className="lg:col-span-8 space-y-8">
            {/* Article Header */}
            <header className="space-y-4">
              <Link
                to={categoryMeta.servicePath}
                className="inline-block text-xs font-extrabold uppercase tracking-wider bg-brand-red hover:bg-brand-redHover text-white px-3 py-1 rounded-md font-heading transition-colors"
              >
                {blog.category}
              </Link>
              <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 leading-tight">
                {blog.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                {blog.excerpt}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600 pt-1">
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
                {blog.updatedAt && blog.updatedAt !== blog.publishedAt && (
                  <span className="text-slate-500">Updated: {blog.updatedAt}</span>
                )}
              </div>

              {/* Social Share Bar */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-500 mr-1">
                  <Share2 className="w-3.5 h-3.5" /> Share:
                </span>
                <a
                  href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('blog_share_click', { platform: 'whatsapp', slug: blog.slug })}
                  className="text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-600 hover:text-white px-3 py-1.5 rounded-full transition-colors"
                >
                  WhatsApp
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('blog_share_click', { platform: 'linkedin', slug: blog.slug })}
                  className="text-[11px] font-bold bg-sky-50 text-sky-700 border border-sky-200 hover:bg-sky-600 hover:text-white px-3 py-1.5 rounded-full transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('blog_share_click', { platform: 'twitter', slug: blog.slug })}
                  className="text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-900 hover:text-white px-3 py-1.5 rounded-full transition-colors"
                >
                  X / Twitter
                </a>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="text-[11px] font-bold bg-white text-slate-700 border border-slate-200 hover:border-brand-red px-3 py-1.5 rounded-full inline-flex items-center gap-1 transition-colors"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? 'Copied!' : 'Copy Link'}</span>
                </button>
              </div>
            </header>

            {/* Hero Image */}
            <figure className="rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-sm">
              <img
                src={blog.image}
                alt={blog.imageAlt || blog.title}
                width="1000"
                height="600"
                loading="eager"
                fetchpriority="high"
                decoding="async"
                className="w-full h-72 sm:h-96 object-cover"
              />
            </figure>

            {/* Quick-Jump Table of Contents */}
            {headings.length >= 2 && (
              <nav
                aria-label="Article table of contents"
                className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs space-y-3"
              >
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-900 font-heading">
                  <ListChecks className="w-4 h-4 text-brand-red" />
                  <span>Table of Contents</span>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {headings.map((h) => (
                    <li key={h.id}>
                      <a
                        href={`#${h.id}`}
                        className="text-xs sm:text-sm text-slate-700 hover:text-brand-red font-medium inline-flex items-center gap-1.5 transition-colors"
                      >
                        <ChevronRight className="w-3.5 h-3.5 text-brand-red flex-shrink-0" />
                        <span>{h.text}</span>
                      </a>
                    </li>
                  ))}
                  {blog.faqs?.length > 0 && (
                    <li>
                      <a
                        href="#frequently-asked-questions"
                        className="text-xs sm:text-sm text-slate-700 hover:text-brand-red font-medium inline-flex items-center gap-1.5 transition-colors"
                      >
                        <ChevronRight className="w-3.5 h-3.5 text-brand-red flex-shrink-0" />
                        <span>Frequently Asked Questions</span>
                      </a>
                    </li>
                  )}
                </ul>
              </nav>
            )}

            {/* Article Body */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 space-y-5 shadow-xs">
              {blocks.map((block, idx) => {
                if (block.type === 'h2') {
                  return (
                    <h2
                      key={idx}
                      id={block.id}
                      className="text-xl sm:text-2xl font-extrabold font-heading text-slate-900 pt-4 scroll-mt-28 border-t border-slate-100 first:border-t-0 first:pt-0"
                    >
                      {block.text}
                    </h2>
                  );
                }

                if (block.type === 'callout') {
                  return (
                    <aside
                      key={idx}
                      className="bg-red-50/70 border-l-4 border-brand-red rounded-r-xl p-4 sm:p-5 text-sm text-slate-800 leading-relaxed"
                    >
                      {renderInline(block.text)}
                    </aside>
                  );
                }

                if (block.type === 'table') {
                  return (
                    <div key={idx} className="overflow-x-auto rounded-2xl border border-slate-200 my-2">
                      <table className="w-full text-left text-xs sm:text-sm border-collapse">
                        <thead className="bg-slate-900 text-white font-heading">
                          <tr>
                            {block.headers.map((header, hIdx) => (
                              <th key={hIdx} className="px-4 py-3 font-bold whitespace-nowrap">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 bg-white">
                          {block.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-slate-50">
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-4 py-3 text-slate-700 align-top ${
                                    cIdx === 0 ? 'font-semibold text-slate-900' : ''
                                  }`}
                                >
                                  {renderInline(cell)}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                }

                if (block.type === 'ul') {
                  return (
                    <ul key={idx} className="space-y-2.5 pl-1">
                      {block.items.map((item, iIdx) => (
                        <li
                          key={iIdx}
                          className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 leading-relaxed"
                        >
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-red flex-shrink-0" />
                          <span>{renderInline(item)}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }

                if (block.type === 'ol') {
                  return (
                    <ol key={idx} className="space-y-2.5 pl-5 list-decimal text-sm sm:text-base text-slate-700 leading-relaxed marker:font-bold marker:text-brand-red">
                      {block.items.map((item, iIdx) => (
                        <li key={iIdx} className="pl-1">
                          {renderInline(item)}
                        </li>
                      ))}
                    </ol>
                  );
                }

                return (
                  <p key={idx} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {renderInline(block.text)}
                  </p>
                );
              })}

              {blog.keywords?.length > 0 && (
                <div className="pt-6 border-t border-slate-100 space-y-2.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 font-heading">
                    Topics Covered
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {blog.keywords.map((kw) => (
                      <span
                        key={kw}
                        className="text-[11px] font-medium bg-slate-100 text-slate-700 border border-slate-200 px-3 py-1 rounded-full"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Contextual Category Lead CTA Card */}
            <section className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-5">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-red font-heading">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Garuda Security Services • Delhi NCR</span>
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold font-heading">
                  {categoryMeta.ctaLabel}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                  {blog.authorRole || '8+ Years of hands-on installation experience across Delhi NCR.'} Based at {BUSINESS_INFO.fullAddress}, serving Delhi, Noida, Greater Noida, Ghaziabad, Gurugram, and Faridabad.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('blog_cta_click', { source: `blog_cta_${blog.slug}`, category: blog.categoryKey });
                    openInspectionWithService(categoryMeta.ctaService);
                  }}
                  className="bg-brand-red hover:bg-brand-redHover text-white px-5 py-3 rounded-xl font-bold font-heading text-xs sm:text-sm shadow-md transition-all"
                >
                  {categoryMeta.ctaLabel}
                </button>
                <a
                  href={`tel:${BUSINESS_INFO.telephoneRaw}`}
                  onClick={() => trackEvent('blog_phone_click', { source: `blog_cta_${blog.slug}` })}
                  className="bg-white/10 hover:bg-white/20 text-white px-5 py-3 rounded-xl font-bold font-heading text-xs sm:text-sm inline-flex items-center gap-1.5 border border-white/15"
                >
                  <PhoneCall className="w-4 h-4 text-brand-red" />
                  <span>Call {BUSINESS_INFO.telephone}</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('blog_whatsapp_click', { source: `blog_cta_${blog.slug}` })}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 rounded-xl font-bold font-heading text-xs sm:text-sm inline-flex items-center gap-1.5"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </section>

            {/* Frequently Asked Questions */}
            {blog.faqs?.length > 0 && (
              <section
                id="frequently-asked-questions"
                aria-labelledby="blog-faq-heading"
                className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-5 scroll-mt-28"
              >
                <h2 id="blog-faq-heading" className="text-2xl font-extrabold font-heading text-slate-900">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3.5">
                  {blog.faqs.map((faq, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-1.5"
                    >
                      <h3 className="text-sm sm:text-base font-bold font-heading text-slate-900">
                        {faq.q}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Related Blog Articles */}
            {relatedBlogs.length > 0 && (
              <section aria-labelledby="related-blogs-heading" className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div className="space-y-1">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-brand-red font-heading">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Keep Reading</span>
                    </span>
                    <h2 id="related-blogs-heading" className="text-2xl font-extrabold font-heading text-slate-900">
                      Related Articles
                    </h2>
                  </div>
                  <Link
                    to="/blog/"
                    className="text-xs font-bold text-brand-red hover:underline inline-flex items-center gap-1"
                  >
                    <span>Browse All {blogsData.length} Guides</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {relatedBlogs.map((rel) => (
                    <article
                      key={rel.id}
                      className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg hover:border-brand-red/50 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <Link to={getBlogPath(rel)} className="block relative h-40 overflow-hidden bg-slate-100">
                          <img
                            src={rel.image}
                            alt={rel.imageAlt || rel.title}
                            width="800"
                            height="480"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                          />
                          <span className="absolute top-3 left-3 bg-brand-red text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md font-heading">
                            {rel.category}
                          </span>
                        </Link>
                        <div className="p-5 space-y-2">
                          <div className="flex items-center gap-3 text-[11px] text-slate-500">
                            <span>{rel.readTime}</span>
                            <span>{rel.publishedAt}</span>
                          </div>
                          <h3 className="text-base font-bold font-heading text-slate-900 leading-snug">
                            <Link to={getBlogPath(rel)} className="hover:text-brand-red transition-colors">
                              {rel.title}
                            </Link>
                          </h3>
                          <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                            {rel.excerpt}
                          </p>
                        </div>
                      </div>
                      <div className="px-5 pb-5">
                        <Link
                          to={getBlogPath(rel)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold font-heading text-brand-red hover:underline"
                        >
                          <span>Read Full Guide</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sticky Right Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            {/* Related Services & Locations */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
              <h2 className="text-sm font-extrabold uppercase tracking-wider font-heading text-slate-900 border-b border-slate-100 pb-2.5">
                Related Services &amp; Areas
              </h2>
              <div className="space-y-2.5">
                {relatedLinks.map((target) => (
                  <Link
                    key={target.path}
                    to={target.path}
                    className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-brand-red text-xs font-bold text-slate-800 transition-all"
                  >
                    <div className="space-y-0.5">
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-brand-red">
                        {target.tag}
                      </span>
                      <span className="leading-snug block">{target.label}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-brand-red flex-shrink-0" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Quick Enquiry Box */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <h2 className="text-sm font-extrabold uppercase tracking-wider font-heading text-slate-900">
                Talk to Our Engineers
              </h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                Free consultation for Delhi, Noida, Greater Noida, Ghaziabad, Gurugram &amp; Faridabad.
              </p>
              <a
                href={`tel:${BUSINESS_INFO.telephoneRaw}`}
                onClick={() => trackEvent('blog_phone_click', { source: `blog_sidebar_${blog.slug}` })}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white py-2.5 rounded-xl font-bold font-heading text-xs inline-flex items-center justify-center gap-1.5"
              >
                <PhoneCall className="w-3.5 h-3.5 text-brand-red" />
                <span>Call {BUSINESS_INFO.telephone}</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('blog_whatsapp_click', { source: `blog_sidebar_${blog.slug}` })}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-xl font-bold font-heading text-xs inline-flex items-center justify-center gap-1.5"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp Quick Quote</span>
              </a>
            </div>

            {/* Popular Articles */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-1.5 border-b border-slate-100 pb-2">
                <TrendingUp className="w-4 h-4 text-brand-red" />
                <h2 className="text-sm font-extrabold uppercase tracking-wider font-heading text-slate-900">
                  Popular Guides
                </h2>
              </div>
              <ul className="space-y-2.5">
                {popularBlogs.map((art) => (
                  <li key={art.id}>
                    <Link
                      to={getBlogPath(art)}
                      className="text-xs font-bold text-slate-800 hover:text-brand-red leading-snug block transition-colors"
                    >
                      {art.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Latest Articles */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-1.5 border-b border-slate-100 pb-2">
                <Clock className="w-4 h-4 text-brand-red" />
                <h2 className="text-sm font-extrabold uppercase tracking-wider font-heading text-slate-900">
                  Latest Articles
                </h2>
              </div>
              <ul className="space-y-2.5">
                {latestBlogs.map((art) => (
                  <li key={art.id}>
                    <Link
                      to={getBlogPath(art)}
                      className="text-xs font-bold text-slate-800 hover:text-brand-red leading-snug block transition-colors"
                    >
                      {art.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
};
