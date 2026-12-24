import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, MapPin, Maximize2 } from 'lucide-react';
import { PROPERTIES, PROPERTY_CATEGORIES } from '../data/insyraaData';

export default function FeaturedPropertiesSection({ onSelectProperty }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? PROPERTIES
      : PROPERTIES.filter((item) => item.category === activeCategory);

  return (
    <section
      id="properties"
      className="py-24 sm:py-32 bg-white text-[#171717] border-y border-[#171717]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header & Category Filter */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-8 mb-14">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C5A572]" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8C7043]">
                Featured Properties • Sample Portfolio
              </span>
            </div>
            <h2 className="mt-4 font-serif-display text-3xl sm:text-5xl font-medium tracking-tight leading-[1.12]">
              Curated Residences &amp;{' '}
              <span className="italic text-[#9E7E4C]">Signature Landmarks</span>
            </h2>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter properties by category"
            className="inline-flex flex-wrap xl:flex-nowrap shrink-0 items-center gap-1.5 border border-[#171717]/15 bg-[#F8F6F0] p-1.5 self-start xl:self-auto"
          >
            {PROPERTY_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.13em] whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#171717] text-[#F8F6F0]'
                      : 'text-[#171717]/70 hover:text-[#171717]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Property Cards */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          <AnimatePresence mode="popLayout">
            {filtered.map((property) => (
              <motion.article
                key={property.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col border border-[#171717]/12 bg-[#F8F6F0]/60 hover:bg-[#F8F6F0] hover:border-[#C5A572] transition-colors duration-400"
              >
                {/* Image Frame */}
                <div
                  onClick={() => onSelectProperty(property.id)}
                  className="relative overflow-hidden aspect-[16/10] bg-[#E5E0D5] cursor-pointer"
                >
                  <img
                    src={property.image}
                    alt={`${property.title} — ${property.subtitle}`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="bg-[#171717]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C5A572]">
                      {property.category}
                    </span>
                    <span className="bg-[#F8F6F0]/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#171717]">
                      {property.status}
                    </span>
                  </div>

                  <span className="absolute bottom-4 right-4 bg-[#171717]/85 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#F8F6F0]/85">
                    {property.code}
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-[#171717]/60">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#C5A572]" />
                      {property.location}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif-display text-2xl sm:text-3xl font-medium text-[#171717] group-hover:text-[#9E7E4C] transition-colors">
                    {property.title}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8C7043] mt-1">
                    {property.subtitle}
                  </p>

                  <p className="mt-4 text-sm text-[#171717]/75 leading-relaxed flex-1">
                    {property.shortDescription}
                  </p>

                  <div className="mt-6 pt-5 border-t border-[#171717]/12 grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.16em] text-[#171717]/50">
                        Configuration
                      </p>
                      <p className="font-semibold text-[#171717] mt-0.5">
                        {property.configuration}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.16em] text-[#171717]/50">
                        Sample Area
                      </p>
                      <p className="font-semibold text-[#171717] mt-0.5 inline-flex items-center gap-1">
                        <Maximize2 className="h-3 w-3 text-[#C5A572]" />
                        {property.areaRange}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProperty(property.id)}
                    className="mt-6 w-full inline-flex items-center justify-between border border-[#171717] bg-[#171717] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F6F0] hover:bg-[#C5A572] hover:border-[#C5A572] hover:text-[#171717] transition-colors duration-300 cursor-pointer"
                  >
                    <span>View Property Details</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
