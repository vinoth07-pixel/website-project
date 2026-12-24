import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const PHILOSOPHY_PILLARS = [
  {
    label: 'Form & Proportion',
    detail: 'Balanced cantilevers, calm geometries, and timeless architectural silhouettes.',
  },
  {
    label: 'Natural Materiality',
    detail: 'Honed travertine, warm timber, architectural concrete, and acoustic glass.',
  },
  {
    label: 'Climate & Daylight',
    detail: 'Cross-ventilated floor plans with shaded verandas and planted sky courts.',
  },
];

export default function AboutSection({ onExploreServices }) {
  return (
    <section id="about" className="py-24 sm:py-32 bg-[#F8F6F0] text-[#171717] relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Architectural Photography Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative overflow-hidden border border-[#171717]/15 bg-[#EFECE3] p-3">
              <div className="overflow-hidden aspect-[4/3]">
                <motion.img
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  src="/images/insyraa-penthouse.jpg"
                  alt="INSYRAA interior travertine living room with double-height glazing"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            {/* Champagne Gold Architectural Offset Tag */}
            <div className="hidden sm:block absolute -bottom-5 -right-5 bg-[#171717] text-[#F8F6F0] px-6 py-4 border border-[#C5A572]/40 shadow-xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C5A572]">
                Architectural Ethos
              </p>
              <p className="font-serif-display text-lg mt-1 italic">
                Crafted for Permanence
              </p>
            </div>
          </motion.div>

          {/* Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C5A572]" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8C7043]">
                About INSYRAA
              </span>
            </div>

            <h2 className="font-serif-display text-3xl sm:text-5xl font-medium tracking-tight leading-[1.12] text-[#171717]">
              Architecture Shaped by{' '}
              <span className="italic text-[#9E7E4C]">Quiet Restraint</span> and
              Enduring Craft.
            </h2>

            <p className="text-sm sm:text-base text-[#171717]/75 leading-relaxed">
              INSYRAA is a contemporary real estate and property development studio
              dedicated to creating residential sanctuaries and commercial landmarks that
              feel grounded in their landscape. Rather than chasing fleeting ornament, we
              focus on honest materials, serene daylight, and generous spatial flow.
            </p>

            <p className="text-sm sm:text-base text-[#171717]/75 leading-relaxed">
              From initial site masterplanning through structural execution and interior
              stonework, every concept showcased here reflects our commitment to
              thoughtful, human-centered architecture.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-[#171717]/15">
              {PHILOSOPHY_PILLARS.map((pillar) => (
                <div key={pillar.label}>
                  <h3 className="font-serif-display text-base font-semibold text-[#171717]">
                    {pillar.label}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#171717]/65 leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center gap-2 border-b border-[#171717] pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#171717] hover:border-[#C5A572] hover:text-[#9E7E4C] transition-colors cursor-pointer"
              >
                Explore Our Development Process
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
