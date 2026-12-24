import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Compass, CheckCircle2, Clock } from 'lucide-react';
import { PROPERTIES, PROJECT_STATUSES } from '../data/insyraaData';

const STATUS_TABS = ['All', ...PROJECT_STATUSES];

const STATUS_ICON = {
  Ongoing: Compass,
  Completed: CheckCircle2,
  Upcoming: Clock,
};

export default function ProjectStagesSection({ onSelectProperty }) {
  const [statusFilter, setStatusFilter] = useState('All');

  const projects =
    statusFilter === 'All'
      ? PROPERTIES
      : PROPERTIES.filter((item) => item.status === statusFilter);

  return (
    <section
      id="projects"
      className="py-24 sm:py-32 bg-[#171717] text-[#F8F6F0] relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header & Status Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C5A572]" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C5A572]">
                Development Pipeline • Sample Status
              </span>
            </div>
            <h2 className="mt-4 font-serif-display text-3xl sm:text-5xl font-medium tracking-tight leading-[1.12]">
              Ongoing, Completed &amp;{' '}
              <span className="italic text-[#C5A572]">Upcoming</span> Developments
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by stage"
            className="inline-flex flex-wrap items-center gap-2 border border-[#F8F6F0]/15 bg-[#202020] p-1.5 self-start lg:self-auto"
          >
            {STATUS_TABS.map((status) => {
              const isActive = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setStatusFilter(status)}
                  className={`px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#C5A572] text-[#171717]'
                      : 'text-[#F8F6F0]/70 hover:text-[#F8F6F0]'
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Stage Rows */}
        <div className="divide-y divide-[#F8F6F0]/12 border-y border-[#F8F6F0]/12">
          <AnimatePresence mode="popLayout">
            {projects.map((project, index) => {
              const Icon = STATUS_ICON[project.status] || Compass;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 py-8 items-center hover:bg-[#F8F6F0]/[0.03] px-2 sm:px-4 transition-colors"
                >
                  {/* Thumbnail */}
                  <div
                    onClick={() => onSelectProperty(project.id)}
                    className="lg:col-span-3 overflow-hidden aspect-[16/10] bg-[#262626] cursor-pointer"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  {/* Title & Location */}
                  <div className="lg:col-span-5 space-y-2">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-1.5 border border-[#C5A572]/40 bg-[#C5A572]/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C5A572]">
                        <Icon className="h-3 w-3" />
                        {project.status}
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.16em] text-[#F8F6F0]/55">
                        {project.category} • {project.code}
                      </span>
                    </div>

                    <h3
                      onClick={() => onSelectProperty(project.id)}
                      className="font-serif-display text-2xl sm:text-3xl font-medium text-[#F8F6F0] group-hover:text-[#C5A572] transition-colors cursor-pointer"
                    >
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#F8F6F0]/70 leading-relaxed">
                      {project.shortDescription}
                    </p>
                  </div>

                  {/* Sample Specs */}
                  <div className="lg:col-span-2 text-xs space-y-1">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#F8F6F0]/45">
                      Sample Scale
                    </p>
                    <p className="font-semibold text-[#F8F6F0]">{project.areaRange}</p>
                    <p className="text-[#C5A572]">{project.possessionNote}</p>
                  </div>

                  {/* Detail Link */}
                  <div className="lg:col-span-2 flex lg:justify-end">
                    <button
                      type="button"
                      onClick={() => onSelectProperty(project.id)}
                      className="inline-flex items-center gap-2 border border-[#F8F6F0]/25 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F8F6F0] hover:border-[#C5A572] hover:bg-[#C5A572] hover:text-[#171717] transition-colors cursor-pointer"
                    >
                      Inspect
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
