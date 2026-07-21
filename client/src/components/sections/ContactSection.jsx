import React from 'react';
import { useCity } from '../../context/CityContext';
import { ContactForm } from '../contact/ContactForm';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const ContactSection = () => {
  const { selectedCity } = useCity();

  return (
    <section id="contact" className="py-20 bg-slate-50 text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Office Info & Map - Light Theme */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-red font-heading">
                Contact & Support
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 mt-1">
                Get In Touch With Our Security Architects
              </h2>
              <p className="text-slate-600 text-sm mt-2">
                Have questions or need emergency CCTV repairs? Our doorstep engineers cover all areas across Delhi, Noida, Gurgaon, Ghaziabad & Faridabad.
              </p>
            </div>

            {/* Direct Info Cards */}
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-4 bg-white border border-slate-200 p-4 rounded-2xl shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-200 text-brand-red flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-slate-900 text-xs">Headquarters Address</h4>
                  <p className="text-slate-700 text-xs mt-0.5">
                    Plot 42, Corporate Security Hub, Sector 63, Noida, UP 201301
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
                  <h4 className="font-heading font-bold text-slate-900 text-xs">Direct Phone Hotline</h4>
                  <a href={`tel:${selectedCity.phone}`} className="text-slate-900 font-extrabold text-sm hover:text-brand-red">
                    {selectedCity.phone}
                  </a>
                  <p className="text-slate-500 text-[11px]">Instant Dispatch Senior Engineer</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white border border-slate-200 p-4 rounded-2xl shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-slate-900 text-xs">Email Desk</h4>
                  <a href="mailto:info@garudasecurities.com" className="text-slate-700 text-xs hover:text-brand-red">
                    info@garudasecurities.com
                  </a>
                  <p className="text-slate-500 text-[11px]">Quotes & AMC Enquiries</p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white border border-slate-200 p-4 rounded-2xl shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-slate-900 text-xs">Working Hours & Breakdown</h4>
                  <p className="text-slate-700 text-xs">Mon - Sun: 8:00 AM to 9:00 PM</p>
                  <p className="text-emerald-600 text-[11px] font-bold">24x7 Emergency AMC Line Active</p>
                </div>
              </div>
            </div>

            {/* Embedded Google Maps Placeholder */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-white aspect-video shadow-md">
              <iframe
                title="GarudaSecurities Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14008.114777592398!2d77.374929!3d28.627931!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5456ef36d9f%3A0x3b719460a8f90248!2sSector%2063%2C%20Noida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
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
