import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/common/SEOHead';
import { STATIC_PAGES_SEO, SEO_SERVICES, SEO_LOCATIONS, SITE_URL, BUSINESS_INFO } from '../data/seoConfig';
import { getBreadcrumbSchema, getLocalBusinessSchema } from '../utils/schemaGenerator';
import { FeaturedProducts } from '../components/sections/FeaturedProducts';
import { ProjectsGallery } from '../components/sections/ProjectsGallery';
import { ContactSection } from '../components/sections/ContactSection';
import { ChevronRight } from 'lucide-react';

export const ProductsPage = () => {
  const breadcrumbs = getBreadcrumbSchema([
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Products', url: `${SITE_URL}/products/` },
  ]);

  return (
    <div className="pt-20 bg-slate-50 min-h-screen">
      <SEOHead
        title={STATIC_PAGES_SEO.products.title}
        description={STATIC_PAGES_SEO.products.description}
        canonicalPath={STATIC_PAGES_SEO.products.path}
        schemas={[breadcrumbs]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex items-center gap-2 mb-4">
          <Link to="/" className="hover:text-brand-red">Home</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">Products</span>
        </nav>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-slate-900">
          CCTV Cameras, PoE NVRs &amp; Access Control Hardware
        </h1>
      </div>
      <FeaturedProducts hideSectionHeading />
    </div>
  );
};

export const ProjectsPage = () => {
  const breadcrumbs = getBreadcrumbSchema([
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Projects', url: `${SITE_URL}/projects/` },
  ]);

  return (
    <div className="pt-20 bg-white min-h-screen">
      <SEOHead
        title={STATIC_PAGES_SEO.projects.title}
        description={STATIC_PAGES_SEO.projects.description}
        canonicalPath={STATIC_PAGES_SEO.projects.path}
        schemas={[breadcrumbs]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex items-center gap-2 mb-4">
          <Link to="/" className="hover:text-brand-red">Home</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">Completed Projects</span>
        </nav>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-slate-900">
          Completed CCTV &amp; Security Installations in Delhi NCR
        </h1>
      </div>
      <ProjectsGallery hideSectionHeading />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="text-xl font-bold font-heading text-slate-900">
            Related Services &amp; Installation Coverage
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {SEO_SERVICES.slice(0, 6).map((srv) => (
              <Link
                key={srv.id}
                to={srv.path}
                className="bg-white border border-slate-200 hover:border-brand-red p-3 rounded-xl text-xs font-bold text-slate-800 flex items-center justify-between"
              >
                <span>{srv.title}</span>
                <ChevronRight className="w-4 h-4 text-brand-red" />
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {SEO_LOCATIONS.map((loc) => (
              <Link
                key={loc.id}
                to={loc.path}
                className="text-xs font-semibold text-slate-700 hover:text-brand-red bg-white border border-slate-200 px-3 py-1.5 rounded-lg"
              >
                CCTV Installation in {loc.cityName}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const ContactPage = () => {
  const breadcrumbs = getBreadcrumbSchema([
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Contact', url: `${SITE_URL}/contact/` },
  ]);

  return (
    <div className="pt-20 bg-slate-50 min-h-screen">
      <SEOHead
        title={STATIC_PAGES_SEO.contact.title}
        description={STATIC_PAGES_SEO.contact.description}
        canonicalPath={STATIC_PAGES_SEO.contact.path}
        schemas={[breadcrumbs, getLocalBusinessSchema(undefined, `${SITE_URL}/contact/`)]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex items-center gap-2 mb-4">
          <Link to="/" className="hover:text-brand-red">Home</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">Contact</span>
        </nav>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-slate-900">
          Contact Garuda Security Services
        </h1>
      </div>
      <ContactSection hideSectionHeading />
    </div>
  );
};

export const LegalPage = ({ type }) => {
  const isPrivacy = type === 'privacy';
  const seo = isPrivacy ? STATIC_PAGES_SEO.privacyPolicy : STATIC_PAGES_SEO.termsOfService;
  const breadcrumbs = getBreadcrumbSchema([
    { name: 'Home', url: `${SITE_URL}/` },
    { name: isPrivacy ? 'Privacy Policy' : 'Terms of Service', url: `${SITE_URL}${seo.path}` },
  ]);

  return (
    <div className="pt-28 pb-20 bg-slate-50 text-slate-900 min-h-screen">
      <SEOHead
        title={seo.title}
        description={seo.description}
        canonicalPath={seo.path}
        noindex
        schemas={[breadcrumbs]}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900">
          {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
        </h1>
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4 text-sm text-slate-700 leading-relaxed">
          {isPrivacy ? (
            <>
              <p>
                Garuda Security Services collects contact details (name, mobile number, email address, city, property type, and service requirements) solely to respond to site survey, quotation, repair, and maintenance enquiries submitted through this website.
              </p>
              <p>
                We do not sell or rent customer enquiry data to third parties. For updates or removal of your enquiry details, contact <a href={`mailto:${BUSINESS_INFO.email}`} className="text-brand-red font-semibold">{BUSINESS_INFO.email}</a> or call <a href={`tel:${BUSINESS_INFO.telephoneRaw}`} className="text-brand-red font-semibold">{BUSINESS_INFO.telephone}</a>.
              </p>
            </>
          ) : (
            <>
              <p>
                On-site installation quotations, hardware bills of materials, and AMC terms are finalized following technical site inspection and customer confirmation.
              </p>
              <p>
                Installation warranty covers eligible hardware and workmanship terms as specified on your official invoice and handover document.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export const NotFoundPage = () => (
  <div className="pt-32 pb-24 bg-slate-50 text-slate-900 min-h-[70vh] flex items-center">
    <SEOHead
      title="Page Not Found | Garuda Security Services"
      description="The requested page could not be found on Garuda Security Services."
      canonicalPath="/"
      noindex
    />
    <div className="max-w-xl mx-auto px-4 text-center space-y-5">
      <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-brand-red font-heading">
        Error 404
      </span>
      <h1 className="text-4xl font-extrabold font-heading text-slate-900">Page Not Found</h1>
      <p className="text-sm text-slate-600">
        The page you requested does not exist or may have moved. Explore our security services or return to the homepage.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link to="/" className="bg-brand-red text-white px-5 py-2.5 rounded-xl text-xs font-bold font-heading">
          Go to Homepage
        </Link>
        <Link to="/services/" className="bg-white border border-slate-300 text-slate-800 px-5 py-2.5 rounded-xl text-xs font-bold font-heading">
          Browse Services
        </Link>
        <Link to="/contact/" className="bg-slate-900 text-white px-5 py-2.5 rounded-xl text-xs font-bold font-heading">
          Contact Us
        </Link>
      </div>
    </div>
  </div>
);
