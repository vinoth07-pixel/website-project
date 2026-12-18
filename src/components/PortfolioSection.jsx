import React, { useState } from 'react';
import { ArrowUpRight, Eye, GraduationCap, BookOpen, CalendarCheck } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/agencyData';

export function AcademicsMockupVisual({ compact = false }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#E7EEF6] via-[#DCE6F2] to-[#CFDCEE] p-4 sm:p-5 flex items-center justify-center select-none">
      {/* Subtle architectural background accent */}
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-sky-500/15 blur-2xl" />

      {/* Desktop Browser Frame */}
      <div
        className={`relative w-[88%] rounded-xl bg-white shadow-[0_22px_50px_-15px_rgba(15,17,21,0.3)] border border-white/80 overflow-hidden transition-transform duration-500 ${
          compact ? '' : 'group-hover:-translate-y-1'
        }`}
      >
        {/* Browser Chrome */}
        <div className="flex items-center justify-between bg-[#14161A] px-3 py-1.5 text-[9px] text-zinc-400">
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </div>
          <span className="rounded bg-white/10 px-2 py-0.5 text-[8px] text-zinc-300">
            brightbridgeschool.edu.in
          </span>
          <span className="text-[8px] text-sky-300 font-semibold">CBSE &amp; IB</span>
        </div>

        {/* Mock Site Content */}
        <div className="relative h-36 sm:h-40 overflow-hidden">
          <img
            src="/images/industry-academics.jpg"
            alt="BrightBridge Global School campus preview"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/85 via-[#0F172A]/45 to-transparent" />

          {/* Top Nav inside site */}
          <div className="absolute top-2.5 inset-x-3 flex items-center justify-between text-white">
            <span className="font-display text-[10px] font-bold tracking-wider">
              BRIGHTBRIDGE GLOBAL
            </span>
            <div className="flex items-center gap-2 text-[8px] text-zinc-200">
              <span>Academics</span>
              <span>Campus</span>
              <span className="rounded bg-sky-500 px-1.5 py-0.5 font-semibold text-white">
                Apply 2026
              </span>
            </div>
          </div>

          {/* Hero text inside mockup */}
          <div className="absolute bottom-3 left-3 max-w-[68%] text-white">
            <p className="text-[8px] uppercase tracking-widest text-sky-300 font-semibold">
              Admissions Open • K-12
            </p>
            <p className="font-display text-xs sm:text-sm font-bold leading-tight mt-0.5">
              Shaping Curious Minds for a Global Future
            </p>
          </div>
        </div>

        {/* Academic Programs Strip */}
        <div className="grid grid-cols-3 gap-2 bg-white p-2.5">
          <div className="rounded-lg border border-zinc-100 bg-[#F8F7F4] p-1.5">
            <p className="text-[8px] font-bold text-[#0F1115] truncate">Primary Wing</p>
            <p className="text-[8px] text-zinc-500 flex items-center gap-0.5 mt-0.5">
              <BookOpen className="h-2 w-2 text-sky-600" /> Grades 1–5
            </p>
            <p className="text-[9px] font-bold text-sky-700 mt-1">Inquiry-Led</p>
          </div>
          <div className="rounded-lg border border-zinc-100 bg-[#F8F7F4] p-1.5">
            <p className="text-[8px] font-bold text-[#0F1115] truncate">Senior STEM</p>
            <p className="text-[8px] text-zinc-500 flex items-center gap-0.5 mt-0.5">
              <GraduationCap className="h-2 w-2 text-sky-600" /> Grades 6–12
            </p>
            <p className="text-[9px] font-bold text-sky-700 mt-1">99.4% Pass</p>
          </div>
          <div className="rounded-lg border border-zinc-100 bg-[#0F1115] p-1.5 text-white flex flex-col justify-between">
            <p className="text-[8px] text-zinc-300 flex items-center gap-0.5">
              <CalendarCheck className="h-2 w-2 text-sky-400" /> Campus Tour
            </p>
            <p className="text-[8px] font-semibold text-sky-400">WhatsApp Desk →</p>
          </div>
        </div>
      </div>

      {/* Floating Companion Phone Frame */}
      <div className="hidden sm:flex flex-col absolute right-3 bottom-3 w-[23%] rounded-xl border-2 border-[#181A20] bg-white shadow-2xl overflow-hidden">
        <div className="bg-[#181A20] py-1 px-2 flex justify-center">
          <span className="h-1 w-5 rounded-full bg-zinc-700" />
        </div>
        <img
          src="/images/industry-academics.jpg"
          alt="Mobile academic admissions preview"
          className="h-12 w-full object-cover"
        />
        <div className="p-1.5 text-left">
          <p className="text-[7px] font-bold text-[#0F1115] leading-tight">
            Admissions
          </p>
          <p className="text-[6px] text-zinc-500 mt-0.5">Book Visit</p>
          <div className="mt-1 rounded bg-emerald-600 py-0.5 text-center text-[6px] font-bold text-white">
            WhatsApp
          </div>
        </div>
      </div>
    </div>
  );
}

const FILTER_TABS = ['All', 'Coaching', 'Academics'];

export default function PortfolioSection({ onViewProject }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="portfolio" className="py-20 sm:py-28 bg-white border-y border-zinc-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Pills */}
        <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-[#F8F7F4] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-600">
              Selected Work
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[#0F1115] leading-[1.12]">
              Featured{' '}
              <span className="font-editorial italic font-normal text-indigo-600">
                Behance-Grade
              </span>{' '}
              Client Showcases
            </h2>
          </div>

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter portfolio by industry"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-zinc-200 bg-[#F8F7F4] p-1.5 self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0F1115] text-white shadow-sm'
                      : 'text-zinc-600 hover:text-[#0F1115] hover:bg-white/70'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="reveal grid grid-cols-1 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <article
              key={project.id}
              style={{ animationDelay: `${idx * 70}ms` }}
              className="animate-fade-up group flex flex-col rounded-[28px] border border-zinc-200/80 bg-[#F8F7F4]/70 p-3.5 shadow-[0_10px_32px_-16px_rgba(15,17,21,0.1)] hover:bg-white hover:border-indigo-200 hover:shadow-[0_28px_60px_-20px_rgba(15,17,21,0.16)] transition-all duration-400"
            >
              {/* Preview Mockup Frame */}
              <div
                onClick={() => onViewProject(project)}
                className="relative overflow-hidden rounded-[20px] aspect-[16/10] bg-zinc-100 cursor-pointer"
              >
                {project.customVisual === 'academics-mockup' ? (
                  <AcademicsMockupVisual />
                ) : (
                  <img
                    src={project.image}
                    alt={`${project.title} — ${project.badge}`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}

                {/* Hover Overlay Hint */}
                <div className="pointer-events-none absolute inset-0 bg-[#0F1115]/0 group-hover:bg-[#0F1115]/20 transition-colors duration-300 flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#0F1115] shadow-lg">
                    <Eye className="h-3.5 w-3.5 text-indigo-600" />
                    Inspect Case Study
                  </span>
                </div>
              </div>

              {/* Project Info */}
              <div className="flex flex-1 flex-col p-4 pt-5">
                <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
                  <span className="rounded-full bg-indigo-50 border border-indigo-200/80 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700">
                    {project.badge}
                  </span>
                  <span className="font-semibold text-zinc-400">{project.year}</span>
                </div>

                <p className="mt-2.5 text-xs font-medium text-zinc-500">
                  {project.client}
                </p>

                <h3 className="mt-1 font-display text-xl font-bold text-[#0F1115] group-hover:text-indigo-600 transition-colors">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm text-zinc-600 leading-relaxed flex-1">
                  {project.summary}
                </p>

                {/* Metrics Strip */}
                <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-white border border-zinc-200/80 p-3">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="text-center">
                      <p className="font-display text-sm font-bold text-[#0F1115]">
                        {metric.value}
                      </p>
                      <p className="text-[10px] font-medium text-zinc-500 truncate">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Action Button */}
                <button
                  type="button"
                  onClick={() => onViewProject(project)}
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F1115] px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-600 transition-colors duration-300 cursor-pointer"
                >
                  View Project
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
