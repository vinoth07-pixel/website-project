import React from 'react';
import { motion } from 'framer-motion';
import { WHY_INSYRAA } from '../data/insyraaData';

export default function WhyInsyraaSection() {
  return (
    <section
      id="why-insyraa"
      className="py-24 sm:py-32 bg-white text-[#171717] border-y border-[#171717]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C5A572]" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8C7043]">
                Why Choose INSYRAA
              </span>
            </div>

            <h2 className="font-serif-display text-3xl sm:text-5xl font-medium tracking-tight leading-[1.12]">
              Disciplined Design.{' '}
              <span className="italic text-[#9E7E4C]">Quietly Luxurious</span>{' '}
              Execution.
            </h2>

            <p className="text-sm sm:text-base text-[#171717]/75 leading-relaxed">
              Every INSYRAA concept is guided by six foundational commitments—uniting
              structural rigor, honest materials, and personalized guidance.
            </p>

            <div className="border-l-2 border-[#C5A572] pl-5 py-1">
              <p className="font-serif-display text-lg italic text-[#171717]">
                “True luxury in architecture is felt in natural light, acoustic stillness,
                and materials that gain character over decades.”
              </p>
            </div>
          </div>

          {/* Right 6 Commitments Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHY_INSYRAA.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: (idx % 2) * 0.08 }}
                className="border border-[#171717]/12 bg-[#F8F6F0]/60 p-7 hover:border-[#C5A572] transition-colors"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A572]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-serif-display text-xl font-medium text-[#171717]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#171717]/70 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
