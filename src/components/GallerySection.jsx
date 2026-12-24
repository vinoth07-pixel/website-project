import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/insyraaData';

export default function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex(
          (prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex]);

  const activeItem = lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-[#F8F6F0] text-[#171717]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C5A572]" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8C7043]">
                Architectural Gallery
              </span>
            </div>
            <h2 className="mt-4 font-serif-display text-3xl sm:text-5xl font-medium tracking-tight leading-[1.12]">
              Light, Stone &amp;{' '}
              <span className="italic text-[#9E7E4C]">Spatial Studies</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm text-[#171717]/70 leading-relaxed">
            Click any architectural frame below to inspect facades, material textures, and
            interior daylight studies in full screen.
          </p>
        </div>

        {/* Asymmetric 12-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              onClick={() => setLightboxIndex(idx)}
              className={`${item.span} group relative overflow-hidden border border-[#171717]/15 bg-[#171717] cursor-pointer`}
            >
              <div className="aspect-[16/10] lg:h-[380px] w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171717]/85 via-[#171717]/20 to-transparent" />

              <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center bg-[#F8F6F0]/90 text-[#171717] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Maximize2 className="h-4 w-4" />
              </div>

              <figcaption className="absolute bottom-5 left-6 right-6 text-[#F8F6F0]">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C5A572]">
                  {item.category}
                </p>
                <h3 className="mt-1 font-serif-display text-xl sm:text-2xl font-medium">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-[#F8F6F0]/75">{item.caption}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#121212]/95 backdrop-blur-xl p-4 sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl space-y-4"
            >
              <div className="flex items-center justify-between text-[#F8F6F0]">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#C5A572]">
                    {activeItem.category}
                  </p>
                  <h3 className="font-serif-display text-xl sm:text-2xl">
                    {activeItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#F8F6F0]/25 text-[#F8F6F0] hover:border-[#C5A572] hover:text-[#C5A572] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative overflow-hidden border border-[#F8F6F0]/15 bg-black">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="max-h-[72vh] w-full object-contain mx-auto"
                />

                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                    )
                  }
                  aria-label="Previous gallery image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center bg-[#171717]/80 border border-[#F8F6F0]/20 text-[#F8F6F0] hover:border-[#C5A572] cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length)
                  }
                  aria-label="Next gallery image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center bg-[#171717]/80 border border-[#F8F6F0]/20 text-[#F8F6F0] hover:border-[#C5A572] cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <p className="text-xs sm:text-sm text-[#F8F6F0]/75 text-center">
                {activeItem.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
