import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Maximize2, ArrowUpRight, Scale, Bookmark } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function formatPropertyPrice(property, currencySymbol = '₹') {
  if (property.price_mode === 'price_on_request' || !property.price) {
    return 'Contact us for the latest price';
  }
  const formatted = new Intl.NumberFormat('en-IN').format(Number(property.price));
  if (property.price_mode === 'starting') {
    return `From ${currencySymbol}${formatted}*`;
  }
  return `${currencySymbol}${formatted}`;
}

export default function PropertyCard({ property }) {
  const { business, compareIds, toggleCompare, savedIds, toggleSaved } = useApp();
  const isCompared = compareIds.includes(property.id);
  const isSaved = savedIds.includes(property.id);
  const primaryImg = property.images?.[0];
  const area = property.built_up_area || property.plot_area;

  return (
    <article className="group flex flex-col border border-[#171717]/15 bg-white hover:border-[#C5A572] transition-colors duration-300">
      <div className="relative overflow-hidden aspect-[16/10] bg-[#EFECE3]">
        <Link to={`/properties/${property.slug}`} className="block h-full w-full">
          <img
            src={primaryImg?.image_url || property.primary_image}
            alt={primaryImg?.alt_text || property.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>

        {/* Status & Category Tags */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="bg-[#171717]/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C5A572]">
            {property.property_type}
          </span>
          <span className="bg-[#F8F6F0]/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#171717]">
            {property.availability_status}
          </span>
          {property.featured && (
            <span className="bg-[#C5A572] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#171717]">
              Featured
            </span>
          )}
        </div>

        {/* Save / Compare Quick Actions */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => toggleSaved(property.id)}
            aria-label={isSaved ? 'Remove from saved properties' : 'Save property'}
            aria-pressed={isSaved}
            className={`inline-flex h-9 w-9 items-center justify-center border transition-colors cursor-pointer ${
              isSaved
                ? 'bg-[#C5A572] border-[#C5A572] text-[#171717]'
                : 'bg-[#171717]/75 border-[#F8F6F0]/25 text-[#F8F6F0] hover:border-[#C5A572]'
            }`}
          >
            <Bookmark className="h-4 w-4" />
          </button>

          {business.features?.propertyComparison && (
            <button
              type="button"
              onClick={() => toggleCompare(property.id)}
              aria-label={isCompared ? 'Remove from comparison' : 'Add to comparison'}
              aria-pressed={isCompared}
              className={`inline-flex h-9 w-9 items-center justify-center border transition-colors cursor-pointer ${
                isCompared
                  ? 'bg-[#C5A572] border-[#C5A572] text-[#171717]'
                  : 'bg-[#171717]/75 border-[#F8F6F0]/25 text-[#F8F6F0] hover:border-[#C5A572]'
              }`}
            >
              <Scale className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Explicit Rendering / Sample Label */}
        {(primaryImg?.is_rendering || property.is_sample) && (
          <span className="absolute bottom-2.5 left-3 bg-[#171717]/80 px-2.5 py-0.5 text-[10px] font-medium text-[#F8F6F0]/85">
            {primaryImg?.is_rendering ? 'Architectural Rendering' : 'Sample Concept'}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2 text-[11px] text-[#171717]/65">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#C5A572] shrink-0" />
            {property.location}
          </span>
          {property.project?.name && (
            <Link
              to={`/projects/${property.project.slug}`}
              className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8C7043] hover:underline truncate max-w-[140px]"
            >
              {property.project.name}
            </Link>
          )}
        </div>

        <h3 className="mt-2.5 font-serif-display text-2xl font-medium text-[#171717] group-hover:text-[#9E7E4C] transition-colors">
          <Link to={`/properties/${property.slug}`}>{property.title}</Link>
        </h3>

        <p className="mt-2 text-sm text-[#171717]/70 line-clamp-2 flex-1">
          {property.description}
        </p>

        {/* Key Specs */}
        <div className="mt-5 pt-4 border-t border-[#171717]/10 grid grid-cols-2 gap-3 text-xs">
          <div>
            <p className="text-[10px] uppercase tracking-[0.16em] text-[#171717]/50">
              Pricing
            </p>
            <p className="font-semibold text-[#171717] mt-0.5">
              {formatPropertyPrice(property, business.currencySymbol)}
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.16em] text-[#171717]/50">
              {property.bhk ? `${property.bhk} BHK • Area` : 'Area'}
            </p>
            <p className="font-semibold text-[#171717] mt-0.5 inline-flex items-center gap-1">
              <Maximize2 className="h-3 w-3 text-[#C5A572]" />
              {area
                ? `${new Intl.NumberFormat('en-IN').format(area)} ${property.area_unit}`
                : 'On Request'}
            </p>
          </div>
        </div>

        <Link
          to={`/properties/${property.slug}`}
          className="mt-5 inline-flex min-h-[44px] w-full items-center justify-between border border-[#171717] bg-[#171717] px-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F6F0] hover:bg-[#C5A572] hover:border-[#C5A572] hover:text-[#171717] transition-colors"
        >
          <span>View Details</span>
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
