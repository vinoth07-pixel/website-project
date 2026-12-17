import React, { useEffect, useState } from 'react';
import {
  X,
  ArrowUpRight,
  CheckCircle2,
  Monitor,
  Smartphone,
  MessageCircle,
  Clock,
  Globe,
} from 'lucide-react';
import { RealEstateMockupVisual } from './PortfolioSection';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function ProjectModal({ project, onClose, onRequestSimilar }) {
  const [viewMode, setViewMode] = useState('desktop');

  useEffect(() => {
    if (!project) return;
    setViewMode('desktop');
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const industryTypeMap = {
    Coaching: 'Coaching & Training Centre',
    Academics: 'Academic / Educational Institution',
    'Real Estate': 'Real Estate & Property Business',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0F1115]/75 backdrop-blur-md animate-fade-up"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[28px] bg-white shadow-2xl border border-zinc-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Top Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-zinc-100 bg-white/95 backdrop-blur-md px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-indigo-50 border border-indigo-200 px-3 py-1 text-xs font-bold text-indigo-700">
              {project.badge}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-zinc-500">
              <Globe className="h-3.5 w-3.5" />
              {project.liveUrlPreview}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100 hover:text-[#0F1115] transition-colors cursor-pointer"
            aria-label="Close project case study"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          {/* Title & Meta */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                {project.client}
              </p>
              <h3
                id="modal-project-title"
                className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0F1115]"
              >
                {project.title}
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl bg-[#F8F7F4] border border-zinc-200 px-3.5 py-2 text-xs font-semibold text-zinc-700 self-start">
              <Clock className="h-3.5 w-3.5 text-indigo-600" />
              Delivered in {project.duration}
            </div>
          </div>

          {/* Interactive Viewport Toggle + Preview */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Interactive Mockup Preview
              </span>
              <div className="inline-flex rounded-xl border border-zinc-200 bg-[#F8F7F4] p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('desktop')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    viewMode === 'desktop'
                      ? 'bg-white text-[#0F1115] shadow-sm'
                      : 'text-zinc-500 hover:text-[#0F1115]'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" />
                  Desktop
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('mobile')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    viewMode === 'mobile'
                      ? 'bg-white text-[#0F1115] shadow-sm'
                      : 'text-zinc-500 hover:text-[#0F1115]'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  Mobile Focus
                </button>
              </div>
            </div>

            <div className="flex justify-center rounded-2xl border border-zinc-200 bg-[#F8F7F4] p-4 sm:p-6">
              {viewMode === 'mobile' ? (
                <div className="w-full max-w-[330px] rounded-[34px] border-[7px] border-[#14161A] bg-white shadow-2xl overflow-hidden">
                  {/* Phone Notch Header */}
                  <div className="bg-[#14161A] px-4 py-2 flex items-center justify-between text-[10px] text-zinc-400">
                    <span>9:41</span>
                    <span className="h-3 w-16 rounded-full bg-zinc-800" />
                    <span>5G</span>
                  </div>

                  {/* Mobile Screen Body */}
                  <div className="bg-white">
                    <div className="px-4 py-2.5 flex items-center justify-between border-b border-zinc-100">
                      <span className="font-display text-xs font-bold text-[#0F1115] truncate">
                        {project.title}
                      </span>
                      <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-[10px] font-semibold text-white">
                        Enquire
                      </span>
                    </div>

                    <div className="relative aspect-[16/10] bg-zinc-100 overflow-hidden">
                      <img
                        src={project.image}
                        alt={`${project.title} mobile preview`}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="p-4 space-y-3">
                      <span className="inline-block rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-bold text-indigo-700">
                        {project.badge}
                      </span>
                      <p className="text-xs text-zinc-600 leading-relaxed">
                        {project.summary}
                      </p>
                      <div className="grid grid-cols-3 gap-1.5 pt-1">
                        {project.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="rounded-xl bg-[#F8F7F4] p-2 text-center"
                          >
                            <p className="font-display text-xs font-bold text-indigo-600">
                              {m.value}
                            </p>
                            <p className="text-[9px] text-zinc-500 truncate">
                              {m.label}
                            </p>
                          </div>
                        ))}
                      </div>
                      <div className="rounded-xl bg-emerald-600 py-2.5 text-center text-xs font-semibold text-white">
                        Instant WhatsApp Enquiry →
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-lg w-full aspect-[16/9]">
                  {project.customVisual === 'realestate-mockup' ? (
                    <RealEstateMockupVisual compact />
                  ) : (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-3 gap-4">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-zinc-200 bg-[#F8F7F4] p-4 text-center"
              >
                <p className="font-display text-xl sm:text-2xl font-bold text-indigo-600">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs font-medium text-zinc-600">{metric.label}</p>
              </div>
            ))}
          </div>

          {/* Challenge & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-zinc-200/80 p-5">
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-zinc-400">
                The Challenge
              </h4>
              <p className="mt-2.5 text-sm text-zinc-700 leading-relaxed">
                {project.challenge}
              </p>
            </div>
            <div className="rounded-2xl border border-indigo-200/70 bg-indigo-50/40 p-5">
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-indigo-600">
                Our Solution
              </h4>
              <p className="mt-2.5 text-sm text-zinc-700 leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Deliverables */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-zinc-400 mb-3">
              Key Deliverables Built
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.deliverables.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl border border-zinc-200 bg-[#F8F7F4]/70 px-4 py-3 text-sm font-medium text-zinc-800"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Modal Footer CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-4 border-t border-zinc-200">
            <a
              href={buildWhatsAppUrl(
                `Hi VerveCraft! I really liked the "${project.title}" (${project.badge}) case study and want to discuss a similar website.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" />
              Discuss This on WhatsApp
            </a>

            <button
              type="button"
              onClick={() =>
                onRequestSimilar(industryTypeMap[project.category] || 'Coaching & Training Centre')
              }
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F1115] px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-600 transition-colors cursor-pointer"
            >
              Build a Similar Website
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
