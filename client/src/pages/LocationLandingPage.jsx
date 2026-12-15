import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/common/SEOHead';
import { SEO_LOCATIONS, SEO_SERVICES, SITE_URL, BUSINESS_INFO } from '../data/seoConfig';
import { galleryData } from '../data/galleryData';
import { getBreadcrumbSchema, getLocalBusinessSchema, getServiceSchema } from '../utils/schemaGenerator';
import { ContactForm } from '../components/contact/ContactForm';
import { useLeadModal } from '../context/LeadModalContext';
import { trackEvent } from '../utils/analytics';
import { buildWhatsAppHref } from '../components/common/StickyFloatingButtons';
import { MapPin, PhoneCall, MessageSquare, CheckCircle2, ChevronRight, Calendar } from 'lucide-react';

export const LocationLandingPage = ({ locationId }) => {
  const { openInspectionWithService } = useLeadModal();
  const location = SEO_LOCATIONS.find((l) => l.id === locationId) || SEO_LOCATIONS[0];

  const pageUrl = `${SITE_URL}${location.path}`;
  const breadcrumbs = getBreadcrumbSchema([
    { name: 'Home', url: `${SITE_URL}/` },
    { name: `CCTV Installation in ${location.cityName}`, url: pageUrl },
  ]);

  const localBusinessSchema = getLocalBusinessSchema([location.cityName], pageUrl);
  const localServiceSchema = getServiceSchema({
    name: `CCTV Installation in ${location.cityName}`,
    description: location.seoDescription,
    url: pageUrl,
    serviceType: location.primaryKeyword,
    areaServed: [location.cityName],
  });

  const matchingProjects = galleryData.filter((g) =>
    location.matchingProjectIds.includes(g.id)
  );
  const nearbyLocations = SEO_LOCATIONS.filter((l) =>
    location.nearbyLocations.includes(l.id)
  );
  const featuredServices = SEO_SERVICES.slice(0, 6);

  const whatsappHref = buildWhatsAppHref(
    `Hello Garuda Security Services,\nI am looking for CCTV installation and security solutions in ${location.cityName}.\nPlease contact me regarding pricing and a site visit.`
  );

  return (
    <div className="pt-28 pb-20 bg-slate-50 text-slate-900 min-h-screen">
      <SEOHead
        title={location.seoTitle}
        description={location.seoDescription}
        canonicalPath={location.path}
        ogImage={matchingProjects[0]?.afterImage}
        schemas={[breadcrumbs, localBusinessSchema, localServiceSchema]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
          <Link to="/" className="hover:text-brand-red">Home</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">CCTV Installation in {location.cityName}</span>
        </nav>

        {/* Hero */}
        <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-xs space-y-6">
          <div className="inline-flex items-center gap-2 bg-red-50 border border-red-200 px-3.5 py-1.5 rounded-full text-xs font-bold text-brand-red">
            <MapPin className="w-4 h-4" />
            <span>Service Coverage: {location.cityName}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-slate-900 leading-tight">
            {location.h1}
          </h1>

          <p className="text-slate-600 text-sm sm:text-base max-w-3xl leading-relaxed">
            {location.localIntro}
          </p>

          <div className="flex flex-wrap gap-2">
            {location.hubs.map((hub) => (
              <span
                key={hub}
                className="text-xs font-semibold bg-slate-100 border border-slate-200 text-slate-700 px-3 py-1 rounded-full"
              >
                {hub}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                trackEvent('cta_click', { source: 'location_hero', city: location.cityName });
                openInspectionWithService('CCTV Camera Installation');
              }}
              className="bg-brand-red hover:bg-brand-redHover text-white px-6 py-3.5 rounded-xl font-bold font-heading text-sm shadow-md transition-all inline-flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Site Survey in {location.cityName}</span>
            </button>
            <a
              href={`tel:${BUSINESS_INFO.telephoneRaw}`}
              onClick={() => trackEvent('phone_call_click', { city: location.cityName })}
              className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-3.5 rounded-xl font-bold font-heading text-sm transition-all inline-flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4 text-brand-red" />
              <span>Call {BUSINESS_INFO.telephone}</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { city: location.cityName })}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3.5 rounded-xl font-bold font-heading text-sm transition-all inline-flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </section>

        {/* Local Installation Requirements */}
        <section aria-labelledby="local-req-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
            <h2 id="local-req-heading" className="text-2xl font-extrabold font-heading text-slate-900">
              Local Security &amp; Installation Requirements in {location.cityName}
            </h2>
            <ul className="space-y-3">
              {location.requirements.map((req, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Relevant Project Photo if available */}
          <div className="lg:col-span-5 space-y-4">
            {matchingProjects.map((proj) => (
              <div key={proj.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                <img
                  src={proj.afterImage}
                  alt={`${proj.title} in ${proj.location}`}
                  width="800"
                  height="500"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-56 object-cover"
                />
                <div className="p-5 space-y-1.5">
                  <span className="text-[11px] font-bold text-brand-red uppercase tracking-wider font-heading">
                    {proj.category} • {proj.location}
                  </span>
                  <h3 className="text-base font-bold font-heading text-slate-900">{proj.title}</h3>
                  <p className="text-xs text-slate-600">{proj.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Services Available in City */}
        <section aria-labelledby="city-services-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 id="city-services-heading" className="text-2xl font-extrabold font-heading text-slate-900">
                Security Services Available in {location.cityName}
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Explore dedicated installation, repair, AMC, door phones, and access control solutions.
              </p>
            </div>
            <Link to="/services/" className="text-xs font-bold text-brand-red hover:underline inline-flex items-center gap-1">
              <span>View All 12 Services</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredServices.map((srv) => (
              <Link
                key={srv.id}
                to={srv.path}
                className="bg-white border border-slate-200 hover:border-brand-red rounded-2xl p-5 space-y-2 transition-all shadow-xs"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-red font-heading">
                  {srv.category}
                </span>
                <h3 className="text-base font-bold font-heading text-slate-900">{srv.title}</h3>
                <p className="text-xs text-slate-600 line-clamp-2">{srv.intro}</p>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-red pt-1">
                  Learn more <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Local FAQs */}
        <section aria-labelledby="city-faq-heading" className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-5">
          <h2 id="city-faq-heading" className="text-2xl font-extrabold font-heading text-slate-900">
            Frequently Asked Questions — {location.cityName}
          </h2>
          <div className="space-y-4">
            {location.localFaqs.map((item, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold font-heading text-slate-900">{item.q}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Nearby NCR Coverage + Contact Form */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="text-2xl font-extrabold font-heading text-slate-900">
              Request CCTV Quote in {location.cityName}
            </h2>
            <p className="text-sm text-slate-600">
              Our headquarters is located at {BUSINESS_INFO.fullAddress}, supporting site visits across {location.cityName} and neighboring Delhi NCR cities.
            </p>
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <h3 className="text-sm font-bold font-heading text-slate-900">Nearby NCR Service Areas</h3>
              <div className="grid grid-cols-2 gap-2.5">
                {nearbyLocations.map((near) => (
                  <Link
                    key={near.id}
                    to={near.path}
                    className="text-xs font-semibold text-slate-700 hover:text-brand-red bg-slate-50 border border-slate-200 px-3 py-2 rounded-lg flex items-center justify-between"
                  >
                    <span>{near.cityName}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm prefilledServiceDefault="CCTV Camera Installation" />
          </div>
        </section>
      </div>
    </div>
  );
};
