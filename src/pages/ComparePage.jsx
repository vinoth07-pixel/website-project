import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, X, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../lib/seo';
import { formatPropertyPrice } from '../components/shared/PropertyCard';

export default function ComparePage() {
  const { properties, compareIds, toggleCompare, clearCompare, business } = useApp();

  usePageSeo({
    title: 'Compare Properties',
    description: 'Side-by-side comparison of selected INSYRAA properties.',
    canonicalPath: '/compare',
  });

  const compared = properties.filter((p) => compareIds.includes(p.id));

  const rows = [
    { label: 'Property Type', get: (p) => p.property_type },
    { label: 'Pricing', get: (p) => formatPropertyPrice(p, business.currencySymbol) },
    { label: 'Location', get: (p) => p.location },
    { label: 'BHK / Configuration', get: (p) => (p.bhk ? `${p.bhk} BHK` : 'Not specified') },
    {
      label: 'Built-Up Area',
      get: (p) =>
        p.built_up_area
          ? `${new Intl.NumberFormat('en-IN').format(p.built_up_area)} ${p.area_unit}`
          : 'Not specified',
    },
    {
      label: 'Plot Area',
      get: (p) =>
        p.plot_area
          ? `${new Intl.NumberFormat('en-IN').format(p.plot_area)} ${p.area_unit}`
          : 'Not specified',
    },
    { label: 'Project Status', get: (p) => p.project?.project_status || 'Not specified' },
    { label: 'Possession Status', get: (p) => p.possession_status },
    { label: 'Availability', get: (p) => p.availability_status },
    {
      label: 'Amenities',
      get: (p) =>
        p.project?.amenities?.length ? p.project.amenities.join(', ') : 'Not specified',
    },
  ];

  return (
    <div className="pt-28 pb-24 bg-[#F8F6F0] min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#171717]/12 pb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C7043]">
              Side-by-Side Comparison
            </span>
            <h1 className="mt-2 font-serif-display text-4xl font-medium">
              Compare Properties ({compared.length}/4)
            </h1>
          </div>

          {compared.length > 0 && (
            <button
              type="button"
              onClick={clearCompare}
              className="min-h-[44px] border border-[#171717]/20 bg-white px-4 text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer"
            >
              Clear Selection
            </button>
          )}
        </div>

        {compared.length === 0 ? (
          <div className="border border-[#171717]/15 bg-white p-12 text-center space-y-4">
            <Scale className="h-8 w-8 text-[#C5A572] mx-auto" />
            <h2 className="font-serif-display text-2xl">No properties selected yet</h2>
            <p className="text-sm text-[#171717]/70 max-w-md mx-auto">
              Use the scale icon on any property card to compare up to 4 listings side by
              side.
            </p>
            <Link
              to="/properties"
              className="inline-flex min-h-[44px] items-center gap-2 bg-[#171717] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F6F0]"
            >
              Browse Properties
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto border border-[#171717]/15 bg-white">
            <table className="w-full min-w-[680px] text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#171717]/15">
                  <th className="p-5 w-48 bg-[#F8F6F0] text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171717]/60 align-top">
                    Specification
                  </th>
                  {compared.map((p) => (
                    <th key={p.id} className="p-5 align-top min-w-[220px]">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/properties/${p.slug}`}
                          className="font-serif-display text-lg font-medium text-[#171717] hover:text-[#9E7E4C]"
                        >
                          {p.title}
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleCompare(p.id)}
                          aria-label={`Remove ${p.title} from comparison`}
                          className="p-1 text-[#171717]/50 hover:text-rose-600 cursor-pointer"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#171717]/10">
                {rows.map((row) => (
                  <tr key={row.label}>
                    <td className="p-4 bg-[#F8F6F0]/60 font-semibold uppercase tracking-[0.12em] text-[10px] text-[#171717]/65">
                      {row.label}
                    </td>
                    {compared.map((p) => (
                      <td key={p.id} className="p-4 text-sm text-[#171717]/85">
                        {row.get(p)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
