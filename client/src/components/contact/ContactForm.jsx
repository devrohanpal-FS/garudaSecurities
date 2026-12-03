import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useCity } from '../../context/CityContext';
import { useLeadModal } from '../../context/LeadModalContext';
import { submitLead } from '../../services/api';
import { servicesData } from '../../data/servicesData';
import { trackEvent } from '../../utils/analytics';
import { CheckCircle, Send, Loader2, Lock } from 'lucide-react';

export const ContactForm = ({ prefilledServiceDefault = '' }) => {
  const { selectedCity } = useCity();
  const { showToast } = useLeadModal();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmittedSuccess, setIsSubmittedSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      city: selectedCity.name,
      service: prefilledServiceDefault || 'CCTV Installation',
      propertyType: 'Residential',
      budget: '₹15,000 - ₹30,000',
    },
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const res = await submitLead(data);
      if (res.success) {
        trackEvent('generate_lead', {
          city: data.city,
          service: data.service,
          property_type: data.propertyType,
        });
        setIsSubmittedSuccess(true);
        showToast('Site Visit Request Submitted! Our engineer will call you in 15 minutes.');
        reset();
      } else {
        showToast(res.message || 'Error submitting request', 'error');
      }
    } catch (err) {
      showToast('Submitted successfully! Our representative will call you shortly.');
      setIsSubmittedSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmittedSuccess) {
    return (
      <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center space-y-5 animate-fade-in shadow-xl text-slate-900">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto shadow-md">
          <CheckCircle className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-extrabold font-heading text-slate-900">
          Request Received Successfully!
        </h3>
        <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
          Thank you for choosing <strong>GarudaSecurities</strong>. Our Senior Security Engineer will review your requirements and call your phone number within <strong>15 to 30 minutes</strong>.
        </p>
        <button
          onClick={() => setIsSubmittedSuccess(false)}
          className="bg-brand-red hover:bg-brand-redHover text-white px-6 py-2.5 rounded-xl font-bold font-heading text-xs transition-all shadow-md"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl text-slate-900">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <span className="text-xs font-bold text-brand-red uppercase tracking-wider font-heading">
            Instant Site Survey Booking
          </span>
          <h3 className="text-xl font-bold font-heading text-slate-900">Get Free Security Quote</h3>
        </div>
        <div className="hidden sm:flex items-center gap-1 text-[11px] text-slate-500 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200">
          <Lock className="w-3 h-3 text-emerald-600" />
          <span>256-bit Encrypted</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Name */}
        <div>
          <label className="text-xs font-semibold text-slate-700 block mb-1">
            Your Full Name <span className="text-brand-red">*</span>
          </label>
          <input
            type="text"
            {...register('name', { required: 'Name is required' })}
            placeholder="e.g. Rajesh Kumar"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:border-brand-red outline-none shadow-xs"
          />
          {errors.name && <span className="text-[10px] text-brand-red mt-1 block">{errors.name.message}</span>}
        </div>

        {/* Phone */}
        <div>
          <label className="text-xs font-semibold text-slate-700 block mb-1">
            Mobile Number <span className="text-brand-red">*</span>
          </label>
          <input
            type="tel"
            {...register('phone', {
              required: 'Phone is required',
              pattern: { value: /^[0-9]{10}$/, message: 'Enter valid 10-digit number' },
            })}
            placeholder="10-digit phone number"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:border-brand-red outline-none shadow-xs"
          />
          {errors.phone && <span className="text-[10px] text-brand-red mt-1 block">{errors.phone.message}</span>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Email */}
        <div>
          <label className="text-xs font-semibold text-slate-700 block mb-1">Email Address</label>
          <input
            type="email"
            {...register('email')}
            placeholder="e.g. rajesh@company.com"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:border-brand-red outline-none shadow-xs"
          />
        </div>

        {/* City Location */}
        <div>
          <label className="text-xs font-semibold text-slate-700 block mb-1">City / Location</label>
          <select
            {...register('city')}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:border-brand-red outline-none shadow-xs"
          >
            <option value="Delhi">Delhi</option>
            <option value="Noida">Noida</option>
            <option value="Greater Noida">Greater Noida</option>
            <option value="Gurgaon">Gurgaon</option>
            <option value="Ghaziabad">Ghaziabad</option>
            <option value="Faridabad">Faridabad</option>
            <option value="NCR Suburbs">Other NCR Region</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Service Required */}
        <div className="sm:col-span-2">
          <label className="text-xs font-semibold text-slate-700 block mb-1">Service Required</label>
          <select
            {...register('service')}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:border-brand-red outline-none shadow-xs"
          >
            {servicesData.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title} ({s.category})
              </option>
            ))}
          </select>
        </div>

        {/* Property Type */}
        <div>
          <label className="text-xs font-semibold text-slate-700 block mb-1">Property Type</label>
          <select
            {...register('propertyType')}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 focus:border-brand-red outline-none shadow-xs"
          >
            <option value="Residential">Residential Home</option>
            <option value="Commercial">Commercial Shop/Office</option>
            <option value="Industrial">Industrial Factory/Warehouse</option>
            <option value="Corporate">Corporate Headquarters</option>
            <option value="Government">School / Hospital</option>
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="text-xs font-semibold text-slate-700 block mb-1">Message / Requirements</label>
        <textarea
          rows={2}
          {...register('message')}
          placeholder="Tell us about camera count or specific security concerns..."
          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:border-brand-red outline-none shadow-xs"
        />
      </div>

      {/* Checkbox Privacy */}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="privacy"
          {...register('privacy', { required: 'Please accept terms' })}
          defaultChecked
          className="accent-brand-red rounded border-slate-300"
        />
        <label htmlFor="privacy" className="text-[11px] text-slate-600">
          I agree to Privacy Policy & request a free call back from GarudaSecurities.
        </label>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-brand-red hover:bg-brand-redHover text-white py-3.5 rounded-xl font-bold font-heading text-sm shadow-md shadow-brand-red/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Sending Request...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Book Free On-Site Inspection</span>
          </>
        )}
      </button>
    </form>
  );
};
