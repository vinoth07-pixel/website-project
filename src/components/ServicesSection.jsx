import React from 'react';
import {
  Code2,
  Palette,
  Smartphone,
  Rocket,
  ShieldCheck,
  TrendingUp,
  ArrowUpRight,
} from 'lucide-react';
import { SERVICES } from '../data/agencyData';

const ICON_MAP = {
  Code2,
  Palette,
  Smartphone,
  Rocket,
  ShieldCheck,
  TrendingUp,
};

export default function ServicesSection({ onInquireService }) {
  return (
    <section id="services" className="py-20 sm:py-28 bg-[#F8F7F4] relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-indigo-700">
              Our Capabilities
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[#0F1115] leading-[1.12]">
              End-to-End Web Craft Built for{' '}
              <span className="font-editorial italic font-normal text-indigo-600">
                Measurable Growth
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-zinc-600 leading-relaxed">
            From strategic UX wireframes to SEO-tuned production code and ongoing care, every
            deliverable is engineered to win customer trust.
          </p>
        </div>

        {/* 6 Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.iconName] || Code2;
            const num = String(index + 1).padStart(2, '0');

            return (
              <div
                key={service.id}
                style={{ transitionDelay: `${(index % 3) * 80}ms` }}
                className="reveal group relative flex flex-col justify-between rounded-[24px] border border-zinc-200/80 bg-white p-7 shadow-[0_6px_24px_-12px_rgba(15,17,21,0.06)] hover:-translate-y-1.5 hover:border-indigo-300 hover:shadow-[0_24px_48px_-18px_rgba(79,70,229,0.18)] transition-all duration-300"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-xs font-bold tracking-widest text-zinc-300 group-hover:text-indigo-500 transition-colors">
                      {num}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-[#0F1115] group-hover:text-indigo-600 transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm text-zinc-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-zinc-100">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg bg-[#F8F7F4] border border-zinc-200/70 px-2.5 py-1 text-[11px] font-medium text-zinc-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onInquireService(service.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0F1115] hover:text-indigo-600 transition-colors cursor-pointer"
                  >
                    Discuss This Service
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
