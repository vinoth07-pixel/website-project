import React from 'react';
import {
  Sparkles,
  MonitorSmartphone,
  BadgeDollarSign,
  Zap,
  Headphones,
  Sliders,
  ArrowRight,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/agencyData';

const ICON_MAP = {
  Sparkles,
  MonitorSmartphone,
  BadgeDollarSign,
  Zap,
  Headphones,
  Sliders,
};

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Funnel Audit',
    desc: 'We map how your students and parents evaluate courses, faculty, and admissions—structuring pages for instant trust.',
  },
  {
    step: '02',
    title: 'Behance-Grade UI & Build',
    desc: 'Custom Figma aesthetics paired with clean, fast React & Tailwind engineering tested across every screen size.',
  },
  {
    step: '03',
    title: 'Launch, SEO & Lead Flow',
    desc: 'Seamless deployment with WhatsApp enquiry hooks, technical SEO, and post-launch maintenance support.',
  },
];

export default function WhyChooseUsSection({ onGetStarted }) {
  return (
    <section
      id="why-us"
      className="relative overflow-hidden py-20 sm:py-28 bg-[#0F1115] text-white"
    >
      {/* Subtle Architectural Glow & Grid */}
      <div className="pointer-events-none absolute inset-0 bg-dark-grid opacity-55" />
      <div className="pointer-events-none absolute -top-40 left-1/3 h-[480px] w-[480px] rounded-full bg-indigo-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-32 right-0 h-[380px] w-[380px] rounded-full bg-emerald-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-indigo-300">
              Why Choose Us
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-white leading-[1.12]">
              Designed Like a{' '}
              <span className="font-editorial italic font-normal text-indigo-400">
                Design Studio
              </span>
              . Priced for Growing Institutes.
            </h2>
          </div>

          <button
            type="button"
            onClick={onGetStarted}
            className="self-start lg:self-auto inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-[#0F1115] hover:bg-indigo-400 hover:text-white transition-colors cursor-pointer"
          >
            Start Your Project
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* 6 Pillars Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName] || Sparkles;
            return (
              <div
                key={item.title}
                style={{ transitionDelay: `${(idx % 3) * 80}ms` }}
                className="reveal group rounded-[24px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm hover:bg-white/[0.08] hover:border-indigo-400/40 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/15 border border-indigo-400/20 text-indigo-300 group-hover:bg-indigo-500 group-hover:text-white transition-colors duration-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold text-zinc-300">
                    {item.tag}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-lg font-bold text-white capitalize">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* 3-Step Launch Timeline Strip */}
        <div className="reveal mt-12 rounded-[26px] border border-white/10 bg-gradient-to-r from-white/[0.05] via-indigo-950/30 to-white/[0.04] p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {PROCESS_STEPS.map((proc, index) => (
              <div
                key={proc.step}
                className={`${index > 0 ? 'pt-6 md:pt-0 md:pl-8' : ''}`}
              >
                <span className="font-display text-xs font-bold tracking-widest text-indigo-400">
                  STEP {proc.step}
                </span>
                <h4 className="mt-2 font-display text-base font-bold text-white">
                  {proc.title}
                </h4>
                <p className="mt-1.5 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {proc.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
