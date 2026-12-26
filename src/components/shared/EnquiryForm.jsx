import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, AlertCircle, MessageCircle, RotateCcw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { api } from '../../lib/api';
import { buildConfiguredWhatsAppUrl } from '../../config/business';
import { trackEvent } from '../../lib/analytics';

export default function EnquiryForm({
  defaultPropertyId = '',
  defaultProjectId = '',
  sourcePage = '/',
  heading = 'Submit a Property Enquiry',
}) {
  const { properties, projects, business } = useApp();

  const [form, setForm] = useState({
    customer_name: '',
    phone: '',
    email: '',
    property_id: defaultPropertyId,
    project_id: defaultProjectId,
    budget: '',
    preferred_contact: 'Phone / WhatsApp',
    message: '',
    consent: false,
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedReceipt, setSubmittedReceipt] = useState(null);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      property_id: defaultPropertyId || prev.property_id,
      project_id: defaultProjectId || prev.project_id,
    }));
  }, [defaultPropertyId, defaultProjectId]);

  const validateLocal = (vals) => {
    const errs = {};
    if (!vals.customer_name.trim() || vals.customer_name.trim().length < 2) {
      errs.customer_name = 'Full name is required (at least 2 characters).';
    }
    const digits = vals.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      errs.phone = 'Enter a valid 10–15 digit phone number.';
    }
    if (vals.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(vals.email.trim())) {
      errs.email = 'Enter a valid email address.';
    }
    if (!vals.message.trim() || vals.message.trim().length < 10) {
      errs.message = 'Please enter at least 10 characters about your enquiry.';
    }
    if (!vals.consent) {
      errs.consent = 'Please confirm consent so our team may respond to your enquiry.';
    }
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    trackEvent('enquiry_submit', { sourcePage });

    const localErrs = validateLocal(form);
    setErrors(localErrs);
    if (Object.keys(localErrs).length > 0) {
      trackEvent('enquiry_error', { reason: 'validation' });
      return;
    }

    setSubmitting(true);
    try {
      const result = await api.submitEnquiry({
        ...form,
        property_id: form.property_id || null,
        project_id: form.project_id || null,
        source_page: sourcePage,
      });
      trackEvent('enquiry_success', { sourcePage });
      setSubmittedReceipt({
        id: result.id,
        customer_name: form.customer_name,
        emailNotified: result.emailNotified,
        propertyTitle:
          properties.find((p) => p.id === form.property_id)?.title ||
          projects.find((pj) => pj.id === form.project_id)?.name ||
          'General Portfolio',
      });
    } catch (err) {
      setServerError(err.message || 'Unable to submit enquiry right now.');
      if (err.fieldErrors) setErrors(err.fieldErrors);
      trackEvent('enquiry_error', { reason: 'server' });
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = buildConfiguredWhatsAppUrl(
    business.whatsapp,
    `Hello, I am interested in ${
      properties.find((p) => p.id === form.property_id)?.title ||
      projects.find((pj) => pj.id === form.project_id)?.name ||
      'your properties'
    }. Could you share current availability and official specifications?`
  );

  if (submittedReceipt) {
    return (
      <div className="border border-[#171717]/15 bg-white p-6 sm:p-8 space-y-5 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#C5A572] bg-[#F8F6F0] text-[#9E7E4C]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8C7043]">
            Reference #{submittedReceipt.id.slice(0, 8)}
          </p>
          <h3 className="mt-2 font-serif-display text-2xl text-[#171717]">
            Enquiry Stored, {submittedReceipt.customer_name}
          </h3>
          <p className="mt-2 text-sm text-[#171717]/75 max-w-md mx-auto">
            Your enquiry for{' '}
            <span className="font-semibold text-[#171717]">
              {submittedReceipt.propertyTitle}
            </span>{' '}
            has been saved to our database for review by our team.
            {submittedReceipt.emailNotified
              ? ' An automated notification email has been dispatched.'
              : ''}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-3 pt-1">
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { source: sourcePage })}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#171717] px-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F6F0] hover:bg-[#C5A572] hover:text-[#171717]"
            >
              <MessageCircle className="h-4 w-4 text-[#C5A572]" />
              Continue on WhatsApp
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              setSubmittedReceipt(null);
              setForm((prev) => ({ ...prev, message: '', consent: false }));
            }}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#171717]/20 px-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#171717] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Submit Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      onFocus={() => trackEvent('enquiry_start', { sourcePage })}
      className="border border-[#171717]/15 bg-white p-6 sm:p-8 space-y-4"
    >
      <div className="border-b border-[#171717]/10 pb-3">
        <h3 className="font-serif-display text-2xl font-medium text-[#171717]">
          {heading}
        </h3>
        <p className="text-xs text-[#171717]/60 mt-1">
          Submissions are securely stored in our enquiry database.
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-center gap-2 border border-rose-300 bg-rose-50 px-4 py-3 text-xs text-rose-800"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          {serverError}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-name" className="block text-[11px] font-semibold uppercase tracking-[0.14em] mb-1">
            Name <span className="text-[#9E7E4C]">*</span>
          </label>
          <input
            id="enq-name"
            type="text"
            value={form.customer_name}
            onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
            placeholder="Full name"
            className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-3.5 text-sm focus:bg-white focus:border-[#C5A572] focus:outline-none"
          />
          {errors.customer_name && (
            <p className="mt-1 text-xs text-rose-600">{errors.customer_name}</p>
          )}
        </div>

        <div>
          <label htmlFor="enq-phone" className="block text-[11px] font-semibold uppercase tracking-[0.14em] mb-1">
            Phone <span className="text-[#9E7E4C]">*</span>
          </label>
          <input
            id="enq-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="10–15 digit phone number"
            className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-3.5 text-sm focus:bg-white focus:border-[#C5A572] focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-email" className="block text-[11px] font-semibold uppercase tracking-[0.14em] mb-1">
            Email (Optional)
          </label>
          <input
            id="enq-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@domain.com"
            className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-3.5 text-sm focus:bg-white focus:border-[#C5A572] focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-rose-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="enq-contact-method" className="block text-[11px] font-semibold uppercase tracking-[0.14em] mb-1">
            Preferred Contact Method
          </label>
          <select
            id="enq-contact-method"
            value={form.preferred_contact}
            onChange={(e) => setForm({ ...form, preferred_contact: e.target.value })}
            className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-3.5 text-sm focus:bg-white focus:border-[#C5A572] focus:outline-none"
          >
            <option value="Phone / WhatsApp">Phone / WhatsApp</option>
            <option value="Phone Call">Phone Call</option>
            <option value="Email">Email</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-project" className="block text-[11px] font-semibold uppercase tracking-[0.14em] mb-1">
            Project of Interest
          </label>
          <select
            id="enq-project"
            value={form.project_id}
            onChange={(e) =>
              setForm({ ...form, project_id: e.target.value, property_id: '' })
            }
            className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-3.5 text-sm focus:bg-white focus:border-[#C5A572] focus:outline-none"
          >
            <option value="">General / Any Development</option>
            {projects.map((pj) => (
              <option key={pj.id} value={pj.id}>
                {pj.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="enq-property" className="block text-[11px] font-semibold uppercase tracking-[0.14em] mb-1">
            Property of Interest
          </label>
          <select
            id="enq-property"
            value={form.property_id}
            onChange={(e) => setForm({ ...form, property_id: e.target.value })}
            className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-3.5 text-sm focus:bg-white focus:border-[#C5A572] focus:outline-none"
          >
            <option value="">General / Any Matching Property</option>
            {properties.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="enq-budget" className="block text-[11px] font-semibold uppercase tracking-[0.14em] mb-1">
            Indicative Budget (Optional)
          </label>
          <input
            id="enq-budget"
            type="text"
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            placeholder="e.g., ₹2 Cr – ₹4 Cr"
            className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-3.5 text-sm focus:bg-white focus:border-[#C5A572] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="enq-message" className="block text-[11px] font-semibold uppercase tracking-[0.14em] mb-1">
          Message <span className="text-[#9E7E4C]">*</span>
        </label>
        <textarea
          id="enq-message"
          rows={3}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Share preferred configuration, floor-plan questions, or pricing request..."
          className="w-full border border-[#171717]/20 bg-[#F8F6F0]/60 p-3.5 text-sm focus:bg-white focus:border-[#C5A572] focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-rose-600">{errors.message}</p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-2.5 text-xs text-[#171717]/75 cursor-pointer">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => setForm({ ...form, consent: e.target.checked })}
            className="mt-0.5 h-4 w-4 accent-[#171717]"
          />
          <span>
            I consent to {business.name} storing my contact details to respond to this
            property enquiry in accordance with the Privacy Policy.
          </span>
        </label>
        {errors.consent && (
          <p className="mt-1 text-xs text-rose-600">{errors.consent}</p>
        )}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="flex-1 inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#171717] px-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F6F0] hover:bg-[#C5A572] hover:text-[#171717] disabled:opacity-60 transition-colors cursor-pointer"
        >
          <Send className="h-4 w-4" />
          {submitting ? 'Submitting...' : 'Submit Enquiry'}
        </button>

        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { source: sourcePage })}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#171717]/25 px-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#171717] hover:border-[#C5A572]"
          >
            <MessageCircle className="h-4 w-4 text-[#9E7E4C]" />
            WhatsApp Us
          </a>
        )}
      </div>
    </form>
  );
}
