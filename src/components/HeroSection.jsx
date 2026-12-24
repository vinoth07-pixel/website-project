import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Calendar } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export default function HeroSection({ onExploreProperties, onScheduleVisit }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.2]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative min-h-screen flex items-end pb-16 sm:pb-24 pt-32 overflow-hidden bg-[#171717] text-[#F8F6F0]"
    >
      {/* Full-Screen Cinematic Parallax Architectural Backdrop */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <img
          src="/images/insyraa-villa.jpg"
          alt="INSYRAA — Luxury architectural villa with reflecting courtyard at twilight"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/55 to-[#171717]/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#171717]/80 via-[#171717]/30 to-transparent" />
      </motion.div>

      {/* Subtle Architectural Frame Lines */}
      <div className="pointer-events-none absolute inset-x-6 sm:inset-x-10 top-24 bottom-8 border border-[#F8F6F0]/10 z-10 hidden md:block" />

      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10"
      >
        <div className="max-w-3xl space-y-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3"
          >
            <span className="h-[1px] w-10 bg-[#C5A572]" />
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C5A572]">
              {SITE_CONFIG.tagline}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-display text-4xl sm:text-6xl lg:text-[4.5rem] font-medium tracking-tight leading-[1.06] text-[#F8F6F0]"
          >
            Beyond Buildings.{' '}
            <span className="block italic text-[#C5A572] font-normal mt-1">
              We Create Legacies.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl text-sm sm:text-base text-[#F8F6F0]/80 leading-relaxed font-light"
          >
            INSYRAA crafts timeless residential sanctuaries, architectural villas, and
            Grade-A commercial landmarks defined by honest materiality, natural light,
            and enduring structural proportion.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
          >
            <button
              type="button"
              onClick={onExploreProperties}
              className="group inline-flex items-center justify-center gap-3 bg-[#C5A572] px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#171717] hover:bg-[#F8F6F0] transition-colors duration-300 cursor-pointer"
            >
              Explore Developments
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={onScheduleVisit}
              className="inline-flex items-center justify-center gap-2.5 border border-[#F8F6F0]/35 bg-[#171717]/50 backdrop-blur-sm px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F6F0] hover:border-[#C5A572] hover:text-[#C5A572] transition-colors duration-300 cursor-pointer"
            >
              <Calendar className="h-4 w-4 text-[#C5A572]" />
              Schedule a Site Visit
            </button>
          </motion.div>
        </div>

        {/* Editorial Scroll Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-14 pt-6 border-t border-[#F8F6F0]/15 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#F8F6F0]/60"
        >
          <span>Sample Architectural Showcase • Ivory, Charcoal &amp; Champagne</span>
          <a
            href="#about"
            className="inline-flex items-center gap-2 text-[#C5A572] hover:text-[#F8F6F0] transition-colors"
          >
            Scroll to Discover
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
