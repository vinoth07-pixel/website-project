import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  MapPin,
  Building2,
  Home,
  Compass,
  Calendar,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../lib/seo';
import { buildConfiguredWhatsAppUrl } from '../config/business';
import { trackEvent } from '../lib/analytics';
import PropertyCard from '../components/shared/PropertyCard';

const PROPERTY_TYPE_TILES = [
  {
    title: 'Apartments',
    description: 'Sky-garden residences and corner daylight layouts.',
    to: '/apartments',
    icon: Building2,
  },
  {
    title: 'Villas',
    description: 'Low-density detached courtyard residences.',
    to: '/villas',
    icon: Home,
  },
  {
    title: 'Commercial',
    description: 'Column-free corporate floor plates and plazas.',
    to: '/commercial',
    icon: Compass,
  },
  {
    title: 'Residential',
    description: 'All curated residential living concepts.',
    to: '/residential',
    icon: Home,
  },
  {
    title: 'Land & Plots',
    description: 'Plotted development parcels when available.',
    to: '/plots',
    icon: MapPin,
  },
  {
    title: 'Upcoming Projects',
    description: 'Proposed and upcoming architectural concepts.',
    to: '/upcoming-projects',
    icon: ArrowUpRight,
  },
];

const BUYING_STEPS = [
  {
    step: '01',
    title: 'Discover properties',
    desc: 'Filter sample residential and commercial concepts by type, region, and configuration.',
  },
  {
    step: '02',
    title: 'Explore project information',
    desc: 'Review architectural renderings, floor-plate areas, amenities, and status disclosures.',
  },
  {
    step: '03',
    title: 'Request pricing',
    desc: 'Submit a direct enquiry for current unit availability, base pricing, and applicable taxes.',
  },
  {
    step: '04',
    title: 'Book a site visit',
    desc: 'Schedule an in-person or guided walkthrough subject to slot confirmation.',
  },
  {
    step: '05',
    title: 'Review documents and terms',
    desc: 'Inspect statutory disclosures, RERA records where applicable, and specification sheets.',
  },
  {
    step: '06',
    title: 'Proceed through verified sales',
    desc: 'Complete formal allotment and documentation only through authorized legal channels.',
  },
];

export default function HomePage() {
  const { business, projects, properties, locations, testimonials } = useApp();
  const navigate = useNavigate();
  const prefersReduced = useReducedMotion();

  usePageSeo({
    title: `${business.name} — ${business.tagline}`,
    description: business.description,
    canonicalPath: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: business.name,
      description: business.description,
    },
  });

  // Functional Discovery Search Bar State
  const [searchQuery, setSearchQuery] = useState('');
  const [searchLocation, setSearchLocation] = useState('');
  const [searchType, setSearchType] = useState('');
  const [searchBhk, setSearchBhk] = useState('');
  const [searchStatus, setSearchStatus] = useState('');

  const handleDiscoverySearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (searchLocation) params.set('location', searchLocation);
    if (searchType) params.set('category', searchType);
    if (searchBhk) params.set('bhk', searchBhk);
    if (searchStatus) params.set('status', searchStatus);

    trackEvent('property_search', {
      hasQuery: Boolean(searchQuery.trim()),
      category: searchType || 'all',
    });

    const qs = params.toString();
    navigate(`/properties${qs ? `?${qs}` : ''}`);
  };

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);
  const featuredProperties = properties.filter((p) => p.featured).slice(0, 4);
  const whatsappUrl = buildConfiguredWhatsAppUrl(business.whatsapp);

  // Distinct property types from live inventory for the search dropdown
  const availableTypes = Array.from(
    new Set(properties.map((p) => p.property_type))
  );
  const availableStatuses = Array.from(
    new Set(properties.map((p) => p.availability_status))
  );

  return (
    <div>
      {/* SECTION 3 — Cinematic Hero (Never lazy-load hero image) */}
      <section className="relative min-h-[88vh] flex items-end pt-32 pb-16 sm:pb-24 bg-[#171717] text-[#F8F6F0] overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/images/insyraa-villa.jpg"
            alt="INSYRAA architectural rendering of a contemporary courtyard villa"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/60 to-[#171717]/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#171717]/85 via-[#171717]/35 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="max-w-3xl space-y-6"
          >
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C5A572]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5A572]">
                {business.name} • {business.tagline}
              </span>
            </div>

            <h1 className="font-serif-display text-4xl sm:text-6xl lg:text-[4.25rem] font-medium tracking-tight leading-[1.06]">
              Spaces designed{' '}
              <span className="italic text-[#C5A572] font-normal">around life.</span>
            </h1>

            <p className="max-w-xl text-sm sm:text-base text-[#F8F6F0]/80 leading-relaxed font-light">
              Explore {business.name} residential sanctuaries, private courtyard villas,
              and contemporary commercial developments—clearly documented for transparent
              property discovery.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <Link
                to="/properties"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#C5A572] px-7 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] hover:bg-[#F8F6F0] transition-colors"
              >
                Explore properties
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/projects"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#F8F6F0]/35 bg-[#171717]/55 px-7 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F6F0] hover:border-[#C5A572] hover:text-[#C5A572] transition-colors"
              >
                View our projects
              </Link>
            </div>

            <p className="text-[11px] uppercase tracking-[0.16em] text-[#F8F6F0]/55 pt-2">
              Architectural Renderings &amp; Sample Concepts Shown for Showcase
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 4 — Functional Property Discovery Search */}
      {business.features?.propertySearch && (
        <section
          aria-label="Property discovery search"
          className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 -mt-10 mb-16"
        >
          <form
            onSubmit={handleDiscoverySearch}
            className="border border-[#171717]/15 bg-white p-5 sm:p-7 shadow-[0_20px_50px_-20px_rgba(23,23,23,0.18)]"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3.5 items-end">
              <div className="lg:col-span-2">
                <label
                  htmlFor="home-search-q"
                  className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171717]/65 mb-1.5"
                >
                  Keyword or Project
                </label>
                <input
                  id="home-search-q"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search villas, towers, commercial..."
                  className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-3.5 text-sm focus:bg-white focus:border-[#C5A572] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="home-search-loc"
                  className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171717]/65 mb-1.5"
                >
                  Location
                </label>
                <select
                  id="home-search-loc"
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-3 text-sm focus:bg-white focus:border-[#C5A572] focus:outline-none"
                >
                  <option value="">All Locations</option>
                  {locations.map((loc) => (
                    <option key={loc.id} value={loc.name}>
                      {loc.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="home-search-type"
                  className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171717]/65 mb-1.5"
                >
                  Property Type
                </label>
                <select
                  id="home-search-type"
                  value={searchType}
                  onChange={(e) => setSearchType(e.target.value)}
                  className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-3 text-sm focus:bg-white focus:border-[#C5A572] focus:outline-none"
                >
                  <option value="">All Types</option>
                  {availableTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="home-search-status"
                  className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171717]/65 mb-1.5"
                >
                  Status / BHK
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    aria-label="Bedrooms BHK"
                    value={searchBhk}
                    onChange={(e) => setSearchBhk(e.target.value)}
                    className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-2 text-xs focus:bg-white focus:border-[#C5A572] focus:outline-none"
                  >
                    <option value="">BHK</option>
                    <option value="3">3 BHK</option>
                    <option value="4">4 BHK</option>
                  </select>
                  <select
                    aria-label="Availability status"
                    value={searchStatus}
                    onChange={(e) => setSearchStatus(e.target.value)}
                    className="w-full min-h-[44px] border border-[#171717]/20 bg-[#F8F6F0]/60 px-2 text-xs focus:bg-white focus:border-[#C5A572] focus:outline-none"
                  >
                    <option value="">Status</option>
                    {availableStatuses.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-[#171717] px-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F6F0] hover:bg-[#C5A572] hover:text-[#171717] transition-colors cursor-pointer"
              >
                <Search className="h-4 w-4" />
                Find properties
              </button>
            </div>
          </form>
        </section>
      )}

      {/* SECTION 5 — Featured Developments */}
      <section className="py-16 sm:py-24 bg-[#F8F6F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#C5A572]" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C7043]">
                  Featured Developments
                </span>
              </div>
              <h2 className="mt-3 font-serif-display text-3xl sm:text-5xl font-medium">
                Signature Architectural Concepts
              </h2>
            </div>

            <Link
              to="/projects"
              className="inline-flex min-h-[44px] items-center gap-2 border-b border-[#171717] pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] hover:border-[#C5A572] hover:text-[#9E7E4C] self-start md:self-auto"
            >
              View Full Project Catalogue
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="group border border-[#171717]/15 bg-white hover:border-[#C5A572] transition-colors"
              >
                <Link to={`/projects/${project.slug}`} className="block relative overflow-hidden aspect-[16/10] bg-[#EFECE3]">
                  <img
                    src={project.hero_image || '/images/insyraa-residences.jpg'}
                    alt={`${project.name} — architectural rendering`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="bg-[#171717]/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C5A572]">
                      {project.project_type}
                    </span>
                    <span className="bg-[#F8F6F0]/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#171717]">
                      {project.project_status}
                    </span>
                  </div>
                  <span className="absolute bottom-2.5 left-3 bg-[#171717]/80 px-2.5 py-0.5 text-[10px] text-[#F8F6F0]">
                    Architectural Rendering • Sample Concept
                  </span>
                </Link>

                <div className="p-6 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#171717]/65">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#C5A572]" />
                      {project.location}
                    </span>
                    {project.available_units_count > 0 && (
                      <span className="font-semibold text-[#8C7043]">
                        {project.available_units_count} Sample Unit
                        {project.available_units_count === 1 ? '' : 's'} Listed
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif-display text-2xl sm:text-3xl font-medium text-[#171717]">
                    <Link to={`/projects/${project.slug}`} className="hover:text-[#9E7E4C]">
                      {project.name}
                    </Link>
                  </h3>

                  <p className="text-sm text-[#171717]/70 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="pt-2 flex items-center justify-between border-t border-[#171717]/10">
                    <span className="text-xs font-medium text-[#171717]/70">
                      Pricing on Request
                    </span>
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] hover:text-[#9E7E4C]"
                    >
                      View project
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6 — Explore by Property Type */}
      <section className="py-16 sm:py-24 bg-white border-y border-[#171717]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C5A572]" />
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C7043]">
                Property Discovery
              </span>
            </div>
            <h2 className="mt-3 font-serif-display text-3xl sm:text-5xl font-medium">
              Explore by Property Type
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROPERTY_TYPE_TILES.map((tile) => {
              const Icon = tile.icon;
              return (
                <Link
                  key={tile.title}
                  to={tile.to}
                  className="group flex flex-col justify-between border border-[#171717]/15 bg-[#F8F6F0]/60 p-7 hover:bg-[#171717] hover:text-[#F8F6F0] hover:border-[#171717] transition-colors duration-300"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-[#C5A572]" />
                    <ArrowUpRight className="h-4 w-4 opacity-50 group-hover:opacity-100 group-hover:text-[#C5A572]" />
                  </div>
                  <div className="mt-6">
                    <h3 className="font-serif-display text-2xl font-medium">
                      {tile.title}
                    </h3>
                    <p className="mt-1.5 text-sm opacity-75">{tile.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Individual Properties Strip */}
      <section className="py-16 sm:py-24 bg-[#F8F6F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C7043]">
                Sample Property Inventory
              </span>
              <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-medium">
                Available Concept Listings
              </h2>
            </div>
            <Link
              to="/properties"
              className="inline-flex min-h-[44px] items-center gap-2 bg-[#171717] px-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F6F0] hover:bg-[#C5A572] hover:text-[#171717] self-start md:self-auto"
            >
              Browse All Listings
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProperties.map((prop) => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 & 8 — Why Choose INSYRAA & Location Highlights */}
      <section className="py-16 sm:py-24 bg-[#171717] text-[#F8F6F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5A572]">
                Architectural Principles
              </span>
              <h2 className="font-serif-display text-3xl sm:text-5xl font-medium leading-[1.1]">
                Built Around Transparency &amp; Material Craft
              </h2>
              <p className="text-sm text-[#F8F6F0]/70 leading-relaxed">
                We focus on clear project disclosures, natural daylight planning, and
                disciplined construction detailing—presenting only verified information
                as projects progress.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                {
                  title: 'Architectural Proportion',
                  desc: 'Passive shading overhangs, cross-ventilated floor plates, and acoustic glazing.',
                },
                {
                  title: 'Transparent Disclosures',
                  desc: 'Clear separation between proposed concepts, under-construction phases, and completed work.',
                },
                {
                  title: 'Direct Enquiry Access',
                  desc: 'Connect straight to our team without mandatory registration walls.',
                },
                {
                  title: 'Documented Specifications',
                  desc: 'Every property page organizes area metrics, pricing exclusions, and statutory notes clearly.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="border border-[#F8F6F0]/15 bg-[#202020] p-6"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#C5A572]" />
                  <h3 className="mt-3 font-serif-display text-xl">{item.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#F8F6F0]/70 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Location Highlights */}
          <div className="pt-14 border-t border-[#F8F6F0]/12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5A572]">
                  Location Directory
                </span>
                <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-medium">
                  Explore Sample Corridors &amp; Regions
                </h2>
              </div>
              <Link
                to="/locations"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C5A572] hover:underline"
              >
                View All Locations →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {locations.map((loc) => (
                <Link
                  key={loc.id}
                  to={`/locations/${loc.slug}`}
                  className="border border-[#F8F6F0]/15 bg-[#202020] p-5 hover:border-[#C5A572] transition-colors"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C5A572]">
                    {loc.is_approximate ? 'Approximate Sample Region' : loc.city}
                  </p>
                  <h3 className="mt-2 font-serif-display text-xl text-[#F8F6F0]">
                    {loc.name}
                  </h3>
                  <p className="mt-2 text-xs text-[#F8F6F0]/65">
                    {loc.project_count} Project{loc.project_count === 1 ? '' : 's'} •{' '}
                    {loc.property_count} Propert{loc.property_count === 1 ? 'y' : 'ies'}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 — Buying & Booking Process */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#171717]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C7043]">
                Transparent Journey
              </span>
              <h2 className="mt-2 font-serif-display text-3xl sm:text-5xl font-medium">
                Buying &amp; Consultation Process
              </h2>
            </div>
            <Link
              to="/process"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] hover:text-[#9E7E4C]"
            >
              Read Full Process Guide →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BUYING_STEPS.map((item) => (
              <div key={item.step} className="border border-[#171717]/12 bg-[#F8F6F0]/60 p-7">
                <span className="font-serif-display text-lg italic text-[#C5A572]">
                  {item.step}
                </span>
                <h3 className="mt-2 font-serif-display text-xl font-medium text-[#171717]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#171717]/70 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11 — Verified Customer Testimonials (Hidden unless verified reviews exist) */}
      {testimonials.length > 0 && (
        <section className="py-16 sm:py-24 bg-[#F8F6F0] border-b border-[#171717]/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
            <h2 className="font-serif-display text-3xl sm:text-4xl font-medium mb-10">
              Verified Client Perspectives
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <blockquote
                  key={t.id}
                  className="border border-[#171717]/15 bg-white p-7 space-y-4"
                >
                  <p className="text-sm text-[#171717]/80 leading-relaxed">“{t.quote}”</p>
                  <footer className="text-xs font-semibold text-[#171717]">
                    {t.customer_name}
                    {t.project_name && (
                      <span className="block text-[11px] font-normal text-[#8C7043] mt-0.5">
                        {t.project_name}
                      </span>
                    )}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 12 — Final Conversion CTA */}
      <section className="py-20 sm:py-28 bg-[#F8F6F0]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center space-y-6">
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8C7043]">
            Begin a Conversation
          </span>
          <h2 className="font-serif-display text-3xl sm:text-5xl font-medium text-[#171717] leading-[1.12]">
            Your next property begins with a conversation.
          </h2>
          <p className="text-sm sm:text-base text-[#171717]/70 max-w-2xl mx-auto">
            Browse available sample concepts, request pricing details, or book a private
            walkthrough with our property team.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
            <Link
              to="/properties"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#171717] px-7 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F6F0] hover:bg-[#C5A572] hover:text-[#171717] transition-colors"
            >
              Explore properties
            </Link>

            <Link
              to="/book-site-visit"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#171717]/25 bg-white px-7 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] hover:border-[#C5A572]"
            >
              <Calendar className="h-4 w-4 text-[#C5A572]" />
              Book a site visit
            </Link>

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { source: 'home_cta' })}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#C5A572] px-7 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] hover:bg-[#171717] hover:text-[#F8F6F0] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp us
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
