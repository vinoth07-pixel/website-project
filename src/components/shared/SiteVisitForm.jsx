import React, { useState, useEffect } from 'react';
import { Calendar, Clock, CheckCircle2, AlertCircle, RotateCcw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { api } from '../../lib/api';
import { trackEvent } from '../../lib/analytics';

const TIME_SLOTS = [
  '10:30 AM – 11:30 AM',
  '12:30 PM – 1:30 PM',
  '3:00 PM – 4:00 PM',
  '4:30 PM – 5:30 PM',
];

export default function SiteVisitForm({
  defaultProjectId = '',
  defaultPropertyId = '',
}) {
  const { projects, properties, business } = useApp();
  const todayIso = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState({
    customer_name: '',
    phone: '',
    email: '',
    project_id: defaultProjectId,
    property_id: defaultPropertyId,
    preferred_date: '',
    preferred_time: TIME_SLOTS[0],
    visitors_count: 1,
    visit_mode: 'In-Person Walkthrough',
    notes: '',
    consent: false,
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      project_id: defaultProjectId || prev.project_id,
      property_id: defaultPropertyId || prev.property_id,
    }));
  }, [defaultProjectId, defaultPropertyId]);

  const validateLocal = (vals) => {
    const errs = {};
    if (!vals.customer_name.trim() || vals.customer_name.trim().length < 2) {
      errs.customer_name = 'Full name is required.';
    }
    const digits = vals.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      errs.phone = 'Enter a valid 10–15 digit phone number.';
    }
    if (!vals.preferred_date) {
      errs.preferred_date = 'Please select a preferred visit date.';
    }
    if (!vals.consent) {
      errs.consent = 'Please confirm consent to submit your visit request.';
    }
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    trackEvent('site_visit_submit', {});

    const errs = validateLocal(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    try {
      const res = await api.submitSiteVisit({
        ...form,
        project_id: form.project_id || null,
        property_id: form.property_id || null,
      });
      setReceipt({
        id: res.id,
        status: res.status,
        message: res.message,
        customer_name: form.customer_name,
        preferred_date: form.preferred_date,
        preferred_time: form.preferred_time,
      });
    } catch (err) {
      setServerError(err.message || 'Could not submit site-visit request.');
      if (err.fieldErrors) setErrors(err.fieldErrors);
    } finally {
      setSubmitting(false);
    }
  };

  if (receipt) {
    return (
      <div className="border border-[#171717]/15 bg-white p-8 text-center space-y-5">
        <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#C5A572] bg-[#F8F6F0] text-[#9E7E4C]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <div>
          <span className="inline-block bg-[#171717] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C5A572]">
            Status: {receipt.status}
          </span>
          <h3 className="mt-3 font-serif-display text-2xl text-[#171717]">
            Request Recorded, {receipt.customer_name}
          </h3>
          <p className="mt-2 text-sm text-[#171717]/75 max-w-md mx-auto">
            {receipt.message} Requested slot: <strong>{receipt.preferred_date}</strong> (
            {receipt.preferred_time}). Reference #{receipt.id.slice(0, 8)}.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setReceipt(null)}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#171717]/20 px-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#171717] cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          Request Another Slot
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      onFocus={() => trackEvent('site_visit_start', {})}
      className="border border-[#171717]/15 bg-white p-6 sm:p-8 space-y-4"
    >
      <div className="border-b border-[#171717]/10 pb-3">
        <h3 className="font-serif-display text-2xl font-medium text-[#171717]">
          Request a Site Visit Appointment
        </h3>
        <p className="text-xs text-[#171717]/60 mt-1">
          Requests are marked Pending until availability is verified by our team.
        </p>
      </div>

      {serverError && (
        <div role="alert" className="flex items-center gap-2 border border-rose-300 bg-rose-50 p-3 text-xs text-rose-800">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {serverError}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="sv-name" className="block text-[11px] font-semibold uppercase tracking-[0.14em] mb-1">
            Full Name <span className="text-[#9E7E4C]">*</span>
          </label>
          <input
            id="sv-name"
            type="text"
            value={form.customer_name}
            onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
            placeholder="Your full name"
            className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-3.5 text-sm focus:bg-white focus:border-[#C5A572] focus:outline-none"
          />
          {errors.customer_name && <p className="mt-1 text-xs text-rose-600">{errors.customer_name}</p>}
        </div>

        <div>
          <label htmlFor="sv-phone" className="block text-[11px] font-semibold uppercase tracking-[0.14em] mb-1">
            Phone Number <span className="text-[#9E7E4C]">*</span>
          </label>
          <input
            id="sv-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="10–15 digit phone number"
            className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-3.5 text-sm focus:bg-white focus:border-[#C5A572] focus:outline-none"
          />
          {errors.phone && <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="sv-project" className="block text-[11px] font-semibold uppercase tracking-[0.14em] mb-1">
            Interested Project
          </label>
          <select
            id="sv-project"
            value={form.project_id}
            onChange={(e) => setForm({ ...form, project_id: e.target.value })}
            className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-3.5 text-sm focus:bg-white focus:border-[#C5A572] focus:outline-none"
          >
            <option value="">Select Project (Optional)</option>
            {projects.map((pj) => (
              <option key={pj.id} value={pj.id}>
                {pj.name} ({pj.project_status})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="sv-property" className="block text-[11px] font-semibold uppercase tracking-[0.14em] mb-1">
            Interested Property / Unit Type
          </label>
          <select
            id="sv-property"
            value={form.property_id}
            onChange={(e) => setForm({ ...form, property_id: e.target.value })}
            className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-3.5 text-sm focus:bg-white focus:border-[#C5A572] focus:outline-none"
          >
            <option value="">Select Property (Optional)</option>
            {properties.map((pr) => (
              <option key={pr.id} value={pr.id}>
                {pr.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="sv-date" className="block text-[11px] font-semibold uppercase tracking-[0.14em] mb-1">
            Preferred Date <span className="text-[#9E7E4C]">*</span>
          </label>
          <input
            id="sv-date"
            type="date"
            min={todayIso}
            value={form.preferred_date}
            onChange={(e) => setForm({ ...form, preferred_date: e.target.value })}
            className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-3.5 text-sm focus:bg-white focus:border-[#C5A572] focus:outline-none"
          />
          {errors.preferred_date && <p className="mt-1 text-xs text-rose-600">{errors.preferred_date}</p>}
        </div>

        <div>
          <label htmlFor="sv-time" className="block text-[11px] font-semibold uppercase tracking-[0.14em] mb-1">
            Preferred Time
          </label>
          <select
            id="sv-time"
            value={form.preferred_time}
            onChange={(e) => setForm({ ...form, preferred_time: e.target.value })}
            className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-3.5 text-sm focus:bg-white focus:border-[#C5A572] focus:outline-none"
          >
            {TIME_SLOTS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="sv-visitors" className="block text-[11px] font-semibold uppercase tracking-[0.14em] mb-1">
            Visitors
          </label>
          <input
            id="sv-visitors"
            type="number"
            min={1}
            max={12}
            value={form.visitors_count}
            onChange={(e) => setForm({ ...form, visitors_count: Number(e.target.value) || 1 })}
            className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-3.5 text-sm focus:bg-white focus:border-[#C5A572] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="sv-notes" className="block text-[11px] font-semibold uppercase tracking-[0.14em] mb-1">
          Additional Message (Optional)
        </label>
        <textarea
          id="sv-notes"
          rows={2}
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          placeholder="Any specific floor plan or walkthrough preference..."
          className="w-full border border-[#171717]/20 bg-[#F8F6F0]/60 p-3 text-sm focus:bg-white focus:border-[#C5A572] focus:outline-none"
        />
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
            I consent to {business.name} storing my request to coordinate this site visit.
          </span>
        </label>
        {errors.consent && <p className="mt-1 text-xs text-rose-600">{errors.consent}</p>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#171717] px-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F6F0] hover:bg-[#C5A572] hover:text-[#171717] disabled:opacity-60 transition-colors cursor-pointer"
      >
        <Calendar className="h-4 w-4" />
        {submitting ? 'Submitting Request...' : 'Request Site Visit'}
      </button>
    </form>
  );
}
