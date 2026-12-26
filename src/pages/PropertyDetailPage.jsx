import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Scale,
  CheckCircle2,
  FileText,
  ExternalLink,
} from 'lucide-react';
import { api } from '../lib/api';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../lib/seo';
import { trackEvent } from '../lib/analytics';
import { formatPropertyPrice } from '../components/shared/PropertyCard';
import EnquiryForm from '../components/shared/EnquiryForm';

export default function PropertyDetailPage() {
  const { slug } = useParams();
  const { business, compareIds, toggleCompare } = useApp();
  const [property, setProperty] = useState(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    setActiveImageIdx(0);

    api
      .getPropertyBySlug(slug)
      .then((res) => {
        if (!cancelled) {
          setProperty(res.property);
          trackEvent('property_view', { category: res.property?.property_type });
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || 'Property not found.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  usePageSeo({
    title: property ? property.title : 'Property Details',
    description: property?.description || 'INSYRAA property specifications and enquiry.',
    canonicalPath: `/properties/${slug}`,
  });

  if (loading) {
    return (
      <div className="pt-36 pb-24 text-center bg-[#F8F6F0] min-h-screen text-sm">
        Loading property specifications...
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="pt-36 pb-24 text-center bg-[#F8F6F0] min-h-screen px-4 space-y-4">
        <h1 className="font-serif-display text-3xl">Property Listing Unavailable</h1>
        <p className="text-sm text-[#171717]/70">{error}</p>
        <Link
          to="/properties"
          className="inline-flex min-h-[44px] items-center bg-[#171717] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F6F0]"
        >
          Back to Catalogue
        </Link>
      </div>
    );
  }

  const images = property.images?.length
    ? property.images
    : [{ image_url: property.primary_image, alt_text: property.title, is_rendering: true }];
  const activeImg = images[activeImageIdx] || images[0];

  // Build Overview Specification rows dynamically — NEVER display empty fields!
  const specRows = [
    { label: 'Property Type', value: property.property_type },
    property.bhk ? { label: 'BHK', value: `${property.bhk} BHK` } : null,
    property.bedrooms ? { label: 'Bedrooms', value: property.bedrooms } : null,
    property.bathrooms ? { label: 'Bathrooms', value: property.bathrooms } : null,
    property.built_up_area
      ? {
          label: 'Built-Up Area',
          value: `${new Intl.NumberFormat('en-IN').format(property.built_up_area)} ${property.area_unit}`,
        }
      : null,
    property.carpet_area
      ? {
          label: 'Carpet Area',
          value: `${new Intl.NumberFormat('en-IN').format(property.carpet_area)} ${property.area_unit}`,
        }
      : null,
    property.plot_area
      ? {
          label: 'Plot Area',
          value: `${new Intl.NumberFormat('en-IN').format(property.plot_area)} ${property.area_unit}`,
        }
      : null,
    property.floor !== null && property.floor !== undefined
      ? { label: 'Floor', value: `Floor ${property.floor}` }
      : null,
    property.total_floors
      ? { label: 'Total Floors', value: property.total_floors }
      : null,
    property.parking ? { label: 'Parking', value: property.parking } : null,
    property.facing ? { label: 'Facing', value: property.facing } : null,
    property.furnishing_status
      ? { label: 'Furnishing', value: property.furnishing_status }
      : null,
    { label: 'Possession Status', value: property.possession_status },
    { label: 'Availability', value: property.availability_status },
  ].filter(Boolean);

  const isCompared = compareIds.includes(property.id);

  return (
    <div className="pt-28 pb-24 bg-[#F8F6F0] min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-12">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-between gap-4 border-b border-[#171717]/12 pb-4 text-xs">
          <Link
            to="/properties"
            className="inline-flex min-h-[44px] items-center gap-2 font-semibold uppercase tracking-[0.16em] text-[#171717] hover:text-[#9E7E4C]"
          >
            <ArrowLeft className="h-4 w-4" />
            All Properties
          </Link>

          <div className="flex items-center gap-2">
            {property.is_sample && (
              <span className="border border-[#171717]/20 bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em]">
                Sample Concept Listing
              </span>
            )}
            <span className="bg-[#171717] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C5A572]">
              {property.availability_status}
            </span>
          </div>
        </nav>

        {/* SECTION A — Property Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-3">
            {property.project && (
              <Link
                to={`/projects/${property.project.slug}`}
                className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#8C7043] hover:underline"
              >
                Project: {property.project.name}
              </Link>
            )}
            <h1 className="font-serif-display text-4xl sm:text-5xl font-medium leading-[1.08]">
              {property.title}
            </h1>
            <p className="inline-flex items-center gap-2 text-sm text-[#171717]/75">
              <MapPin className="h-4 w-4 text-[#C5A572]" />
              {property.location}
            </p>
          </div>

          <div className="lg:col-span-4 border border-[#171717]/15 bg-white p-6 space-y-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8C7043]">
              Pricing &amp; Status
            </p>
            <p className="font-serif-display text-2xl text-[#171717]">
              {formatPropertyPrice(property, business.currencySymbol)}
            </p>
            {property.price_notes && (
              <p className="text-xs text-[#171717]/65 leading-relaxed">
                {property.price_notes}
              </p>
            )}
            <div className="flex flex-wrap gap-2 pt-2">
              <a
                href="#property-enquiry"
                className="flex-1 inline-flex min-h-[44px] items-center justify-center bg-[#171717] px-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F6F0] hover:bg-[#C5A572] hover:text-[#171717]"
              >
                Enquire Now
              </a>
              {business.features?.propertyComparison && (
                <button
                  type="button"
                  onClick={() => toggleCompare(property.id)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#171717]/20 px-4 text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer"
                >
                  <Scale className="h-3.5 w-3.5 text-[#C5A572]" />
                  {isCompared ? 'Compared' : 'Compare'}
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Gallery Viewer */}
        <section className="space-y-3">
          <div className="relative overflow-hidden border border-[#171717]/15 bg-[#171717] aspect-[16/9]">
            <img
              src={activeImg.image_url}
              alt={activeImg.alt_text || property.title}
              className="h-full w-full object-cover"
            />
            {(activeImg.caption || activeImg.is_rendering) && (
              <div className="absolute bottom-3 left-3 right-3 sm:right-auto bg-[#171717]/85 px-3.5 py-1.5 text-xs text-[#F8F6F0]">
                {activeImg.caption || 'Architectural Rendering — Proposed Design Concept'}
              </div>
            )}
          </div>

          {images.length > 1 && (
            <div className="flex flex-wrap gap-3">
              {images.map((img, i) => (
                <button
                  key={img.id || i}
                  type="button"
                  onClick={() => setActiveImageIdx(i)}
                  className={`overflow-hidden border-2 w-28 sm:w-36 aspect-[16/10] cursor-pointer ${
                    i === activeImageIdx
                      ? 'border-[#C5A572]'
                      : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img.image_url}
                    alt={img.alt_text}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-10">
            {/* Overview & Description */}
            <section className="border border-[#171717]/15 bg-white p-7 space-y-4">
              <h2 className="font-serif-display text-2xl sm:text-3xl font-medium">
                Property Overview
              </h2>
              <p className="text-sm sm:text-base text-[#171717]/75 leading-relaxed">
                {property.description}
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 divide-y divide-[#171717]/10 pt-2">
                {specRows.map((row) => (
                  <div key={row.label} className="py-3 flex items-center justify-between gap-3 text-xs">
                    <dt className="uppercase tracking-[0.14em] text-[#171717]/55">
                      {row.label}
                    </dt>
                    <dd className="font-semibold text-[#171717] text-right">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* SECTION C — Pricing Disclosure */}
            <section className="border border-[#171717]/15 bg-white p-7 space-y-3">
              <h2 className="font-serif-display text-2xl font-medium">
                Pricing &amp; Statutory Notes
              </h2>
              <p className="text-sm font-semibold text-[#171717]">
                {formatPropertyPrice(property, business.currencySymbol)}
              </p>
              <p className="text-xs text-[#171717]/70 leading-relaxed">
                Taxes (GST where applicable), stamp duty, registration charges, and
                ancillary statutory fees are excluded unless explicitly stated in an
                approved allotment schedule. Prices and unit availability remain subject to
                formal confirmation.
              </p>
            </section>

            {/* SECTION D — Documents (Only shown when supplied & public) */}
            {property.documents?.length > 0 && (
              <section className="border border-[#171717]/15 bg-white p-7 space-y-4">
                <h2 className="font-serif-display text-2xl font-medium">
                  Plans &amp; Documents
                </h2>
                <div className="space-y-2">
                  {property.documents.map((doc) => (
                    <a
                      key={doc.id}
                      href={doc.document_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent('brochure_download', { docType: doc.document_type })
                      }
                      className="flex min-h-[44px] items-center justify-between border border-[#171717]/15 px-4 text-xs font-semibold hover:border-[#C5A572]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <FileText className="h-4 w-4 text-[#C5A572]" />
                        {doc.document_name}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </section>
            )}

            {/* SECTION E — Amenities (from linked project when present) */}
            {property.project?.amenities?.length > 0 && (
              <section className="border border-[#171717]/15 bg-white p-7 space-y-4">
                <h2 className="font-serif-display text-2xl font-medium">
                  Project Amenities
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {property.project.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-2.5 border border-[#171717]/10 bg-[#F8F6F0]/60 px-4 py-3 text-xs font-medium"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#C5A572] shrink-0" />
                      {amenity}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* SECTION F & G — Location & Parent Project */}
            <section className="border border-[#171717]/15 bg-white p-7 space-y-4">
              <h2 className="font-serif-display text-2xl font-medium">
                Location &amp; Project Context
              </h2>
              <p className="text-sm text-[#171717]/75">
                <strong>Region:</strong> {property.location}.{' '}
                {!property.verified &&
                  'Coordinates and site address are illustrative for this sample concept and will be published upon verification.'}
              </p>

              {property.project && (
                <div className="border-t border-[#171717]/10 pt-4 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C7043]">
                      Parent Development • {property.project.project_status}
                    </p>
                    <p className="font-serif-display text-xl mt-0.5">
                      {property.project.name}
                    </p>
                    <p className="text-xs text-[#171717]/60 mt-1">
                      {property.project.rera_id
                        ? `RERA Ref: ${property.project.rera_id}`
                        : 'RERA registration details pending / not applicable to sample concepts.'}
                    </p>
                  </div>
                  <Link
                    to={`/projects/${property.project.slug}`}
                    className="inline-flex min-h-[44px] items-center border border-[#171717] px-4 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#171717] hover:text-[#F8F6F0]"
                  >
                    View Project Page
                  </Link>
                </div>
              )}
            </section>
          </div>

          {/* SECTION H — Enquiry & Site Visit Sidebar */}
          <div id="property-enquiry" className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
            <EnquiryForm
              defaultPropertyId={property.id}
              defaultProjectId={property.project_id || ''}
              sourcePage={`/properties/${property.slug}`}
              heading={`Enquire about ${property.title}`}
            />

            {business.features?.siteVisitBooking && (
              <Link
                to={`/book-site-visit?property=${property.id}${
                  property.project_id ? `&project=${property.project_id}` : ''
                }`}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 border border-[#171717] bg-[#F8F6F0] text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] hover:bg-[#171717] hover:text-[#F8F6F0] transition-colors"
              >
                <Calendar className="h-4 w-4 text-[#C5A572]" />
                Book a Site Visit for This Property
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
