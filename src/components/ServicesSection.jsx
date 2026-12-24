import React from 'react';
import { motion } from 'framer-motion';
import {
  Compass,
  Home,
  Building2,
  Layers,
  ShieldCheck,
  Leaf,
  ArrowUpRight,
} from 'lucide-react';
import { DEVELOPMENT_SERVICES } from '../data/insyraaData';

const ICON_MAP = {
  Compass,
  Home,
  Building2,
  Layers,
  ShieldCheck,
  Leaf,
};

export default function ServicesSection({ onInquireService }) {
  return (
    <section id="services" className="py-24 sm:py-32 bg-[#F8F6F0] text-[#171717]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C5A572]" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8C7043]">
                Development Capabilities
              </span>
            </div>
            <h2 className="mt-4 font-serif-display text-3xl sm:text-5xl font-medium tracking-tight leading-[1.12]">
              Real Estate Development{' '}
              <span className="italic text-[#9E7E4C]">Services</span>
            </h2>
          </div>

          <p className="max-w-md text-sm text-[#171717]/70 leading-relaxed">
            Integrated architectural planning, structural engineering, and turnkey
            craftsmanship across residential and commercial developments.
          </p>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DEVELOPMENT_SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName] || Compass;
            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: (idx % 3) * 0.08 }}
                className="group flex flex-col justify-between border border-[#171717]/12 bg-white p-8 hover:border-[#C5A572] transition-colors duration-300"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center border border-[#171717]/15 bg-[#F8F6F0] text-[#171717] group-hover:bg-[#171717] group-hover:text-[#C5A572] transition-colors duration-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-serif-display text-lg italic text-[#C5A572]">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-7 font-serif-display text-2xl font-medium text-[#171717]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm text-[#171717]/70 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-[#171717]/10">
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8C7043]">
                    {service.scope}
                  </p>

                  <button
                    type="button"
                    onClick={() => onInquireService(service.title)}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] hover:text-[#9E7E4C] transition-colors cursor-pointer"
                  >
                    Consult Our Team
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
