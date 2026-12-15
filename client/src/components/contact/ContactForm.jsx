import React, { useId, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useLocation } from 'react-router-dom';
import { useCity } from '../../context/CityContext';
import { useLeadModal } from '../../context/LeadModalContext';
import { BUSINESS_INFO } from '../../data/seoConfig';
import { submitLead } from '../../services/api';
import { trackEvent } from '../../utils/analytics';
import { CheckCircle, AlertCircle, Send, Loader2, Lock, PhoneCall, MessageSquare } from 'lucide-react';

export const PROPERTY_TYPES = [
  'Home',
  'Office',
  'Warehouse',
  'Factory',
  'School / College',
  'Hospital',
  'Housing Society',
  'Retail Store',
  'Other',
];

export const SERVICE_OPTIONS = [
  'CCTV Camera Installation',
  'CCTV Repair',
  'CCTV AMC',
  'Audio Door Phone',
  'Video Door Phone',
  'Video Intercom',
  'Access Control System',
  'Biometric Attendance',
  'Commercial CCTV',
  'Warehouse CCTV',
  'Industrial Surveillance',
  'Other Available Services',
];

const CITIES = [
  'Delhi',
  'Noida',
  'Ghaziabad',
  'Greater Noida',
  'Gurugram',
  'Faridabad',
  'Other Delhi NCR',
];

const normalizeServiceDefault = (prefilled) => {
  if (!prefilled) return 'CCTV Camera Installation';
  if (SERVICE_OPTIONS.includes(prefilled)) return prefilled;
  const lower = prefilled.toLowerCase();
  if (lower.includes('repair')) return 'CCTV Repair';
  if (lower.includes('amc')) return 'CCTV AMC';
  if (lower.includes('audio')) return 'Audio Door Phone';
  if (lower.includes('intercom')) return 'Video Intercom';
  if (lower.includes('door phone')) return 'Video Door Phone';
  if (lower.includes('access')) return 'Access Control System';
  if (lower.includes('biometric')) return 'Biometric Attendance';
  if (lower.includes('warehouse')) return 'Warehouse CCTV';
  if (lower.includes('industrial') || lower.includes('factory')) return 'Industrial Surveillance';
  if (lower.includes('commercial') || lower.includes('office') || lower.includes('society')) return 'Commercial CCTV';
  return 'CCTV Camera Installation';
};

const normalizeCityDefault = (cityName) => {
  if (!cityName) return 'Delhi';
  if (cityName === 'Gurgaon') return 'Gurugram';
  if (CITIES.includes(cityName)) return cityName;
  return 'Other Delhi NCR';
};

const isValidIndianMobile = (raw = '') => {
  const digits = String(raw).replace(/\D/g, '');
  const ten =
    digits.length === 12 && digits.startsWith('91')
      ? digits.slice(2)
      : digits.length === 11 && digits.startsWith('0')
      ? digits.slice(1)
      : digits;
  return /^[6-9]\d{9}$/.test(ten);
};

export const ContactForm = ({
  prefilledServiceDefault = '',
  requireEmail = false,
  isServicePage = false,
}) => {
  const formId = useId();
  const { pathname } = useLocation();
  const { selectedCity } = useCity();
  const { showToast } = useLeadModal();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmittedSuccess, setIsSubmittedSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      city: normalizeCityDefault(selectedCity?.name),
      service: normalizeServiceDefault(prefilledServiceDefault),
      propertyType: 'Home',
      website: '',
    },
  });

  const onSubmit = async (data) => {
    if (isSubmitting) return;
    setSubmitError('');
    setIsSubmitting(true);

    try {
      const payload = {
        name: data.name.trim(),
        phone: data.phone.trim(),
        email: (data.email || '').trim(),
        city: data.city,
        propertyType: data.propertyType,
        service: data.service,
        message: (data.message || '').trim(),
        website: data.website || '',
        requireEmail,
        sourcePage: pathname || '/',
      };

      const res = await submitLead(payload);
      if (res.success) {
        trackEvent('contact_form_submit_success', {
          city: payload.city,
          service: payload.service,
          property_type: payload.propertyType,
          source_page: payload.sourcePage,
        });
        if (isServicePage) {
          trackEvent('service_page_enquiry', {
            service: payload.service,
            city: payload.city,
          });
        }
        setIsSubmittedSuccess(true);
        showToast('Enquiry sent successfully! Our team will contact you shortly.');
        reset({
          name: '',
          phone: '',
          email: '',
          city: normalizeCityDefault(selectedCity?.name),
          service: normalizeServiceDefault(prefilledServiceDefault),
          propertyType: 'Home',
          message: '',
          website: '',
        });
      } else {
        const msg =
          res.message ||
          'Unable to submit your enquiry right now. Please call or WhatsApp +91 87662 69731.';
        setSubmitError(msg);
        trackEvent('contact_form_submit_error', {
          reason: res.code || 'api_error',
          source_page: payload.sourcePage,
        });
        showToast(msg, 'error');
      }
    } catch {
      const msg =
        'Unable to submit your enquiry right now. Please call or WhatsApp +91 87662 69731.';
      setSubmitError(msg);
      trackEvent('contact_form_submit_error', {
        reason: 'network_exception',
        source_page: pathname || '/',
      });
      showToast(msg, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmittedSuccess) {
    return (
      <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center space-y-5 shadow-xl text-slate-900">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto shadow-md">
          <CheckCircle className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-extrabold font-heading text-slate-900">
          Enquiry Sent Successfully
        </h3>
        <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
          Thank you for contacting <strong>{BUSINESS_INFO.name}</strong>. Your enquiry has been delivered to our team and we will reach out shortly.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => setIsSubmittedSuccess(false)}
            className="bg-brand-red hover:bg-brand-redHover text-white px-6 py-2.5 rounded-xl font-bold font-heading text-xs transition-all shadow-md"
          >
            Submit Another Enquiry
          </button>
          <a
            href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
              'Hello Garuda Security Services,\nI just submitted an enquiry on your website and would like to connect regarding installation/service.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { source: 'form_success_cta' })}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl font-bold font-heading text-xs inline-flex items-center gap-1.5"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Message on WhatsApp</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl text-slate-900"
    >
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <span className="text-xs font-bold text-brand-red uppercase tracking-wider font-heading">
            Site Survey &amp; Quote Request
          </span>
          <h3 className="text-xl font-bold font-heading text-slate-900">
            Request Free Security Consultation
          </h3>
        </div>
        <div className="hidden sm:flex items-center gap-1 text-[11px] text-slate-500 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200">
          <Lock className="w-3 h-3 text-emerald-600" />
          <span>Direct Enquiry</span>
        </div>
      </div>

      {/* Honeypot anti-spam field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${formId}-website`}>Leave this field blank</label>
        <input
          id={`${formId}-website`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('website')}
        />
      </div>

      {submitError && (
        <div
          role="alert"
          className="bg-red-50 border border-red-200 rounded-2xl p-4 text-xs text-red-900 space-y-3"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-brand-red flex-shrink-0 mt-0.5" />
            <p className="font-semibold leading-relaxed">{submitError}</p>
          </div>
          <div className="flex flex-wrap gap-2 pl-6">
            <a
              href={`tel:${BUSINESS_INFO.telephoneRaw}`}
              onClick={() => trackEvent('phone_call_click', { source: 'form_error_fallback' })}
              className="inline-flex items-center gap-1.5 bg-slate-900 text-white px-3.5 py-1.5 rounded-lg font-bold"
            >
              <PhoneCall className="w-3.5 h-3.5 text-brand-red" />
              <span>Call {BUSINESS_INFO.telephone}</span>
            </a>
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                'Hello Garuda Security Services,\nI am interested in your CCTV/security solutions.\nPlease contact me regarding pricing and installation.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { source: 'form_error_fallback' })}
              className="inline-flex items-center gap-1.5 bg-emerald-600 text-white px-3.5 py-1.5 rounded-lg font-bold"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp {BUSINESS_INFO.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Full Name */}
        <div>
          <label htmlFor={`${formId}-name`} className="text-xs font-semibold text-slate-700 block mb-1">
            Full Name <span className="text-brand-red">*</span>
          </label>
          <input
            id={`${formId}-name`}
            type="text"
            autoComplete="name"
            {...register('name', {
              required: 'Full name is required',
              minLength: { value: 2, message: 'Enter at least 2 characters' },
              maxLength: { value: 100, message: 'Name is too long' },
            })}
            placeholder="e.g. Rajesh Kumar"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:border-brand-red outline-none shadow-xs"
          />
          {errors.name && (
            <span className="text-[11px] text-brand-red mt-1 block">{errors.name.message}</span>
          )}
        </div>

        {/* Mobile Number */}
        <div>
          <label htmlFor={`${formId}-phone`} className="text-xs font-semibold text-slate-700 block mb-1">
            Mobile Number <span className="text-brand-red">*</span>
          </label>
          <input
            id={`${formId}-phone`}
            type="tel"
            autoComplete="tel"
            {...register('phone', {
              required: 'Mobile number is required',
              validate: (value) =>
                isValidIndianMobile(value) || 'Enter a valid 10-digit Indian mobile number',
            })}
            placeholder="e.g. 9876543210 or +91 9876543210"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:border-brand-red outline-none shadow-xs"
          />
          {errors.phone && (
            <span className="text-[11px] text-brand-red mt-1 block">{errors.phone.message}</span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Email Address */}
        <div>
          <label htmlFor={`${formId}-email`} className="text-xs font-semibold text-slate-700 block mb-1">
            Email Address {requireEmail && <span className="text-brand-red">*</span>}
          </label>
          <input
            id={`${formId}-email`}
            type="email"
            autoComplete="email"
            {...register('email', {
              required: requireEmail ? 'Email address is required' : false,
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
                message: 'Enter a valid email address',
              },
            })}
            placeholder="e.g. name@company.com"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:border-brand-red outline-none shadow-xs"
          />
          {errors.email && (
            <span className="text-[11px] text-brand-red mt-1 block">{errors.email.message}</span>
          )}
        </div>

        {/* City / Location */}
        <div>
          <label htmlFor={`${formId}-city`} className="text-xs font-semibold text-slate-700 block mb-1">
            City / Location <span className="text-brand-red">*</span>
          </label>
          <select
            id={`${formId}-city`}
            {...register('city', { required: 'Please select your city' })}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:border-brand-red outline-none shadow-xs"
          >
            {CITIES.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          {errors.city && (
            <span className="text-[11px] text-brand-red mt-1 block">{errors.city.message}</span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Service Required */}
        <div>
          <label htmlFor={`${formId}-service`} className="text-xs font-semibold text-slate-700 block mb-1">
            Service Required <span className="text-brand-red">*</span>
          </label>
          <select
            id={`${formId}-service`}
            {...register('service', { required: 'Please select a service' })}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:border-brand-red outline-none shadow-xs"
          >
            {SERVICE_OPTIONS.map((srv) => (
              <option key={srv} value={srv}>
                {srv}
              </option>
            ))}
          </select>
          {errors.service && (
            <span className="text-[11px] text-brand-red mt-1 block">{errors.service.message}</span>
          )}
        </div>

        {/* Property Type */}
        <div>
          <label htmlFor={`${formId}-property`} className="text-xs font-semibold text-slate-700 block mb-1">
            Property Type <span className="text-brand-red">*</span>
          </label>
          <select
            id={`${formId}-property`}
            {...register('propertyType', { required: 'Please select property type' })}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:border-brand-red outline-none shadow-xs"
          >
            {PROPERTY_TYPES.map((prop) => (
              <option key={prop} value={prop}>
                {prop}
              </option>
            ))}
          </select>
          {errors.propertyType && (
            <span className="text-[11px] text-brand-red mt-1 block">{errors.propertyType.message}</span>
          )}
        </div>
      </div>

      {/* Project Description */}
      <div>
        <label htmlFor={`${formId}-message`} className="text-xs font-semibold text-slate-700 block mb-1">
          Project Description (Optional)
        </label>
        <textarea
          id={`${formId}-message`}
          rows={3}
          {...register('message', {
            maxLength: { value: 2000, message: 'Keep description under 2000 characters' },
          })}
          placeholder="Share camera count, area/locality, or specific installation/repair requirements..."
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:border-brand-red outline-none shadow-xs"
        />
        {errors.message && (
          <span className="text-[11px] text-brand-red mt-1 block">{errors.message.message}</span>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-brand-red hover:bg-brand-redHover text-white py-3.5 rounded-xl font-bold font-heading text-sm shadow-md shadow-brand-red/20 transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Sending Enquiry...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Submit Enquiry</span>
          </>
        )}
      </button>
    </form>
  );
};
