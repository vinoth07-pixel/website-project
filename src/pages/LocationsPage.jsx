import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MapPin, ArrowUpRight, ArrowLeft, Info } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../lib/api';
import { usePageSeo } from '../lib/seo';
import PropertyCard from '../components/shared/PropertyCard';

export function LocationsIndexPage() {
  const { locations } = useApp();

  usePageSeo({
    title: 'Locations Directory',
    description: 'Explore INSYRAA development regions and corridors.',
    canonicalPath: '/locations',
  });

  return (
    <div className="pt-28 pb-24 bg-[#F8F6F0] min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-10">
        <div className="border-b border-[#171717]/12 pb-8">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C7043]">
            Regional Presence
          </span>
          <h1 className="mt-2 font-serif-display text-4xl sm:text-5xl font-medium">
            Development Locations
          </h1>
          <p className="mt-2 text-sm text-[#171717]/70 max-w-2xl">
            Regions marked as sample or approximate are conceptual demonstration corridors
            until verified site coordinates are published.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {locations.map((loc) => (
            <Link
              key={loc.id}
              to={`/locations/${loc.slug}`}
              className="group border border-[#171717]/15 bg-white p-8 hover:border-[#C5A572] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8C7043]">
                    <MapPin className="h-3.5 w-3.5 text-[#C5A572]" />
                    {loc.is_approximate ? 'Approximate Sample Corridor' : `${loc.city}, ${loc.state}`}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#171717]/40 group-hover:text-[#C5A572]" />
                </div>
                <h2 className="mt-3 font-serif-display text-2xl sm:text-3xl font-medium">
                  {loc.name}
                </h2>
                <p className="mt-2 text-sm text-[#171717]/70 leading-relaxed">
                  {loc.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#171717]/10 text-xs font-semibold text-[#171717]">
                {loc.project_count} Sample Project{loc.project_count === 1 ? '' : 's'} •{' '}
                {loc.property_count} Listing{loc.property_count === 1 ? '' : 's'}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function LocationDetailPage() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    api
      .getLocationBySlug(slug)
      .then((res) => {
        if (!cancelled) setData(res);
      })
      .catch(() => {
        if (!cancelled) setData(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  usePageSeo({
    title: data?.location?.name || 'Location Details',
    description: data?.location?.description || 'Location details and listings.',
    canonicalPath: `/locations/${slug}`,
  });

  if (loading) {
    return (
      <div className="pt-36 pb-24 text-center bg-[#F8F6F0] min-h-screen text-sm">
        Loading location details...
      </div>
    );
  }

  if (!data?.location) {
    return (
      <div className="pt-36 pb-24 text-center bg-[#F8F6F0] min-h-screen space-y-4">
        <h1 className="font-serif-display text-3xl">Location Not Found</h1>
        <Link to="/locations" className="underline text-xs uppercase tracking-widest">
          Back to Locations
        </Link>
      </div>
    );
  }

  const { location, properties } = data;
  const hasVerifiedCoords =
    location.verified &&
    typeof location.latitude === 'number' &&
    typeof location.longitude === 'number';

  return (
    <div className="pt-28 pb-24 bg-[#F8F6F0] min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-10">
        <Link
          to="/locations"
          className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em]"
        >
          <ArrowLeft className="h-4 w-4" />
          All Locations
        </Link>

        <div className="border border-[#171717]/15 bg-white p-8 space-y-4">
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8C7043]">
            {location.is_approximate ? 'Approximate Sample Corridor' : `${location.city}, ${location.state}`}
          </span>
          <h1 className="font-serif-display text-4xl font-medium">{location.name}</h1>
          <p className="text-sm text-[#171717]/75 max-w-3xl">{location.description}</p>

          {hasVerifiedCoords ? (
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${location.latitude},${location.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 bg-[#171717] px-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F6F0]"
            >
              Open Directions
            </a>
          ) : (
            <div className="flex items-start gap-2.5 border border-[#C5A572]/40 bg-[#F8F6F0] p-4 text-xs text-[#171717]/75">
              <Info className="h-4 w-4 text-[#C5A572] shrink-0 mt-0.5" />
              <span>
                Exact map coordinates and interactive maps are hidden until verified site
                addresses and map API keys are configured.
              </span>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <h2 className="font-serif-display text-3xl font-medium">
            Listings in {location.name}
          </h2>
          {properties.length === 0 ? (
            <p className="text-sm text-[#171717]/70">No published listings in this region yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {properties.map((prop) => (
                <PropertyCard key={prop.id} property={prop} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
