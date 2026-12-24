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
import { SITE_CONFIG } from '../config/siteConfig';
import { PROPERTIES, ENQUIRY_TYPES } from '../data/insyraaData';
import { buildPropertyEnquiryWhatsApp, buildWhatsAppUrl } from '../utils/whatsapp';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  propertyInterest: PROPERTIES[0].title,
  enquiryType: ENQUIRY_TYPES[0],
  message: '',
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  const digitsOnly = values.phone.replace(/\D/g, '');
  if (!digitsOnly || digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid 10–15 digit phone or WhatsApp number.';
  }
  if (!values.message.trim() || values.message.trim().length < 15) {
    errors.message =
      'Please share brief details about your property interest (at least 15 characters).';
  }
  return errors;
}

export default function ContactSection({ preselectedPropertyTitle, prefilledNote }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  useEffect(() => {
    if (preselectedPropertyTitle) {
      setFormData((prev) => ({
        ...prev,
        propertyInterest: preselectedPropertyTitle,
      }));
      setSubmittedData(null);
    }
  }, [preselectedPropertyTitle]);

  useEffect(() => {
    if (prefilledNote) {
      setFormData((prev) => ({ ...prev, message: prefilledNote }));
      setSubmittedData(null);
    }
  }, [prefilledNote]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...formData, [name]: value };
    setFormData(next);
    if (touched[name]) {
      const nextErrs = validateForm(next);
      setErrors((prev) => ({ ...prev, [name]: nextErrs[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextErrs = validateForm(formData);
    setErrors((prev) => ({ ...prev, [name]: nextErrs[name] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, phone: true, message: true });
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmittedData({ ...formData, submittedAt: new Date().toLocaleTimeString() });
  };

  const handleWhatsAppSubmit = () => {
    setTouched({ name: true, email: true, phone: true, message: true });
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    window.open(buildPropertyEnquiryWhatsApp(formData), '_blank', 'noopener,noreferrer');
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setTouched({});
    setSubmittedData(null);
  };

  const inputClass = (field) =>
    `w-full border bg-[#F8F6F0]/60 px-4 py-3 text-sm text-[#171717] placeholder:text-[#171717]/35 focus:bg-white focus:outline-none transition-colors ${
      errors[field] && touched[field]
        ? 'border-rose-500 focus:border-rose-600'
        : 'border-[#171717]/20 focus:border-[#C5A572]'
    }`;

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 bg-[#F8F6F0] text-[#171717] border-t border-[#171717]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <div className="inline-flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#C5A572]" />
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8C7043]">
              Private Concierge
            </span>
          </div>
          <h2 className="mt-4 font-serif-display text-3xl sm:text-5xl font-medium tracking-tight leading-[1.12]">
            Contact &amp;{' '}
            <span className="italic text-[#9E7E4C]">Property Enquiry</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#171717]/70 leading-relaxed">
            Request sample floor-plate dossiers, architectural specifications, or connect
            directly with our advisory desk via WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Direct Concierge Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#171717] text-[#F8F6F0] p-8 border border-[#C5A572]/30">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C5A572]">
                Direct WhatsApp Advisory
              </span>
              <h3 className="mt-3 font-serif-display text-2xl font-medium">
                Connect with INSYRAA Concierge
              </h3>
              <p className="mt-2.5 text-sm text-[#F8F6F0]/70 leading-relaxed">
                Prefer instant correspondence? Message our architectural team directly on
                WhatsApp for sample brochures and site-visit coordination.
              </p>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full inline-flex items-center justify-center gap-2.5 bg-[#C5A572] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] hover:bg-[#F8F6F0] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Message on WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="border border-[#171717]/15 bg-white p-8 space-y-5">
              <h4 className="font-serif-display text-xl font-medium text-[#171717]">
                Studio Coordinates
              </h4>

              <div className="space-y-4 text-sm">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-start gap-3.5 group"
                >
                  <Mail className="h-4 w-4 text-[#C5A572] shrink-0 mt-1" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171717]/50">
                      Email
                    </p>
                    <p className="font-medium text-[#171717] group-hover:text-[#9E7E4C] transition-colors">
                      {SITE_CONFIG.email}
                    </p>
                  </div>
                </a>

                <a href={SITE_CONFIG.phoneHref} className="flex items-start gap-3.5 group">
                  <Phone className="h-4 w-4 text-[#C5A572] shrink-0 mt-1" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171717]/50">
                      Telephone
                    </p>
                    <p className="font-medium text-[#171717] group-hover:text-[#9E7E4C] transition-colors">
                      {SITE_CONFIG.phoneDisplay}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5">
                  <MapPin className="h-4 w-4 text-[#C5A572] shrink-0 mt-1" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171717]/50">
                      Concept Studio
                    </p>
                    <p className="text-[#171717]/80">{SITE_CONFIG.studioAddress}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="h-4 w-4 text-[#C5A572] shrink-0 mt-1" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171717]/50">
                      Gallery Hours
                    </p>
                    <p className="text-[#171717]/80">{SITE_CONFIG.hours}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Validated Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="border border-[#171717]/15 bg-white p-6 sm:p-10">
              {submittedData ? (
                <div className="py-8 text-center space-y-5">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center border border-[#C5A572]/40 bg-[#F8F6F0] text-[#9E7E4C]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8C7043]">
                      Enquiry Recorded • {submittedData.submittedAt}
                    </p>
                    <h3 className="mt-2 font-serif-display text-2xl sm:text-3xl text-[#171717]">
                      Thank You, {submittedData.name}
                    </h3>
                    <p className="mt-2 max-w-md mx-auto text-sm text-[#171717]/70">
                      Your sample enquiry regarding{' '}
                      <span className="font-semibold text-[#171717]">
                        {submittedData.propertyInterest}
                      </span>{' '}
                      has been prepared. You may also forward these details directly via
                      WhatsApp below.
                    </p>
                  </div>

                  <div className="mx-auto max-w-lg border border-[#171717]/12 bg-[#F8F6F0] p-4 text-left text-xs space-y-1.5 text-[#171717]/80">
                    <p>
                      <span className="font-semibold text-[#171717]">Email:</span>{' '}
                      {submittedData.email}
                    </p>
                    <p>
                      <span className="font-semibold text-[#171717]">Phone:</span>{' '}
                      {submittedData.phone}
                    </p>
                    <p>
                      <span className="font-semibold text-[#171717]">Enquiry Type:</span>{' '}
                      {submittedData.enquiryType}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
                    <a
                      href={buildPropertyEnquiryWhatsApp(submittedData)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-[#171717] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F6F0] hover:bg-[#C5A572] hover:text-[#171717] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4 text-[#C5A572]" />
                      Send via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center gap-2 border border-[#171717]/20 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] hover:border-[#C5A572] cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" />
                      New Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-[#171717]/10 pb-4">
                    <h3 className="font-serif-display text-2xl font-medium text-[#171717]">
                      Submit Property Enquiry
                    </h3>
                    <p className="text-xs text-[#171717]/60 mt-1">
                      All fields marked with * are validated before submission.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171717]/80 mb-1.5"
                      >
                        Full Name <span className="text-[#9E7E4C]">*</span>
                      </label>
                      <input
                        id="enquiry-name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="e.g., Aarav Mehta"
                        className={inputClass('name')}
                        aria-invalid={Boolean(errors.name && touched.name)}
                      />
                      {errors.name && touched.name && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171717]/80 mb-1.5"
                      >
                        Email Address <span className="text-[#9E7E4C]">*</span>
                      </label>
                      <input
                        id="enquiry-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="you@domain.com"
                        className={inputClass('email')}
                        aria-invalid={Boolean(errors.email && touched.email)}
                      />
                      {errors.email && touched.email && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171717]/80 mb-1.5"
                      >
                        Phone Number <span className="text-[#9E7E4C]">*</span>
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="+91 98765 43210"
                        className={inputClass('phone')}
                        aria-invalid={Boolean(errors.phone && touched.phone)}
                      />
                      {errors.phone && touched.phone && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-property"
                        className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171717]/80 mb-1.5"
                      >
                        Property of Interest
                      </label>
                      <select
                        id="enquiry-property"
                        name="propertyInterest"
                        value={formData.propertyInterest}
                        onChange={handleChange}
                        className={inputClass('propertyInterest')}
                      >
                        {PROPERTIES.map((prop) => (
                          <option key={prop.id} value={prop.title}>
                            {prop.title} ({prop.category})
                          </option>
                        ))}
                        <option value="General Architectural Portfolio">
                          General Architectural Portfolio
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-type"
                      className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171717]/80 mb-1.5"
                    >
                      Enquiry Type
                    </label>
                    <select
                      id="enquiry-type"
                      name="enquiryType"
                      value={formData.enquiryType}
                      onChange={handleChange}
                      className={inputClass('enquiryType')}
                    >
                      {ENQUIRY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171717]/80 mb-1.5"
                    >
                      Your Requirements <span className="text-[#9E7E4C]">*</span>
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Share preferred bedroom configuration, commercial floor-plate needs, or site visit preferences..."
                      className={inputClass('message')}
                      aria-invalid={Boolean(errors.message && touched.message)}
                    />
                    {errors.message && touched.message && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-600">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 bg-[#171717] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F6F0] hover:bg-[#C5A572] hover:text-[#171717] transition-colors cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      Submit Enquiry
                    </button>

                    <button
                      type="button"
                      onClick={handleWhatsAppSubmit}
                      className="inline-flex items-center justify-center gap-2 border border-[#171717]/25 bg-[#F8F6F0] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] hover:border-[#C5A572] hover:bg-white transition-colors cursor-pointer"
                    >
                      <MessageCircle className="h-4 w-4 text-[#9E7E4C]" />
                      Send on WhatsApp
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
