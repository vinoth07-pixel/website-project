import React, { useState, useEffect } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  RotateCcw,
} from 'lucide-react';
import { AGENCY_CONFIG, WEBSITE_TYPES } from '../data/agencyData';
import { buildProjectEnquiryWhatsApp, buildWhatsAppUrl } from '../utils/whatsapp';

const INITIAL_FORM = {
  name: '',
  businessName: '',
  email: '',
  phone: '',
  websiteType: WEBSITE_TYPES[0],
  requirements: '',
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!values.businessName.trim() || values.businessName.trim().length < 2) {
    errors.businessName = 'Please enter your institute, school, or business name.';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid business or personal email address.';
  }
  const digitsOnly = values.phone.replace(/\D/g, '');
  if (!digitsOnly || digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid 10–15 digit phone or WhatsApp number.';
  }
  if (!values.websiteType) {
    errors.websiteType = 'Please select your website category.';
  }
  if (!values.requirements.trim() || values.requirements.trim().length < 15) {
    errors.requirements =
      'Please share a brief overview of your requirements (at least 15 characters).';
  }
  return errors;
}

export default function ContactSection({ preselectedType, prefilledNote, formRef }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  useEffect(() => {
    if (preselectedType) {
      setFormData((prev) => ({ ...prev, websiteType: preselectedType }));
      setSubmittedData(null);
    }
  }, [preselectedType]);

  useEffect(() => {
    if (prefilledNote) {
      setFormData((prev) => ({
        ...prev,
        requirements: prefilledNote,
      }));
      setSubmittedData(null);
    }
  }, [prefilledNote]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextValues = { ...formData, [name]: value };
    setFormData(nextValues);

    if (touched[name]) {
      const nextErrors = validateForm(nextValues);
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextErrors = validateForm(formData);
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = {
      name: true,
      businessName: true,
      email: true,
      phone: true,
      websiteType: true,
      requirements: true,
    };
    setTouched(allTouched);
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmittedData({ ...formData, submittedAt: new Date().toLocaleTimeString() });
  };

  const handleWhatsAppEnquiry = () => {
    const allTouched = {
      name: true,
      businessName: true,
      email: true,
      phone: true,
      websiteType: true,
      requirements: true,
    };
    setTouched(allTouched);
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const url = buildProjectEnquiryWhatsApp(formData);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setTouched({});
    setSubmittedData(null);
  };

  const inputBaseClass = (fieldName) =>
    `w-full rounded-xl border bg-[#F8F7F4]/70 px-4 py-3 text-sm text-[#0F1115] placeholder:text-zinc-400 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
      errors[fieldName] && touched[fieldName]
        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
        : 'border-zinc-200 focus:border-indigo-500 focus:ring-indigo-100'
    }`;

  return (
    <section
      id="contact"
      ref={formRef}
      className="py-20 sm:py-28 bg-white border-t border-zinc-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="reveal max-w-2xl mb-14">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/70 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-indigo-700">
            Start Your Project
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[#0F1115] leading-[1.12]">
            Let’s Build a Website That{' '}
            <span className="font-editorial italic font-normal text-indigo-600">
              Brings You Clients
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed">
            Share your goals below for a free 30-minute strategy consultation and custom quote, or
            message us directly on WhatsApp for an immediate reply.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Contact & WhatsApp Card */}
          <div className="lg:col-span-5 space-y-6 reveal">
            {/* Highlighted WhatsApp Conversion Card */}
            <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#0B3B2B] via-[#0F4D38] to-[#065F46] p-7 text-white shadow-xl">
              <div className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-emerald-400/20 blur-2xl" />

              <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1 text-xs font-semibold text-emerald-200 border border-white/10">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse-soft" />
                {AGENCY_CONFIG.responseTime}
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold">
                Prefer a Quick WhatsApp Chat?
              </h3>
              <p className="mt-2 text-sm text-emerald-100/90 leading-relaxed">
                Speak directly with our lead web strategist to discuss pricing, timeline, and live
                demos for your coaching centre, school, college, or university website.
              </p>

              <a
                href={buildWhatsAppUrl(
                  'Hi VerveCraft Studio! I would like to book a free consultation for a new website.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-emerald-900 shadow-lg hover:bg-emerald-50 transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-emerald-600" />
                Chat on WhatsApp Now
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            {/* Direct Contact Options */}
            <div className="rounded-[26px] border border-zinc-200/80 bg-[#F8F7F4] p-7 space-y-5">
              <h4 className="font-display text-base font-bold text-[#0F1115]">
                Direct Contact Information
              </h4>

              <div className="space-y-4">
                <a
                  href={`mailto:${AGENCY_CONFIG.email}`}
                  className="flex items-start gap-3.5 group"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-zinc-200 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Email Us
                    </p>
                    <p className="text-sm font-semibold text-[#0F1115] group-hover:text-indigo-600 transition-colors">
                      {AGENCY_CONFIG.email}
                    </p>
                  </div>
                </a>

                <a
                  href={AGENCY_CONFIG.phoneHref}
                  className="flex items-start gap-3.5 group"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-zinc-200 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Call / Direct Line
                    </p>
                    <p className="text-sm font-semibold text-[#0F1115] group-hover:text-indigo-600 transition-colors">
                      {AGENCY_CONFIG.phoneDisplay}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-zinc-200 text-indigo-600">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Studio Location
                    </p>
                    <p className="text-sm font-medium text-zinc-700">
                      {AGENCY_CONFIG.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-zinc-200 text-indigo-600">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      Consultation Hours
                    </p>
                    <p className="text-sm font-medium text-zinc-700">
                      {AGENCY_CONFIG.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Enquiry Form */}
          <div className="lg:col-span-7 reveal">
            <div className="rounded-[28px] border border-zinc-200/90 bg-white p-6 sm:p-9 shadow-[0_24px_60px_-24px_rgba(15,17,21,0.12)]">
              {submittedData ? (
                <div className="py-6 text-center space-y-5 animate-fade-up">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <div>
                    <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700">
                      Enquiry Received • {submittedData.submittedAt}
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-bold text-[#0F1115]">
                      Thank you, {submittedData.name}!
                    </h3>
                    <p className="mt-2 max-w-md mx-auto text-sm text-zinc-600">
                      We’ve received your request for{' '}
                      <span className="font-semibold text-[#0F1115]">
                        {submittedData.businessName}
                      </span>{' '}
                      ({submittedData.websiteType}). Our strategist will reach out to{' '}
                      <span className="font-semibold text-[#0F1115]">
                        {submittedData.email}
                      </span>{' '}
                      within 2 business hours.
                    </p>
                  </div>

                  {/* Summary Receipt */}
                  <div className="mx-auto max-w-lg rounded-2xl border border-zinc-200 bg-[#F8F7F4] p-4 text-left text-xs space-y-1.5 text-zinc-700">
                    <p>
                      <span className="font-bold text-[#0F1115]">Phone:</span>{' '}
                      {submittedData.phone}
                    </p>
                    <p>
                      <span className="font-bold text-[#0F1115]">Project Scope:</span>{' '}
                      {submittedData.requirements}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <a
                      href={buildProjectEnquiryWhatsApp(submittedData)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Also Send on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#0F1115]">
                        Project Enquiry Form
                      </h3>
                      <p className="text-xs text-zinc-500 mt-0.5">
                        Get a tailored website roadmap &amp; transparent cost estimate.
                      </p>
                    </div>
                    <span className="hidden sm:inline-flex rounded-full bg-[#F8F7F4] border border-zinc-200 px-3 py-1 text-[11px] font-semibold text-zinc-600">
                      Free Consultation
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-zinc-700 mb-1.5"
                      >
                        Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="e.g., Arjun Sharma"
                        className={inputBaseClass('name')}
                        aria-invalid={Boolean(errors.name && touched.name)}
                      />
                      {errors.name && touched.name && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Business Name */}
                    <div>
                      <label
                        htmlFor="contact-business"
                        className="block text-xs font-semibold text-zinc-700 mb-1.5"
                      >
                        Business Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="contact-business"
                        name="businessName"
                        type="text"
                        value={formData.businessName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="e.g., Horizon Coaching / Oakridge School"
                        className={inputBaseClass('businessName')}
                        aria-invalid={Boolean(
                          errors.businessName && touched.businessName
                        )}
                      />
                      {errors.businessName && touched.businessName && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.businessName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-zinc-700 mb-1.5"
                      >
                        Email <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="you@organization.com"
                        className={inputBaseClass('email')}
                        aria-invalid={Boolean(errors.email && touched.email)}
                      />
                      {errors.email && touched.email && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold text-zinc-700 mb-1.5"
                      >
                        Phone Number <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="+91 98765 43210"
                        className={inputBaseClass('phone')}
                        aria-invalid={Boolean(errors.phone && touched.phone)}
                      />
                      {errors.phone && touched.phone && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Website Type */}
                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-xs font-semibold text-zinc-700 mb-1.5"
                    >
                      Website Type <span className="text-rose-500">*</span>
                    </label>
                    <select
                      id="contact-type"
                      name="websiteType"
                      value={formData.websiteType}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={inputBaseClass('websiteType')}
                    >
                      {WEBSITE_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Project Requirements */}
                  <div>
                    <label
                      htmlFor="contact-requirements"
                      className="block text-xs font-semibold text-zinc-700 mb-1.5"
                    >
                      Project Requirements <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      id="contact-requirements"
                      name="requirements"
                      rows={4}
                      value={formData.requirements}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Tell us about your institute goals, pages needed (e.g., course batches, topper results, admissions portal), and target launch timeline..."
                      className={inputBaseClass('requirements')}
                      aria-invalid={Boolean(
                        errors.requirements && touched.requirements
                      )}
                    />
                    {errors.requirements && touched.requirements && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {errors.requirements}
                      </p>
                    )}
                  </div>

                  {/* Form Submit & WhatsApp Actions */}
                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F1115] px-5 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-indigo-600 transition-colors cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      Send Project Enquiry
                    </button>

                    <button
                      type="button"
                      onClick={handleWhatsAppEnquiry}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3.5 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors cursor-pointer"
                    >
                      <MessageCircle className="h-4 w-4 text-emerald-600" />
                      Send Enquiry on WhatsApp
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
