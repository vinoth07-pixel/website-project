import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  MapPin,
  Video,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import { PROPERTIES, VISIT_TIME_SLOTS } from '../data/insyraaData';
import { buildSiteVisitWhatsApp } from '../utils/whatsapp';

export default function SiteVisitSection({ preselectedPropertyId }) {
  const todayIso = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState({
    propertyId: PROPERTIES[0].id,
    visitMode: 'In-Person Walkthrough',
    preferredDate: '',
    preferredSlot: VISIT_TIME_SLOTS[0],
    name: '',
    phone: '',
  });
  const [errors, setErrors] = useState({});
  const [confirmedVisit, setConfirmedVisit] = useState(null);

  useEffect(() => {
    if (preselectedPropertyId) {
      setForm((prev) => ({ ...prev, propertyId: preselectedPropertyId }));
      setConfirmedVisit(null);
    }
  }, [preselectedPropertyId]);

  const selectedProperty =
    PROPERTIES.find((p) => p.id === form.propertyId) || PROPERTIES[0];

  const validate = (vals) => {
    const errs = {};
    if (!vals.name.trim() || vals.name.trim().length < 2) {
      errs.name = 'Please enter your full name.';
    }
    const digits = vals.phone.replace(/\D/g, '');
    if (!digits || digits.length < 10 || digits.length > 15) {
      errs.phone = 'Please enter a valid 10–15 digit phone number.';
    }
    if (!vals.preferredDate) {
      errs.preferredDate = 'Please select a preferred visit date.';
    }
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setConfirmedVisit({
      ...form,
      propertyTitle: selectedProperty.title,
    });
  };

  const handleWhatsAppBooking = () => {
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const url = buildSiteVisitWhatsApp({
      name: form.name,
      phone: form.phone,
      propertyTitle: selectedProperty.title,
      preferredDate: form.preferredDate,
      preferredSlot: form.preferredSlot,
      visitMode: form.visitMode,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="site-visit"
      className="py-24 sm:py-32 bg-[#171717] text-[#F8F6F0] relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Preview Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C5A572]" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C5A572]">
                Private Walkthroughs
              </span>
            </div>

            <h2 className="font-serif-display text-3xl sm:text-5xl font-medium tracking-tight leading-[1.12]">
              Schedule a{' '}
              <span className="italic text-[#C5A572]">Site Visit</span>
            </h2>

            <p className="text-sm sm:text-base text-[#F8F6F0]/75 leading-relaxed">
              Experience spatial proportion, daylight orientation, and stone finishes
              firsthand—or request a guided private virtual walkthrough with our
              architectural concierge.
            </p>

            {/* Selected Property Preview Frame */}
            <div className="border border-[#F8F6F0]/15 bg-[#202020] p-3">
              <div className="overflow-hidden aspect-[16/10] bg-[#262626]">
                <img
                  src={selectedProperty.image}
                  alt={selectedProperty.title}
                  className="h-full w-full object-cover transition-all duration-500"
                />
              </div>
              <div className="p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C5A572]">
                    {selectedProperty.category} • {selectedProperty.status}
                  </p>
                  <p className="font-serif-display text-lg text-[#F8F6F0] mt-0.5">
                    {selectedProperty.title}
                  </p>
                </div>
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#F8F6F0]/60">
                  {selectedProperty.code}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Interactive Booking Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="lg:col-span-7"
          >
            <div className="border border-[#F8F6F0]/15 bg-[#202020] p-6 sm:p-10">
              {confirmedVisit ? (
                <div className="py-6 text-center space-y-5">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center border border-[#C5A572]/40 bg-[#C5A572]/15 text-[#C5A572]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C5A572]">
                      Sample Visit Request Recorded
                    </p>
                    <h3 className="mt-2 font-serif-display text-2xl sm:text-3xl text-[#F8F6F0]">
                      We Look Forward to Hosting You, {confirmedVisit.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#F8F6F0]/75 max-w-md mx-auto">
                      Requested a{' '}
                      <span className="text-[#F8F6F0] font-semibold">
                        {confirmedVisit.visitMode}
                      </span>{' '}
                      for{' '}
                      <span className="text-[#C5A572] font-semibold">
                        {confirmedVisit.propertyTitle}
                      </span>{' '}
                      on {confirmedVisit.preferredDate} ({confirmedVisit.preferredSlot}).
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
                    <a
                      href={buildSiteVisitWhatsApp(confirmedVisit)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-[#C5A572] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] hover:bg-[#F8F6F0] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Confirm via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setConfirmedVisit(null)}
                      className="inline-flex items-center justify-center gap-2 border border-[#F8F6F0]/25 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F6F0] hover:border-[#C5A572] cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Modify Schedule
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Visit Mode Selector */}
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C5A572] mb-2.5">
                      01. Select Visit Format
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { label: 'In-Person Walkthrough', icon: MapPin },
                        { label: 'Private Virtual Tour', icon: Video },
                      ].map((mode) => {
                        const Icon = mode.icon;
                        const active = form.visitMode === mode.label;
                        return (
                          <button
                            key={mode.label}
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({ ...prev, visitMode: mode.label }))
                            }
                            className={`flex items-center gap-3 border px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                              active
                                ? 'border-[#C5A572] bg-[#C5A572]/15 text-[#F8F6F0]'
                                : 'border-[#F8F6F0]/15 bg-[#171717] text-[#F8F6F0]/70 hover:border-[#F8F6F0]/35'
                            }`}
                          >
                            <Icon className="h-4 w-4 text-[#C5A572]" />
                            {mode.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Property & Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="visit-property"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F8F6F0]/75 mb-2"
                      >
                        02. Sample Development
                      </label>
                      <select
                        id="visit-property"
                        value={form.propertyId}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, propertyId: e.target.value }))
                        }
                        className="w-full border border-[#F8F6F0]/20 bg-[#171717] px-4 py-3 text-sm text-[#F8F6F0] focus:border-[#C5A572] focus:outline-none"
                      >
                        {PROPERTIES.map((prop) => (
                          <option key={prop.id} value={prop.id}>
                            {prop.title} ({prop.category})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="visit-date"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F8F6F0]/75 mb-2"
                      >
                        03. Preferred Date <span className="text-[#C5A572]">*</span>
                      </label>
                      <div className="relative">
                        <input
                          id="visit-date"
                          type="date"
                          min={todayIso}
                          value={form.preferredDate}
                          onChange={(e) => {
                            setForm((prev) => ({
                              ...prev,
                              preferredDate: e.target.value,
                            }));
                            setErrors((prev) => ({ ...prev, preferredDate: '' }));
                          }}
                          className="w-full border border-[#F8F6F0]/20 bg-[#171717] px-4 py-3 text-sm text-[#F8F6F0] focus:border-[#C5A572] focus:outline-none [color-scheme:dark]"
                        />
                      </div>
                      {errors.preferredDate && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Time Slots */}
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F8F6F0]/75 mb-2.5">
                      04. Preferred Time Window
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {VISIT_TIME_SLOTS.map((slot) => {
                        const active = form.preferredSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({ ...prev, preferredSlot: slot }))
                            }
                            className={`flex items-center gap-2 border px-3.5 py-2.5 text-xs transition-colors cursor-pointer ${
                              active
                                ? 'border-[#C5A572] bg-[#C5A572] text-[#171717] font-semibold'
                                : 'border-[#F8F6F0]/15 bg-[#171717] text-[#F8F6F0]/75 hover:border-[#F8F6F0]/35'
                            }`}
                          >
                            <Clock className="h-3.5 w-3.5 shrink-0" />
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Visitor Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="visit-name"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F8F6F0]/75 mb-2"
                      >
                        Your Name <span className="text-[#C5A572]">*</span>
                      </label>
                      <input
                        id="visit-name"
                        type="text"
                        placeholder="Full name"
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          setErrors((prev) => ({ ...prev, name: '' }));
                        }}
                        className="w-full border border-[#F8F6F0]/20 bg-[#171717] px-4 py-3 text-sm text-[#F8F6F0] placeholder:text-[#F8F6F0]/35 focus:border-[#C5A572] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="visit-phone"
                        className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F8F6F0]/75 mb-2"
                      >
                        Phone / WhatsApp <span className="text-[#C5A572]">*</span>
                      </label>
                      <input
                        id="visit-phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, phone: e.target.value }));
                          setErrors((prev) => ({ ...prev, phone: '' }));
                        }}
                        className="w-full border border-[#F8F6F0]/20 bg-[#171717] px-4 py-3 text-sm text-[#F8F6F0] placeholder:text-[#F8F6F0]/35 focus:border-[#C5A572] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 bg-[#C5A572] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] hover:bg-[#F8F6F0] transition-colors cursor-pointer"
                    >
                      <Calendar className="h-4 w-4" />
                      Reserve Private Visit
                    </button>

                    <button
                      type="button"
                      onClick={handleWhatsAppBooking}
                      className="inline-flex items-center justify-center gap-2 border border-[#F8F6F0]/25 bg-transparent px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F6F0] hover:border-[#C5A572] hover:text-[#C5A572] transition-colors cursor-pointer"
                    >
                      <MessageCircle className="h-4 w-4 text-[#C5A572]" />
                      Book via WhatsApp
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
