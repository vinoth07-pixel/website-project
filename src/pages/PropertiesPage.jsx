import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, SlidersHorizontal, X, Scale, ArrowUpDown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../lib/api';
import { usePageSeo } from '../lib/seo';
import { trackEvent } from '../lib/analytics';
import PropertyCard from '../components/shared/PropertyCard';

export default function PropertiesPage({
  presetCategory = '',
  pageTitle = 'Property Catalogue',
  pageSubtitle = 'Filter and compare residences, villas, and commercial spaces.',
}) {
  const { locations, projects, properties: allBootstrapProps, compareIds } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [results, setResults] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const q = searchParams.get('q') || '';
  const category = presetCategory || searchParams.get('category') || 'All';
  const location = searchParams.get('location') || '';
  const project = searchParams.get('project') || '';
  const status = searchParams.get('status') || 'All';
  const bhk = searchParams.get('bhk') || 'All';
  const minArea = searchParams.get('minArea') || '';
  const sort = searchParams.get('sort') || 'featured';
  const page = Number(searchParams.get('page') || 1);

  usePageSeo({
    title: pageTitle,
    description: pageSubtitle,
    canonicalPath: window.location.pathname,
  });

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    api
      .getProperties({
        q,
        category: category === 'All' ? '' : category,
        location,
        project,
        status: status === 'All' ? '' : status,
        bhk: bhk === 'All' ? '' : bhk,
        minArea,
        sort,
        page,
        limit: 12,
      })
      .then((res) => {
        if (!cancelled) {
          setResults(res.items || []);
          setTotal(res.total || 0);
        }
      })
      .catch(() => {
        if (!cancelled) setResults([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [q, category, location, project, status, bhk, minArea, sort, page]);

  const updateFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'All') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    next.delete('page');
    setSearchParams(next);
    trackEvent('property_filter', { filterKey: key });
  };

  const clearAllFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  const availableCategories = useMemo(
    () => ['All', ...Array.from(new Set(allBootstrapProps.map((p) => p.property_type)))],
    [allBootstrapProps]
  );

  const availableStatuses = useMemo(
    () => ['All', ...Array.from(new Set(allBootstrapProps.map((p) => p.availability_status)))],
    [allBootstrapProps]
  );

  const availableBhk = useMemo(() => {
    const values = Array.from(
      new Set(allBootstrapProps.map((p) => p.bhk ?? p.bedrooms).filter((v) => Number.isFinite(v)))
    ).sort((a, b) => a - b);
    return ['All', ...values];
  }, [allBootstrapProps]);

  const catalogIsSampleOnly =
    allBootstrapProps.length > 0 && allBootstrapProps.every((p) => Boolean(p.is_sample));

  const filterControls = (
    <div className="space-y-5">
      <div>
        <label htmlFor="cat-q" className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171717]/65 mb-1.5">
          Search Keywords
        </label>
        <div className="relative">
          <Search className="h-4 w-4 text-[#171717]/40 absolute left-3 top-3.5" />
          <input
            id="cat-q"
            type="text"
            value={q}
            onChange={(e) => updateFilter('q', e.target.value)}
            placeholder="Title, area, type..."
            className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 pl-9 pr-3 text-sm focus:bg-white focus:border-[#C5A572] focus:outline-none"
          />
        </div>
      </div>

      {!presetCategory && (
        <div>
          <label htmlFor="cat-type" className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171717]/65 mb-1.5">
            Property Type
          </label>
          <select
            id="cat-type"
            value={category}
            onChange={(e) => updateFilter('category', e.target.value)}
            className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-3 text-sm focus:bg-white focus:border-[#C5A572] focus:outline-none"
          >
            {availableCategories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label htmlFor="cat-loc" className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171717]/65 mb-1.5">
          Location
        </label>
        <select
          id="cat-loc"
          value={location}
          onChange={(e) => updateFilter('location', e.target.value)}
          className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-3 text-sm focus:bg-white focus:border-[#C5A572] focus:outline-none"
        >
          <option value="">All Locations</option>
          {locations.map((l) => (
            <option key={l.id} value={l.name}>{l.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="cat-proj" className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171717]/65 mb-1.5">
          Development Project
        </label>
        <select
          id="cat-proj"
          value={project}
          onChange={(e) => updateFilter('project', e.target.value)}
          className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-3 text-sm focus:bg-white focus:border-[#C5A572] focus:outline-none"
        >
          <option value="">All Projects</option>
          {projects.map((p) => (
            <option key={p.id} value={p.slug}>{p.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="cat-status" className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171717]/65 mb-1.5">
          Availability / Stage
        </label>
        <select
          id="cat-status"
          value={status}
          onChange={(e) => updateFilter('status', e.target.value)}
          className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-3 text-sm focus:bg-white focus:border-[#C5A572] focus:outline-none"
        >
          {availableStatuses.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="cat-bhk" className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171717]/65 mb-1.5">
            Bedrooms / BHK
          </label>
          <select
            id="cat-bhk"
            value={bhk}
            onChange={(e) => updateFilter('bhk', e.target.value)}
            className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-3 text-sm focus:bg-white focus:border-[#C5A572] focus:outline-none"
          >
            {availableBhk.map((b) => (
              <option key={b} value={b === 'All' ? 'All' : String(b)}>
                {b === 'All' ? 'Any' : `${b} BHK`}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="cat-area" className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171717]/65 mb-1.5">
            Min Area (sq.ft.)
          </label>
          <input
            id="cat-area"
            type="number"
            min={0}
            value={minArea}
            onChange={(e) => updateFilter('minArea', e.target.value)}
            placeholder="e.g., 2000"
            className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-3 text-sm focus:bg-white focus:border-[#C5A572] focus:outline-none"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={clearAllFilters}
        className="w-full min-h-[44px] border border-[#171717]/20 text-xs font-semibold uppercase tracking-[0.14em] text-[#171717] hover:border-[#C5A572] cursor-pointer"
      >
        Clear All Filters
      </button>
    </div>
  );

  return (
    <div className="pt-28 pb-24 bg-[#F8F6F0] min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Page Header */}
        <div className="border-b border-[#171717]/12 pb-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C7043]">
              {catalogIsSampleOnly ? 'INSYRAA Discovery • Sample Inventory' : 'INSYRAA Discovery'}
            </span>
            <h1 className="mt-2 font-serif-display text-4xl sm:text-5xl font-medium">
              {pageTitle}
            </h1>
            <p className="mt-2 text-sm text-[#171717]/70 max-w-2xl">{pageSubtitle}</p>
          </div>

          {compareIds.length > 0 && (
            <Link
              to="/compare"
              className="inline-flex min-h-[44px] items-center gap-2 bg-[#171717] px-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#C5A572] self-start md:self-auto"
            >
              <Scale className="h-4 w-4" />
              Compare Selected ({compareIds.length})
            </Link>
          )}
        </div>

        {/* Mobile Filter & Sort Toolbar */}
        <div className="lg:hidden flex items-center justify-between gap-3 mb-6">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#171717]/20 bg-white px-4 text-xs font-semibold uppercase tracking-[0.14em]"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#C5A572]" />
            Filters
          </button>

          <select
            aria-label="Sort properties"
            value={sort}
            onChange={(e) => updateFilter('sort', e.target.value)}
            className="min-h-[44px] border border-[#171717]/20 bg-white px-3 text-xs font-semibold uppercase tracking-[0.12em]"
          >
            <option value="featured">Sort: Featured</option>
            <option value="newest">Sort: Newest</option>
            <option value="area_desc">Sort: Largest Area</option>
            <option value="price_asc">Sort: Price Low to High</option>
            <option value="price_desc">Sort: Price High to Low</option>
          </select>
        </div>

        {/* Mobile Filter Drawer */}
        {mobileFiltersOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-[#171717]/70 flex justify-end">
            <div className="w-full max-w-sm bg-[#F8F6F0] h-full overflow-y-auto p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-[#171717]/12 pb-3">
                <h2 className="font-serif-display text-2xl">Filter Properties</h2>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="h-11 w-11 inline-flex items-center justify-center border border-[#171717]/20"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {filterControls}
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full min-h-[44px] bg-[#171717] text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F6F0]"
              >
                Show {total} Result{total === 1 ? '' : 's'}
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-4 border border-[#171717]/15 bg-white p-6 sticky top-28">
            <h2 className="font-serif-display text-xl pb-4 mb-5 border-b border-[#171717]/10">
              Filter Inventory
            </h2>
            {filterControls}
          </aside>

          {/* Results Column */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between border border-[#171717]/12 bg-white px-5 py-3.5 text-xs">
              <span className="font-semibold text-[#171717]">
                {loading
                  ? 'Searching inventory...'
                  : `${total} matching ${catalogIsSampleOnly ? 'sample ' : ''}propert${total === 1 ? 'y' : 'ies'}`}
              </span>

              <div className="hidden lg:flex items-center gap-2">
                <ArrowUpDown className="h-3.5 w-3.5 text-[#C5A572]" />
                <select
                  aria-label="Sort properties"
                  value={sort}
                  onChange={(e) => updateFilter('sort', e.target.value)}
                  className="bg-transparent text-xs font-semibold uppercase tracking-[0.12em] focus:outline-none cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="newest">Newest</option>
                  <option value="area_desc">Largest Area</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {!loading && results.length === 0 ? (
              <div className="border border-[#171717]/15 bg-white p-12 text-center space-y-4">
                <h3 className="font-serif-display text-2xl">
                  No matching properties found
                </h3>
                <p className="text-sm text-[#171717]/70 max-w-md mx-auto">
                  No listings match your current filter combination. Clear filters to view
                  all available {catalogIsSampleOnly ? 'sample ' : ''}developments.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="inline-flex min-h-[44px] items-center bg-[#171717] px-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F6F0] cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {results.map((prop) => (
                  <PropertyCard key={prop.id} property={prop} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
