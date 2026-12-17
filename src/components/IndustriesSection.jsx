import React from 'react';
import {
  ArrowUpRight,
  Check,
  GraduationCap,
  Building2,
  Landmark,
  Users,
  CalendarCheck,
  TrendingUp,
} from 'lucide-react';
import { INDUSTRIES } from '../data/agencyData';

function CoachingStudioVisual() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#16192C] via-[#1E2242] to-[#312E81] px-5 pt-14 pb-14 flex flex-col justify-center text-white select-none">
      {/* Subtle grid & glow */}
      <div className="pointer-events-none absolute inset-0 bg-dark-grid opacity-50" />
      <div className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-indigo-400/25 blur-2xl" />

      {/* Top right status chip (away from top-left 01 badge) */}
      <div className="relative z-10 flex items-center justify-end mb-2.5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
          <Users className="h-3 w-3 text-emerald-400" />
          Live Admissions Funnel
        </span>
      </div>

      {/* Center UI Preview Cards */}
      <div className="relative z-10 grid grid-cols-12 gap-2.5">
        <div className="col-span-7 rounded-xl bg-white/95 text-[#0F1115] p-3 shadow-lg">
          <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
            2026 Rankers Batch
          </p>
          <p className="font-display text-xs font-bold mt-0.5 leading-snug">
            JEE / NEET &amp; Skill Mentorship
          </p>
          <div className="mt-2.5 flex items-center justify-between text-[10px] text-zinc-500 border-t border-zinc-100 pt-2">
            <span className="inline-flex items-center gap-1 font-semibold text-zinc-700">
              <CalendarCheck className="h-3 w-3 text-indigo-600" />
              Free Demo
            </span>
            <span className="rounded-md bg-indigo-600 px-2 py-0.5 font-semibold text-white">
              Book Seat
            </span>
          </div>
        </div>

        <div className="col-span-5 rounded-xl bg-white/12 border border-white/15 backdrop-blur-md p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
            <span className="text-[10px] text-indigo-200">Conv.</span>
          </div>
          <div>
            <p className="font-display text-base font-bold text-white leading-none">
              94.6%
            </p>
            <p className="text-[10px] text-indigo-200 mt-1">Batch Fill Rate</p>
          </div>
        </div>
      </div>

      {/* Bottom left micro-label (away from bottom-right +185% metric badge) */}
      <div className="relative z-10 flex items-center justify-start text-[11px] text-indigo-200/90 mt-2.5">
        <span>Topper Results • Fee Matrix • WhatsApp</span>
      </div>
    </div>
  );
}

const INDUSTRY_ICONS = {
  coaching: GraduationCap,
  academics: Landmark,
  realestate: Building2,
};

export default function IndustriesSection({ onSelectIndustry }) {
  return (
    <section id="industries" className="py-20 sm:py-28 bg-white border-y border-zinc-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-[#F8F7F4] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-600">
              Specialized Verticals
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[#0F1115] leading-[1.12]">
              Tailored Digital Solutions for{' '}
              <span className="font-editorial italic font-normal text-indigo-600">
                Three High-Growth
              </span>{' '}
              Industries
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-zinc-600 leading-relaxed">
            Generic templates don’t convert students, parents, or property buyers. We design
            vertical-specific digital ecosystems built around your exact sales funnel.
          </p>
        </div>

        {/* 3 Industry Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {INDUSTRIES.map((industry, idx) => {
            const Icon = INDUSTRY_ICONS[industry.id] || GraduationCap;
            return (
              <article
                key={industry.id}
                style={{ transitionDelay: `${idx * 90}ms` }}
                className="reveal group flex flex-col rounded-[26px] border border-zinc-200/80 bg-[#F8F7F4]/60 p-3 shadow-[0_10px_30px_-15px_rgba(15,17,21,0.08)] hover:bg-white hover:border-indigo-200 hover:shadow-[0_24px_50px_-18px_rgba(79,70,229,0.16)] transition-all duration-400"
              >
                {/* Visual Container */}
                <div className="relative overflow-hidden rounded-[20px] aspect-[4/3] bg-zinc-100">
                  {industry.image ? (
                    <img
                      src={industry.image}
                      alt={industry.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <CoachingStudioVisual />
                  )}

                  {/* Floating Metric Badge */}
                  <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-full bg-white/92 px-3 py-1.5 text-xs font-semibold text-[#0F1115] shadow-md backdrop-blur-md">
                    <Icon className="h-3.5 w-3.5 text-indigo-600" />
                    <span>{industry.number}</span>
                  </div>

                  <div className="absolute bottom-3.5 right-3.5 rounded-xl bg-[#0F1115]/88 px-3 py-1.5 text-white backdrop-blur-md shadow-md">
                    <p className="text-[10px] uppercase tracking-wider text-zinc-300">
                      {industry.metricLabel}
                    </p>
                    <p className="font-display text-sm font-bold text-emerald-400">
                      {industry.metricValue}
                    </p>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-5 pt-6">
                  <span
                    className={`self-start rounded-full border px-3 py-1 text-[11px] font-semibold ${industry.badgeClass}`}
                  >
                    {industry.subtitle}
                  </span>

                  <h3 className="mt-3.5 font-display text-xl font-bold text-[#0F1115] group-hover:text-indigo-600 transition-colors">
                    {industry.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-zinc-600 leading-relaxed">
                    {industry.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-zinc-200/70 pt-4">
                    {industry.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-zinc-700"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-700">
                          <Check className="h-2.5 w-2.5 stroke-[3]" />
                        </span>
                        {feat}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectIndustry(industry.websiteType)}
                      className="w-full inline-flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-semibold text-[#0F1115] group-hover:bg-[#0F1115] group-hover:text-white group-hover:border-[#0F1115] transition-all duration-300 cursor-pointer"
                    >
                      <span>Plan Your Website</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
