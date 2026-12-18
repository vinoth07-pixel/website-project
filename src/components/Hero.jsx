import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  MessageCircle,
  Layers,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function Hero({ onExploreServices, onFreeConsultation }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 bg-[#F8F7F4]"
    >
      {/* Ambient architectural studio background */}
      <div className="pointer-events-none absolute inset-0 bg-studio-grid opacity-60" />
      <div className="pointer-events-none absolute -top-32 right-0 h-[520px] w-[520px] rounded-full bg-indigo-200/35 blur-3xl" />
      <div className="pointer-events-none absolute top-40 -left-24 h-[420px] w-[420px] rounded-full bg-amber-100/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-7 animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white/90 px-4 py-1.5 shadow-sm backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse-soft" />
              <span className="text-xs font-semibold tracking-wide text-zinc-700">
                Web Agency for Coaching Centres &amp; Academic Institutions
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.5rem] font-bold tracking-tight text-[#0F1115] leading-[1.08]">
              We Build{' '}
              <span className="font-editorial italic font-normal text-indigo-600 text-[1.08em]">
                Digital Experiences
              </span>{' '}
              That Grow Your Business.
            </h1>

            <p className="max-w-xl text-base sm:text-lg text-zinc-600 leading-relaxed">
              Smart, creative and powerful websites designed to attract customers
              and grow your brand.
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onExploreServices}
                className="group inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#0F1115] px-6 py-4 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(15,17,21,0.4)] hover:bg-indigo-600 transition-all duration-300 cursor-pointer"
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onFreeConsultation}
                className="group inline-flex items-center justify-center gap-2 rounded-2xl border border-zinc-300 bg-white px-6 py-4 text-sm font-semibold text-[#0F1115] shadow-sm hover:border-indigo-300 hover:bg-indigo-50/40 transition-all duration-300 cursor-pointer"
              >
                Get a Free Consultation
                <ArrowUpRight className="h-4 w-4 text-indigo-600 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>

            {/* Trust & Proof Strip */}
            <div className="pt-4 border-t border-zinc-200/80 grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#0F1115]">
                  65+
                </p>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Client Launches
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#0F1115]">
                  3.1×
                </p>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Avg. Lead Growth
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#0F1115]">
                  99%
                </p>
                <p className="text-xs text-zinc-500 mt-0.5">
                  On-Time Delivery
                </p>
              </div>
            </div>
          </div>

          {/* Right Behance Presentation Frame */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[28px] border border-white/80 bg-white/75 p-3 shadow-[0_30px_70px_-20px_rgba(15,17,21,0.18)] backdrop-blur-md">
              <div className="relative overflow-hidden rounded-[22px] bg-stone-100 aspect-[16/10]">
                <img
                  src="/images/hero-showcase.jpg"
                  alt="VerveCraft Studio — Behance-grade responsive web design presentation"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

                {/* Bottom Studio Caption Pill inside frame */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/92 px-3.5 py-1.5 text-xs font-semibold text-[#0F1115] shadow-md backdrop-blur-md">
                    <Layers className="h-3.5 w-3.5 text-indigo-600" />
                    Custom React &amp; Conversion UI Systems
                  </div>
                  <a
                    href={buildWhatsAppUrl(
                      'Hi VerveCraft! I saw your website portfolio and would like a free consultation.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-md hover:bg-emerald-700 transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Quick WhatsApp Quote
                  </a>
                </div>
              </div>
            </div>

            {/* Floating Glass KPI Card — Top Left */}
            <div className="hidden sm:flex items-center gap-3 absolute -top-5 -left-4 rounded-2xl border border-white/90 bg-white/90 px-4 py-3 shadow-[0_18px_40px_-12px_rgba(15,17,21,0.16)] backdrop-blur-xl animate-float-slow">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <TrendingUp className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  Conversion Lift
                </p>
                <p className="font-display text-sm font-bold text-[#0F1115]">
                  +240% Student &amp; Admission Leads
                </p>
              </div>
            </div>

            {/* Floating Glass Card — Bottom Right */}
            <div className="hidden sm:flex items-center gap-2.5 absolute -bottom-5 right-6 rounded-2xl border border-zinc-200/80 bg-[#0F1115] px-4 py-3 text-white shadow-xl animate-float-delayed">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
              <div className="text-xs">
                <span className="font-semibold">SEO &amp; Mobile Ready</span>
                <span className="text-zinc-400"> • 99/100 Speed</span>
              </div>
              <Sparkles className="h-3.5 w-3.5 text-indigo-400 ml-1" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
