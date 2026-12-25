import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/common/SEOHead';
import {
  BLOG_CATEGORIES,
  blogsData,
  getBlogPath,
  getFeaturedBlogs,
  getPopularBlogs,
  getLatestBlogs,
} from '../data/blogsData';
import { STATIC_PAGES_SEO, SITE_URL, BUSINESS_INFO } from '../data/seoConfig';
import { getBreadcrumbSchema } from '../utils/schemaGenerator';
import { trackEvent } from '../utils/analytics';
import { buildWhatsAppHref } from '../components/common/StickyFloatingButtons';
import { useLeadModal } from '../context/LeadModalContext';
import {
  Calendar,
  Clock,
  ArrowRight,
  Search,
  X,
  TrendingUp,
  Sparkles,
  PhoneCall,
  MessageSquare,
  ChevronRight,
} from 'lucide-react';

export const BlogIndexPage = () => {
  const { openInspectionWithService } = useLeadModal();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const featuredList = useMemo(() => getFeaturedBlogs(4), []);
  const primaryFeatured = featuredList[0];
  const secondaryFeatured = featuredList.slice(1, 4);
  const popularArticles = useMemo(() => getPopularBlogs(5), []);
  const latestArticles = useMemo(() => getLatestBlogs(5), []);

  const filteredBlogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return blogsData.filter((blog) => {
      const catMatch =
        selectedCategory === 'all' || blog.categoryKey === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [
        blog.title,
        blog.excerpt,
        blog.category,
        blog.primaryKeyword || '',
        ...(blog.keywords || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const map = { all: blogsData.length };
    BLOG_CATEGORIES.forEach((cat) => {
      map[cat.key] = blogsData.filter((b) => b.categoryKey === cat.key).length;
    });
    return map;
  }, []);

  const breadcrumbs = getBreadcrumbSchema([
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Blog', url: `${SITE_URL}/blog/` },
  ]);

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: STATIC_PAGES_SEO.blogIndex.title,
    description: STATIC_PAGES_SEO.blogIndex.description,
    url: `${SITE_URL}/blog/`,
    inLanguage: 'en-IN',
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: blogsData.length,
      itemListElement: blogsData.slice(0, 40).map((blog, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${SITE_URL}${getBlogPath(blog)}`,
        name: blog.title,
      })),
    },
  };

  const handleCategoryChange = (catKey) => {
    setSelectedCategory(catKey);
    trackEvent('blog_category_filter', { category: catKey });
  };

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (val.trim().length >= 3) {
      trackEvent('blog_search', { query_length: val.trim().length });
    }
  };

  const whatsappHref = buildWhatsAppHref(
    'Hello Garuda Security Services,\nI was browsing your security guides and would like expert advice on CCTV, Video Door Phones, Smart Home, or Biometric Systems.'
  );

  return (
    <div className="pt-28 pb-20 bg-slate-50 text-slate-900 min-h-screen">
      <SEOHead
        title={STATIC_PAGES_SEO.blogIndex.title}
        description={STATIC_PAGES_SEO.blogIndex.description}
        canonicalPath={STATIC_PAGES_SEO.blogIndex.path}
        schemas={[breadcrumbs, collectionSchema]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex items-center gap-2">
          <Link to="/" className="hover:text-brand-red">Home</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">Blog &amp; Security Guides</span>
        </nav>

        {/* Hero Header */}
        <header className="max-w-4xl space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-red font-heading">
            Delhi NCR Knowledge Center • {blogsData.length} Practical Guides
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-slate-900 leading-tight">
            CCTV, Video Door Phone, Smart Home &amp; Biometric Guides
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
            Honest, field-tested buying guides, cost breakdowns, placement blueprints, and troubleshooting advice covering all four core security categories across Delhi, Noida, Greater Noida, Ghaziabad, Gurugram, and Faridabad.
          </p>
        </header>

        {/* Featured Section (Balanced Across All 4 Core Categories) */}
        {selectedCategory === 'all' && !searchQuery.trim() && primaryFeatured && (
          <section aria-labelledby="featured-guides-heading" className="space-y-5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-red" />
              <h2 id="featured-guides-heading" className="text-xl font-extrabold font-heading text-slate-900">
                Featured Guides Across All 4 Categories
              </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Primary Hero Spotlight */}
              <article className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xs hover:shadow-xl hover:border-brand-red/40 transition-all flex flex-col justify-between">
                <Link to={getBlogPath(primaryFeatured)} className="block relative h-64 sm:h-80 overflow-hidden bg-slate-100">
                  <img
                    src={primaryFeatured.image}
                    alt={primaryFeatured.imageAlt || primaryFeatured.title}
                    width="1000"
                    height="600"
                    loading="eager"
                    fetchpriority="high"
                    decoding="async"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-brand-red text-white text-[11px] font-extrabold uppercase px-3 py-1 rounded-md font-heading shadow-md">
                    {primaryFeatured.category}
                  </span>
                </Link>
                <div className="p-6 sm:p-8 space-y-3">
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-brand-red" />
                      {primaryFeatured.readTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {primaryFeatured.updatedAt || primaryFeatured.publishedAt}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold font-heading text-slate-900 leading-snug">
                    <Link to={getBlogPath(primaryFeatured)} className="hover:text-brand-red transition-colors">
                      {primaryFeatured.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {primaryFeatured.excerpt}
                  </p>
                  <div className="pt-1">
                    <Link
                      to={getBlogPath(primaryFeatured)}
                      className="inline-flex items-center gap-1.5 text-sm font-bold font-heading text-brand-red hover:underline"
                    >
                      <span>Read Complete Guide</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>

              {/* Secondary 3 Category Spotlights */}
              <div className="lg:col-span-5 flex flex-col gap-4">
                {secondaryFeatured.map((feat) => (
                  <article
                    key={feat.id}
                    className="flex-1 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-brand-red/40 transition-all grid grid-cols-12"
                  >
                    <Link to={getBlogPath(feat)} className="col-span-4 relative bg-slate-100 overflow-hidden">
                      <img
                        src={feat.image}
                        alt={feat.imageAlt || feat.title}
                        width="400"
                        height="300"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover min-h-[120px]"
                      />
                    </Link>
                    <div className="col-span-8 p-4 flex flex-col justify-between gap-2">
                      <div className="space-y-1">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-red font-heading">
                          {feat.category}
                        </span>
                        <h3 className="text-sm font-bold font-heading text-slate-900 leading-snug line-clamp-2">
                          <Link to={getBlogPath(feat)} className="hover:text-brand-red transition-colors">
                            {feat.title}
                          </Link>
                        </h3>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-500">
                        <span>{feat.readTime}</span>
                        <Link
                          to={getBlogPath(feat)}
                          className="font-bold text-brand-red hover:underline inline-flex items-center gap-0.5"
                        >
                          Read <ChevronRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Search & Category Filter Toolbar */}
        <section aria-label="Search and filter blog guides" className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-xs space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-xl">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search guides (e.g., 4K CCTV, Noida, door phone, smart lock, biometric)..."
                aria-label="Search security blog guides"
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-red focus:bg-white transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <p className="text-xs font-semibold text-slate-500">
              Showing <span className="text-slate-900 font-bold">{filteredBlogs.length}</span> of {blogsData.length} guides
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className={`px-4 py-2 rounded-full text-xs font-bold font-heading border transition-all ${
                selectedCategory === 'all'
                  ? 'bg-brand-red text-white border-brand-red shadow-sm'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-brand-red'
              }`}
            >
              All Guides ({categoryCounts.all})
            </button>
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => handleCategoryChange(cat.key)}
                className={`px-4 py-2 rounded-full text-xs font-bold font-heading border transition-all ${
                  selectedCategory === cat.key
                    ? 'bg-brand-red text-white border-brand-red shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-brand-red'
                }`}
              >
                {cat.name} ({categoryCounts[cat.key]})
              </button>
            ))}
          </div>
        </section>

        {/* Main Listing Grid + Discovery Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Article Grid */}
          <div className="lg:col-span-9">
            {filteredBlogs.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
                <p className="text-base font-bold font-heading text-slate-900">
                  No guides matched your search.
                </p>
                <p className="text-sm text-slate-600">
                  Try clearing filters or searching for CCTV, door phone, smart lock, or biometric.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="bg-brand-red text-white text-xs font-bold px-5 py-2.5 rounded-xl font-heading"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredBlogs.map((blog) => {
                  const blogPath = getBlogPath(blog);
                  return (
                    <article
                      key={blog.id}
                      className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:border-brand-red/50 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <Link to={blogPath} className="block relative h-44 bg-slate-100 overflow-hidden">
                          <img
                            src={blog.image}
                            alt={blog.imageAlt || blog.title}
                            width="800"
                            height="500"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                          />
                          <span className="absolute top-3 left-3 bg-brand-red text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md font-heading">
                            {blog.category}
                          </span>
                        </Link>
                        <div className="p-5 space-y-2.5">
                          <div className="flex items-center gap-3 text-[11px] text-slate-500">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3 text-brand-red" />
                              {blog.readTime}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3 text-slate-400" />
                              {blog.publishedAt}
                            </span>
                          </div>
                          <h2 className="text-base font-bold font-heading text-slate-900 leading-snug line-clamp-2">
                            <Link to={blogPath} className="hover:text-brand-red transition-colors">
                              {blog.title}
                            </Link>
                          </h2>
                          <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                            {blog.excerpt}
                          </p>
                        </div>
                      </div>
                      <div className="p-5 pt-0">
                        <Link
                          to={blogPath}
                          className="inline-flex items-center gap-1.5 text-xs font-bold font-heading text-brand-red hover:underline"
                        >
                          <span>Read More</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* Sidebar: Popular, Latest & Direct Consultation CTA */}
          <aside className="lg:col-span-3 space-y-6 lg:sticky lg:top-28">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
                <TrendingUp className="w-4 h-4 text-brand-red" />
                <h2 className="text-sm font-extrabold uppercase tracking-wider font-heading text-slate-900">
                  Popular Guides
                </h2>
              </div>
              <ul className="space-y-3">
                {popularArticles.map((art) => (
                  <li key={art.id} className="space-y-0.5">
                    <span className="text-[10px] font-bold uppercase text-brand-red">
                      {art.category}
                    </span>
                    <Link
                      to={getBlogPath(art)}
                      className="block text-xs font-bold text-slate-800 hover:text-brand-red leading-snug transition-colors"
                    >
                      {art.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
                <Clock className="w-4 h-4 text-brand-red" />
                <h2 className="text-sm font-extrabold uppercase tracking-wider font-heading text-slate-900">
                  Latest Articles
                </h2>
              </div>
              <ul className="space-y-3">
                {latestArticles.map((art) => (
                  <li key={art.id} className="space-y-0.5">
                    <span className="text-[10px] text-slate-500">
                      {art.publishedAt}
                    </span>
                    <Link
                      to={getBlogPath(art)}
                      className="block text-xs font-bold text-slate-800 hover:text-brand-red leading-snug transition-colors"
                    >
                      {art.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-900 text-white rounded-2xl p-5 space-y-4">
              <h2 className="text-base font-extrabold font-heading leading-snug">
                Need Expert Help in Delhi NCR?
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Get honest advice on CCTV, video door phones, smart locks, or biometric attendance from our local team.
              </p>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('blog_cta_click', { source: 'blog_index_sidebar' });
                    openInspectionWithService('CCTV Camera Installation');
                  }}
                  className="w-full bg-brand-red hover:bg-brand-redHover text-white py-2.5 rounded-xl font-bold font-heading text-xs transition-all"
                >
                  Request Free Site Survey
                </button>
                <a
                  href={`tel:${BUSINESS_INFO.telephoneRaw}`}
                  onClick={() => trackEvent('blog_phone_click', { source: 'blog_index_sidebar' })}
                  className="w-full bg-white/10 hover:bg-white/20 text-white py-2.5 rounded-xl font-bold font-heading text-xs inline-flex items-center justify-center gap-1.5 border border-white/15"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-brand-red" />
                  <span>{BUSINESS_INFO.telephone}</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('blog_whatsapp_click', { source: 'blog_index_sidebar' })}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-xl font-bold font-heading text-xs inline-flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* 4 Core Service Category Hubs */}
        <section aria-labelledby="service-hubs-heading" className="pt-4 space-y-5">
          <h2 id="service-hubs-heading" className="text-2xl font-extrabold font-heading text-slate-900">
            Explore Our Core Security Solutions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BLOG_CATEGORIES.map((cat) => (
              <Link
                key={cat.key}
                to={cat.servicePath}
                className="bg-white border border-slate-200 hover:border-brand-red rounded-2xl p-5 space-y-2.5 transition-all shadow-xs flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-red font-heading">
                    {categoryCounts[cat.key]} Guides
                  </span>
                  <h3 className="text-base font-bold font-heading text-slate-900">
                    {cat.serviceLabel}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-red pt-1">
                  View Service Page <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
