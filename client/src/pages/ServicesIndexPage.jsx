import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/common/SEOHead';
import { SEO_SERVICES, SEO_LOCATIONS, STATIC_PAGES_SEO, SITE_URL, BUSINESS_INFO } from '../data/seoConfig';
import { getBreadcrumbSchema } from '../utils/schemaGenerator';
import { useLeadModal } from '../context/LeadModalContext';
import { trackEvent } from '../utils/analytics';
import { ChevronRight, CheckCircle2, PhoneCall, MapPin, Calendar } from 'lucide-react';

export const ServicesIndexPage = () => {
  const { openInspectionWithService } = useLeadModal();

  const breadcrumbs = getBreadcrumbSchema([
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Services', url: `${SITE_URL}/services/` },
  ]);

  return (
    <div className="pt-28 pb-20 bg-slate-50 text-slate-900 min-h-screen">
      <SEOHead
        title={STATIC_PAGES_SEO.servicesIndex.title}
        description={STATIC_PAGES_SEO.servicesIndex.description}
        canonicalPath={STATIC_PAGES_SEO.servicesIndex.path}
        schemas={[breadcrumbs]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex items-center gap-2">
          <Link to="/" className="hover:text-brand-red">Home</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">Services</span>
        </nav>

        <header className="max-w-3xl space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-red font-heading">
            Surveillance, Access Control &amp; Maintenance
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-slate-900 leading-tight">
            CCTV &amp; Integrated Security Services in Delhi NCR
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Explore dedicated installation, repair, annual maintenance (AMC), audio/video door phones, biometric attendance, access control, warehouse, industrial, and housing society security solutions across Delhi NCR.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                trackEvent('cta_click', { source: 'services_index' });
                openInspectionWithService('CCTV Camera Installation');
              }}
              className="bg-brand-red hover:bg-brand-redHover text-white px-6 py-3 rounded-xl font-bold font-heading text-sm shadow-md transition-all inline-flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Free Site Survey</span>
            </button>
            <a
              href={`tel:${BUSINESS_INFO.telephoneRaw}`}
              onClick={() => trackEvent('phone_call_click', { source: 'services_index' })}
              className="bg-white hover:bg-slate-100 border border-slate-300 text-slate-900 px-6 py-3 rounded-xl font-bold font-heading text-sm transition-all inline-flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4 text-brand-red" />
              <span>Call {BUSINESS_INFO.telephone}</span>
            </a>
          </div>
        </header>

        <section aria-labelledby="all-services-heading" className="space-y-6">
          <h2 id="all-services-heading" className="text-2xl font-extrabold font-heading text-slate-900">
            All Security Solutions ({SEO_SERVICES.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SEO_SERVICES.map((service) => (
              <article
                key={service.id}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg hover:border-brand-red/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 bg-slate-100 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      width="800"
                      height="500"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-3 left-3 bg-white/95 px-3 py-1 rounded-lg border border-slate-200 text-xs font-bold text-brand-red font-heading">
                      {service.category}
                    </span>
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className="text-xl font-bold font-heading text-slate-900">
                      <Link to={service.path} className="hover:text-brand-red transition-colors">
                        {service.title}
                      </Link>
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{service.intro}</p>
                    <ul className="space-y-1.5 pt-1">
                      {service.highlights.slice(0, 3).map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="p-6 pt-0 flex items-center gap-3">
                  <Link
                    to={service.path}
                    className="flex-1 text-center bg-slate-900 hover:bg-slate-800 text-white py-2.5 rounded-xl text-xs font-bold font-heading transition-all inline-flex items-center justify-center gap-1"
                  >
                    <span>Explore {service.title}</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="service-areas-heading" className="bg-white border border-slate-200 rounded-3xl p-8 space-y-5">
          <h2 id="service-areas-heading" className="text-2xl font-extrabold font-heading text-slate-900">
            Cities We Serve Across Delhi NCR
          </h2>
          <p className="text-sm text-slate-600">
            Select your city to inspect local installation requirements, nearby service hubs, and booking options.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SEO_LOCATIONS.map((loc) => (
              <Link
                key={loc.id}
                to={loc.path}
                className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-brand-red hover:bg-white transition-all"
              >
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-brand-red" />
                  <span className="font-heading font-bold text-sm text-slate-900">
                    CCTV Installation in {loc.cityName}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
