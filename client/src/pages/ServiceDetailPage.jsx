import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { SEOHead } from '../components/common/SEOHead';
import { SEO_SERVICES, SEO_LOCATIONS, SITE_URL, BUSINESS_INFO } from '../data/seoConfig';
import { getBreadcrumbSchema, getServiceSchema } from '../utils/schemaGenerator';
import { ContactForm } from '../components/contact/ContactForm';
import { useLeadModal } from '../context/LeadModalContext';
import { useCity } from '../context/CityContext';
import { trackEvent } from '../utils/analytics';
import { CheckCircle2, PhoneCall, MessageSquare, MapPin, ChevronRight, Calendar } from 'lucide-react';
import { NotFoundPage } from './CatalogProjectsPages';

export const ServiceDetailPage = () => {
  const { slug } = useParams();
  const { openInspectionWithService } = useLeadModal();
  const { selectedCity } = useCity();

  const service = SEO_SERVICES.find((s) => s.slug === slug);
  if (!service) {
    return <NotFoundPage />;
  }

  const pageUrl = `${SITE_URL}${service.path}`;
  const breadcrumbs = getBreadcrumbSchema([
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Services', url: `${SITE_URL}/services` },
    { name: service.title, url: pageUrl },
  ]);

  const serviceSchema = getServiceSchema({
    name: service.h1,
    description: service.seoDescription,
    url: pageUrl,
    serviceType: service.primaryKeyword,
    image: service.image,
  });

  const relatedLocationObjects = SEO_LOCATIONS.filter((l) =>
    service.relatedLocations.includes(l.id)
  );
  const relatedServiceObjects = SEO_SERVICES.filter((s) =>
    service.relatedServices.includes(s.slug)
  );

  return (
    <div className="pt-28 pb-20 bg-slate-50 text-slate-900 min-h-screen">
      <SEOHead
        title={service.seoTitle}
        description={service.seoDescription}
        canonicalPath={service.path}
        ogImage={service.image}
        schemas={[breadcrumbs, serviceSchema]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
          <Link to="/" className="hover:text-brand-red">Home</Link>
          <span>/</span>
          <Link to="/services" className="hover:text-brand-red">Services</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">{service.title}</span>
        </nav>

        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-brand-red font-heading bg-red-50 border border-red-200 px-3 py-1 rounded-full">
              {service.category}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-slate-900 leading-tight">
              {service.h1}
            </h1>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {service.intro}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => {
                  trackEvent('cta_site_survey_click', { service: service.title });
                  openInspectionWithService(service.title);
                }}
                className="bg-brand-red hover:bg-brand-redHover text-white px-6 py-3.5 rounded-xl font-bold font-heading text-sm shadow-md transition-all inline-flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Request Site Survey</span>
              </button>
              <a
                href={`tel:${selectedCity.phone}`}
                onClick={() => trackEvent('phone_call_click', { service: service.title })}
                className="bg-white hover:bg-slate-100 border border-slate-300 text-slate-900 px-5 py-3.5 rounded-xl font-bold font-heading text-sm transition-all inline-flex items-center gap-2"
              >
                <PhoneCall className="w-4 h-4 text-brand-red" />
                <span>Call {selectedCity.phone}</span>
              </a>
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(`Hi Garuda Security Services, I need details for ${service.title}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { service: service.title })}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3.5 rounded-xl font-bold font-heading text-sm transition-all inline-flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Quote</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-slate-200 bg-white p-3 shadow-xl">
              <img
                src={service.image}
                alt={service.imageAlt}
                width="1000"
                height="667"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full h-72 sm:h-80 object-cover rounded-2xl"
              />
            </div>
          </div>
        </section>

        {/* Key Capabilities */}
        <section aria-labelledby="service-highlights" className="bg-white border border-slate-200 rounded-3xl p-8 space-y-6 shadow-xs">
          <h2 id="service-highlights" className="text-2xl font-extrabold font-heading text-slate-900">
            What Is Included in {service.title}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {service.highlights.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 bg-slate-50 border border-slate-200 p-4 rounded-xl">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-slate-800">{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Use Cases */}
        <section aria-labelledby="service-applications" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <h2 id="service-applications" className="sr-only">Applications & Use Cases</h2>
          {service.useCases.map((uc, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2 shadow-xs">
              <h3 className="text-lg font-bold font-heading text-slate-900">{uc.heading}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{uc.text}</p>
            </div>
          ))}
        </section>

        {/* Internal Links: Locations + Related Services */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="text-xl font-bold font-heading text-slate-900">
              {service.title} Service Locations in Delhi NCR
            </h2>
            <p className="text-xs text-slate-600">
              Explore city-specific coverage, hubs, and site survey support:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {relatedLocationObjects.map((loc) => (
                <Link
                  key={loc.id}
                  to={loc.path}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-brand-red text-xs font-bold text-slate-800 transition-all"
                >
                  <span className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-brand-red" />
                    CCTV Installation in {loc.cityName}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="text-xl font-bold font-heading text-slate-900">
              Related Security Services
            </h2>
            <p className="text-xs text-slate-600">
              Combine your installation with maintenance, repair, or access control:
            </p>
            <div className="grid grid-cols-1 gap-3">
              {relatedServiceObjects.map((rel) => (
                <Link
                  key={rel.id}
                  to={rel.path}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-brand-red text-xs font-bold text-slate-800 transition-all"
                >
                  <span>{rel.h1}</span>
                  <ChevronRight className="w-4 h-4 text-brand-red" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Conversion Form */}
        <section aria-labelledby="service-quote-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2 id="service-quote-heading" className="text-2xl font-extrabold font-heading text-slate-900">
              Request a Site Survey for {service.title}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Share your property type, city, and security requirements. Our team will contact you to schedule a technical inspection and bill-of-materials quote.
            </p>
            <div className="bg-white border border-slate-200 rounded-2xl p-5 text-xs text-slate-700 space-y-2">
              <p><strong>Office Address:</strong> {BUSINESS_INFO.fullAddress}</p>
              <p><strong>Phone:</strong> <a href={`tel:${selectedCity.phone}`} className="text-brand-red font-bold">{selectedCity.phone}</a></p>
              <p><strong>WhatsApp:</strong> <a href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="text-emerald-700 font-bold">{BUSINESS_INFO.whatsappDisplay}</a></p>
              <p><strong>Email:</strong> <a href={`mailto:${BUSINESS_INFO.email}`} className="text-brand-red font-bold">{BUSINESS_INFO.email}</a></p>
              <p><strong>Working Hours:</strong> {BUSINESS_INFO.workingHoursDisplay}</p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ContactForm prefilledServiceDefault={service.title} />
          </div>
        </section>
      </div>
    </div>
  );
};
