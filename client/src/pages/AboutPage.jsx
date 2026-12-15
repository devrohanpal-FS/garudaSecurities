import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/common/SEOHead';
import {
  BUSINESS_INFO,
  STATIC_PAGES_SEO,
  SEO_SERVICES,
  SEO_LOCATIONS,
  SITE_URL,
} from '../data/seoConfig';
import { getBreadcrumbSchema, getOrganizationSchema } from '../utils/schemaGenerator';
import { trackEvent } from '../utils/analytics';
import { buildWhatsAppHref } from '../components/common/StickyFloatingButtons';
import {
  ShieldCheck,
  MapPin,
  PhoneCall,
  Mail,
  Clock,
  MessageSquare,
  CheckCircle2,
  ChevronRight,
  UserCheck,
} from 'lucide-react';

export const AboutPage = () => {
  const pageUrl = `${SITE_URL}${STATIC_PAGES_SEO.about.path}`;
  const breadcrumbs = getBreadcrumbSchema([
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'About Us', url: pageUrl },
  ]);

  const whatsappHref = buildWhatsAppHref(
    'Hello Garuda Security Services,\nI would like to know more about your CCTV & security installation services in Delhi NCR.'
  );

  return (
    <div className="pt-28 pb-20 bg-slate-50 text-slate-900 min-h-screen">
      <SEOHead
        title={STATIC_PAGES_SEO.about.title}
        description={STATIC_PAGES_SEO.about.description}
        canonicalPath={STATIC_PAGES_SEO.about.path}
        schemas={[breadcrumbs, getOrganizationSchema()]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex items-center gap-2">
          <Link to="/" className="hover:text-brand-red">Home</Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold">About Us</span>
        </nav>

        <header className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-xs space-y-5">
          <div className="inline-flex items-center gap-2 bg-red-50 border border-red-200 px-3.5 py-1.5 rounded-full text-xs font-bold text-brand-red">
            <ShieldCheck className="w-4 h-4" />
            <span>{BUSINESS_INFO.experienceYears} Experience in Delhi NCR</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-heading text-slate-900 leading-tight">
            About Garuda Security Services
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-3xl leading-relaxed">
            Founded by <strong>{BUSINESS_INFO.founder}</strong>, {BUSINESS_INFO.name} provides structured CCTV installation, CCTV repair &amp; AMC, audio/video door phones, biometric attendance, and access control solutions across Delhi, Noida, Ghaziabad, Greater Noida, Gurugram, and Faridabad.
          </p>
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-5 shadow-xs">
            <h2 className="text-2xl font-extrabold font-heading text-slate-900">
              Our Approach to Practical Property Security
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              With over <strong>{BUSINESS_INFO.experienceYears}</strong> of field deployment experience across residential builder floors, independent homes, retail showrooms, corporate offices, hospitals, warehouses, and manufacturing units, we focus on clean installation standards rather than quick temporary wiring.
            </p>
            <p className="text-sm text-slate-700 leading-relaxed">
              Every project begins with an honest angle and lighting assessment, pure-copper Cat6 or coaxial cabling inside protective PVC/GI conduits, properly sized surveillance storage, and clear mobile-app handover so homeowners and facility teams can rely on their footage when it matters.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                'Founded & led by Himanshu Pal',
                '8+ Years Delhi NCR field experience',
                'Transparent itemized quotations',
                'Concealed PVC & GI conduit standards',
                'Same-day NCR repair & survey dispatch',
                'Ongoing AMC & standby hardware support',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 bg-slate-50 border border-slate-200 p-3 rounded-xl text-xs font-semibold text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-5 shadow-xs">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="w-11 h-11 rounded-xl bg-red-50 border border-red-200 text-brand-red flex items-center justify-center">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold font-heading text-slate-900">
                  Verified Business Details
                </h2>
                <p className="text-xs text-slate-500">Founder: {BUSINESS_INFO.founder}</p>
              </div>
            </div>

            <div className="space-y-3.5 text-xs text-slate-700">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-red flex-shrink-0 mt-0.5" />
                <span><strong>Address:</strong> {BUSINESS_INFO.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <PhoneCall className="w-4 h-4 text-brand-red flex-shrink-0" />
                <span>
                  <strong>Phone:</strong>{' '}
                  <a
                    href={`tel:${BUSINESS_INFO.telephoneRaw}`}
                    onClick={() => trackEvent('phone_call_click', { source: 'about_page' })}
                    className="text-brand-red font-bold hover:underline"
                  >
                    {BUSINESS_INFO.telephone}
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>
                  <strong>WhatsApp:</strong>{' '}
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { source: 'about_page' })}
                    className="text-emerald-700 font-bold hover:underline"
                  >
                    {BUSINESS_INFO.whatsappDisplay}
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-red flex-shrink-0" />
                <span>
                  <strong>Email:</strong>{' '}
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    onClick={() => trackEvent('email_click', { source: 'about_page' })}
                    className="text-brand-red font-bold hover:underline break-all"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-brand-red flex-shrink-0" />
                <span><strong>Hours:</strong> {BUSINESS_INFO.workingHoursDisplay}</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/contact/"
                className="flex-1 text-center bg-brand-red hover:bg-brand-redHover text-white px-4 py-3 rounded-xl font-bold font-heading text-xs shadow-md"
              >
                Book Site Survey
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { source: 'about_cta' })}
                className="flex-1 text-center bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-xl font-bold font-heading text-xs"
              >
                WhatsApp Now
              </a>
            </div>
          </aside>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="text-xl font-bold font-heading text-slate-900">Core Services Offered</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SEO_SERVICES.map((srv) => (
                <Link
                  key={srv.id}
                  to={srv.path}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-brand-red text-xs font-semibold text-slate-800"
                >
                  <span>{srv.title}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-brand-red" />
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h2 className="text-xl font-bold font-heading text-slate-900">Service Locations Across Delhi NCR</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {SEO_LOCATIONS.map((loc) => (
                <Link
                  key={loc.id}
                  to={loc.path}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-brand-red text-xs font-semibold text-slate-800"
                >
                  <span>CCTV Installation in {loc.cityName}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-brand-red" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
