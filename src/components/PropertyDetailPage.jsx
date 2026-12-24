import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  MapPin,
  Maximize2,
  CheckCircle2,
  Calendar,
  MessageCircle,
  Send,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function PropertyDetailPage({
  property,
  onBack,
  onScheduleVisit,
  onEnquireProperty,
}) {
  const [activeImage, setActiveImage] = useState(property.image);

  useEffect(() => {
    setActiveImage(property.image);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [property]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="pt-28 pb-24 bg-[#F8F6F0] text-[#171717] min-h-screen"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-12">
        {/* Back Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#171717]/15 pb-5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#171717] hover:text-[#9E7E4C] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Developments
          </button>

          <div className="flex items-center gap-2">
            <span className="border border-[#171717]/20 bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171717]">
              {property.code} • Sample Concept
            </span>
            <span className="bg-[#171717] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C5A572]">
              {property.status}
            </span>
          </div>
        </div>

        {/* Title & Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C7043]">
              {property.category} • {property.subtitle}
            </p>
            <h1 className="font-serif-display text-4xl sm:text-6xl font-medium tracking-tight leading-[1.06]">
              {property.title}
            </h1>
            <p className="inline-flex items-center gap-2 text-sm text-[#171717]/70 pt-1">
              <MapPin className="h-4 w-4 text-[#C5A572]" />
              {property.location}
            </p>
          </div>

          <div className="lg:col-span-4 border border-[#171717]/15 bg-white p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8C7043]">
              Sample Guidance
            </p>
            <p className="font-serif-display text-xl text-[#171717] mt-1">
              {property.indicativePrice}
            </p>
            <p className="text-xs text-[#171717]/65 mt-1 inline-flex items-center gap-1.5">
              <Maximize2 className="h-3.5 w-3.5 text-[#C5A572]" />
              {property.areaRange} • {property.configuration}
            </p>
          </div>
        </div>

        {/* Hero Gallery Viewer */}
        <div className="space-y-4">
          <div className="overflow-hidden border border-[#171717]/15 bg-[#171717] aspect-[16/9]">
            <img
              src={activeImage}
              alt={property.title}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            {property.gallery.map((imgUrl, idx) => (
              <button
                key={imgUrl + idx}
                type="button"
                onClick={() => setActiveImage(imgUrl)}
                className={`overflow-hidden border-2 w-28 sm:w-36 aspect-[16/10] transition-all cursor-pointer ${
                  activeImage === imgUrl
                    ? 'border-[#C5A572]'
                    : 'border-transparent opacity-65 hover:opacity-100'
                }`}
              >
                <img
                  src={imgUrl}
                  alt={`${property.title} view ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-4">
          {/* Left Architectural Overview */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-medium">
                Architectural Overview
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#171717]/75 leading-relaxed">
                {property.overview}
              </p>
            </div>

            <div>
              <h3 className="font-serif-display text-2xl font-medium">
                Design Highlights
              </h3>
              <ul className="mt-4 space-y-3">
                {property.architecturalHighlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 border-b border-[#171717]/10 pb-3 text-sm text-[#171717]/80"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#C5A572] shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-serif-display text-2xl font-medium">
                Curated Amenities
              </h3>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {property.amenities.map((amenity) => (
                  <div
                    key={amenity}
                    className="border border-[#171717]/12 bg-white px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#171717]"
                  >
                    {amenity}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Specifications & Actions */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-[#171717]/15 bg-white p-7">
              <h3 className="font-serif-display text-2xl font-medium pb-4 border-b border-[#171717]/10">
                Sample Specifications
              </h3>
              <dl className="divide-y divide-[#171717]/10">
                {property.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-3.5 flex items-center justify-between gap-4 text-xs"
                  >
                    <dt className="uppercase tracking-[0.14em] text-[#171717]/55">
                      {spec.label}
                    </dt>
                    <dd className="font-semibold text-[#171717] text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="bg-[#171717] text-[#F8F6F0] p-7 space-y-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C5A572]">
                Private Advisory
              </p>
              <h3 className="font-serif-display text-2xl">
                Explore {property.title}
              </h3>
              <p className="text-xs text-[#F8F6F0]/70 leading-relaxed pb-2">
                Schedule an architectural site walkthrough or request a sample floor-plate
                overview via WhatsApp.
              </p>

              <button
                type="button"
                onClick={() => onScheduleVisit(property.id)}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#C5A572] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] hover:bg-[#F8F6F0] transition-colors cursor-pointer"
              >
                <Calendar className="h-4 w-4" />
                Schedule a Site Visit
              </button>

              <button
                type="button"
                onClick={() => onEnquireProperty(property.title)}
                className="w-full inline-flex items-center justify-center gap-2 border border-[#F8F6F0]/25 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F6F0] hover:border-[#C5A572] hover:text-[#C5A572] transition-colors cursor-pointer"
              >
                <Send className="h-4 w-4" />
                Submit Property Enquiry
              </button>

              <a
                href={buildWhatsAppUrl(
                  `Hello INSYRAA Concierge, I would like sample details for "${property.title}" (${property.code}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 border border-[#C5A572]/40 bg-[#C5A572]/10 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#C5A572] hover:bg-[#C5A572] hover:text-[#171717] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Enquire via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
