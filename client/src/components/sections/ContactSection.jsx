import React from 'react';
import { useCity } from '../../context/CityContext';
import { BUSINESS_INFO } from '../../data/seoConfig';
import { trackEvent } from '../../utils/analytics';
import { buildWhatsAppHref } from '../common/StickyFloatingButtons';
import { ContactForm } from '../contact/ContactForm';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const ContactSection = ({ hideSectionHeading = false }) => {
  const { selectedCity } = useCity();

  return (
    <section id="contact" className="py-20 bg-slate-50 text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Office Info & Map - Light Theme */}
          <div className="lg:col-span-5 space-y-6">
            {!hideSectionHeading && (
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-brand-red font-heading">
                  Contact & Support
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 mt-1">
                  Get In Touch With Our Security Architects
                </h2>
                <p className="text-slate-600 text-sm mt-2">
                  Have questions or need emergency CCTV repairs? Our doorstep engineers cover all areas across Delhi, Noida, Gurgaon, Ghaziabad &amp; Faridabad.
                </p>
              </div>
            )}

            {/* Direct Info Cards */}
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-4 bg-white border border-slate-200 p-4 rounded-2xl shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200 text-brand-red flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-slate-900 text-xs">Headquarters Address</h3>
                  <p className="text-slate-700 text-xs mt-0.5">
                    {BUSINESS_INFO.fullAddress}
                  </p>
                  <span className="text-[10px] text-brand-red font-semibold block mt-1">
                    Serving: {selectedCity.name} ({selectedCity.hubs.slice(0, 3).join(', ')})
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white border border-slate-200 p-4 rounded-2xl shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-slate-900 text-xs">Direct Phone &amp; WhatsApp</h3>
                  <a
                    href={`tel:${BUSINESS_INFO.telephoneRaw}`}
                    onClick={() => trackEvent('phone_call_click', { source: 'contact_section' })}
                    className="text-slate-900 font-extrabold text-sm hover:text-brand-red block"
                  >
                    {BUSINESS_INFO.telephone}
                  </a>
                  <a
                    href={buildWhatsAppHref(
                      'Hello Garuda Security Services,\nI am interested in your CCTV/security solutions.\nPlease contact me regarding pricing and installation.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { source: 'contact_section' })}
                    className="text-emerald-700 font-semibold text-[11px] hover:underline inline-block mt-0.5"
                  >
                    WhatsApp: {BUSINESS_INFO.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white border border-slate-200 p-4 rounded-2xl shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-slate-900 text-xs">Email Desk</h3>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    onClick={() => trackEvent('email_click', { source: 'contact_section' })}
                    className="text-slate-700 text-xs hover:text-brand-red break-all"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                  <p className="text-slate-500 text-[11px]">Quotes & AMC Enquiries</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white border border-slate-200 p-4 rounded-2xl shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-slate-900 text-xs">Working Hours &amp; Support</h3>
                  <p className="text-slate-700 text-xs">{BUSINESS_INFO.workingHoursDisplay}</p>
                  <p className="text-emerald-600 text-[11px] font-bold">24x7 Emergency AMC Line Active</p>
                </div>
              </div>
            </div>

            {/* Embedded Google Maps Placeholder */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-white aspect-video shadow-md">
              <iframe
                title="GarudaSecurities Location Map"
                src="https://maps.google.com/maps?q=E-70%2C+DCM+Colony%2C+Nathupura%2C+Delhi+110084&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};
