import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { X, Maximize2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { usePageSeo } from '../lib/seo';
import { hasConfiguredValue } from '../config/business';
import EnquiryForm from '../components/shared/EnquiryForm';
import SiteVisitForm from '../components/shared/SiteVisitForm';

export function AboutPage() {
  const { business } = useApp();
  usePageSeo({
    title: 'About Company',
    description: business.description,
    canonicalPath: '/about',
  });

  return (
    <div className="pt-28 pb-24 bg-[#F8F6F0] min-h-screen">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10 space-y-10">
        <div className="border-b border-[#171717]/12 pb-8">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C7043]">
            Company Profile
          </span>
          <h1 className="mt-2 font-serif-display text-4xl sm:text-5xl font-medium">
            About {business.name}
          </h1>
          <p className="mt-3 text-base text-[#171717]/75 max-w-2xl leading-relaxed">
            {business.description}
          </p>
        </div>

        <div className="overflow-hidden border border-[#171717]/15 aspect-[16/9]">
          <img
            src="/images/insyraa-penthouse.jpg"
            alt="Architectural rendering of INSYRAA travertine living pavilion"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border border-[#171717]/15 bg-white p-8">
          <div>
            <h2 className="font-serif-display text-2xl font-medium">
              Design &amp; Engineering Philosophy
            </h2>
            <p className="mt-3 text-sm text-[#171717]/75 leading-relaxed">
              Every architectural concept prioritizes natural daylight, acoustic stillness,
              and passive climate comfort alongside clear statutory transparency.
            </p>
          </div>
          <div>
            <h2 className="font-serif-display text-2xl font-medium">
              Verification &amp; Transparency
            </h2>
            <p className="mt-3 text-sm text-[#171717]/75 leading-relaxed">
              All corporate registrations, RERA references, and verified project milestones
              are published strictly upon formal verification.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProcessPage() {
  usePageSeo({
    title: 'Buying & Consultation Process',
    description: 'Step-by-step property discovery, pricing request, site visit, and documentation guide.',
    canonicalPath: '/process',
  });

  const steps = [
    ['01', 'Discover Properties', 'Filter residential or commercial concepts by configuration, type, and region.'],
    ['02', 'Review Project Disclosures', 'Inspect availability status, architectural renderings, and RERA reference notes.'],
    ['03', 'Request Latest Pricing', 'Submit an enquiry to receive current unit availability, base pricing, and tax exclusions.'],
    ['04', 'Schedule a Site Visit', 'Request an appointment date and time subject to availability verification.'],
    ['05', 'Review Official Documentation', 'Examine approved plans, specification sheets, and statutory terms before commitment.'],
    ['06', 'Verified Sales Execution', 'Proceed only through authorized developer contracts and formal payment channels.'],
  ];

  return (
    <div className="pt-28 pb-24 bg-[#F8F6F0] min-h-screen">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10 space-y-10">
        <div className="border-b border-[#171717]/12 pb-8">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C7043]">
            Buyer Journey
          </span>
          <h1 className="mt-2 font-serif-display text-4xl sm:text-5xl font-medium">
            Buying &amp; Booking Process
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {steps.map(([num, title, desc]) => (
            <div key={num} className="border border-[#171717]/15 bg-white p-7">
              <span className="font-serif-display text-lg italic text-[#C5A572]">{num}</span>
              <h2 className="mt-2 font-serif-display text-2xl font-medium">{title}</h2>
              <p className="mt-2 text-sm text-[#171717]/75 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function GalleryPage() {
  const [active, setActive] = useState(null);
  usePageSeo({
    title: 'Architectural Gallery',
    description: 'Architectural renderings and spatial studies.',
    canonicalPath: '/gallery',
  });

  const items = [
    { src: '/images/insyraa-villa.jpg', title: 'Courtyard Villa Rendering', caption: 'Architectural Rendering — Cantilevered concrete & reflecting water court.' },
    { src: '/images/insyraa-residences.jpg', title: 'Sky-Garden Towers Rendering', caption: 'Architectural Rendering — Limestone facades with vertical planted terraces.' },
    { src: '/images/insyraa-penthouse.jpg', title: 'Travertine Salon Rendering', caption: 'Architectural Rendering — Double-height glazing overlooking green canopy.' },
    { src: '/images/insyraa-commercial.jpg', title: 'Meridian Commercial Atrium', caption: 'Architectural Rendering — Timber louver curtain wall and reflecting plaza.' },
  ];

  return (
    <div className="pt-28 pb-24 bg-[#F8F6F0] min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-10">
        <div className="border-b border-[#171717]/12 pb-8">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C7043]">
            Visual Archive
          </span>
          <h1 className="mt-2 font-serif-display text-4xl sm:text-5xl font-medium">
            Architectural Renderings &amp; Studies
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((item) => (
            <figure
              key={item.title}
              onClick={() => setActive(item)}
              className="group relative border border-[#171717]/15 bg-[#171717] overflow-hidden cursor-pointer"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="w-full aspect-[16/10] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-3 right-3 h-9 w-9 bg-[#F8F6F0] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="h-4 w-4" />
              </div>
              <figcaption className="p-4 bg-white text-xs">
                <p className="font-serif-display text-lg text-[#171717]">{item.title}</p>
                <p className="text-[#171717]/70 mt-0.5">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {active && (
          <div
            role="dialog"
            aria-modal="true"
            onClick={() => setActive(null)}
            className="fixed inset-0 z-50 bg-[#121212]/95 flex items-center justify-center p-4"
          >
            <div onClick={(e) => e.stopPropagation()} className="max-w-5xl w-full space-y-3">
              <div className="flex justify-between items-center text-[#F8F6F0]">
                <h2 className="font-serif-display text-2xl">{active.title}</h2>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  aria-label="Close image"
                  className="h-11 w-11 border border-white/25 inline-flex items-center justify-center cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <img src={active.src} alt={active.title} className="w-full max-h-[75vh] object-contain bg-black" />
              <p className="text-xs text-[#F8F6F0]/75 text-center">{active.caption}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function ContactPage() {
  const { business } = useApp();
  usePageSeo({
    title: 'Contact & Property Enquiry',
    description: 'Submit a verified property enquiry.',
    canonicalPath: '/contact',
  });

  return (
    <div className="pt-28 pb-24 bg-[#F8F6F0] min-h-screen">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 space-y-10">
        <div className="border-b border-[#171717]/12 pb-8">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C7043]">
            Contact
          </span>
          <h1 className="mt-2 font-serif-display text-4xl sm:text-5xl font-medium">
            Contact &amp; Property Enquiry
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 border border-[#171717]/15 bg-white p-7 space-y-4 text-sm">
            <h2 className="font-serif-display text-2xl font-medium">Company Details</h2>
            <p className="text-[#171717]/75">{business.description}</p>
            {hasConfiguredValue(business.email) && <p><strong>Email:</strong> {business.email}</p>}
            {hasConfiguredValue(business.phone) && <p><strong>Phone:</strong> {business.phone}</p>}
            {hasConfiguredValue(business.address) && <p><strong>Address:</strong> {business.address}</p>}
            {!hasConfiguredValue(business.email) && !hasConfiguredValue(business.phone) && (
              <p className="text-xs text-[#171717]/60">
                Enquiries submitted here are saved directly in our database.
              </p>
            )}
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm sourcePage="/contact" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function BookSiteVisitPage() {
  const [searchParams] = useSearchParams();
  usePageSeo({
    title: 'Schedule a Site Visit',
    description: 'Request a private site visit appointment.',
    canonicalPath: '/book-site-visit',
  });

  return (
    <div className="pt-28 pb-24 bg-[#F8F6F0] min-h-screen">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10 space-y-8">
        <div className="border-b border-[#171717]/12 pb-8">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8C7043]">
            Site Visit Booking
          </span>
          <h1 className="mt-2 font-serif-display text-4xl sm:text-5xl font-medium">
            Book a Site Visit
          </h1>
        </div>

        <SiteVisitForm
          defaultProjectId={searchParams.get('project') || ''}
          defaultPropertyId={searchParams.get('property') || ''}
        />
      </div>
    </div>
  );
}

export function LegalPage({ kind }) {
  const titles = {
    privacy: 'Privacy Policy',
    terms: 'Terms and Conditions',
    disclaimer: 'Property & Legal Disclaimer',
  };
  const title = titles[kind] || 'Legal Notice';

  usePageSeo({
    title,
    description: `${title} for INSYRAA.`,
    canonicalPath: `/${kind}`,
  });

  return (
    <div className="pt-28 pb-24 bg-[#F8F6F0] min-h-screen">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10 space-y-6">
        <h1 className="font-serif-display text-4xl font-medium border-b border-[#171717]/12 pb-6">
          {title}
        </h1>
        <div className="border border-[#171717]/15 bg-white p-8 space-y-4 text-sm text-[#171717]/80 leading-relaxed">
          {kind === 'disclaimer' && (
            <p>
              All architectural imagery, floor-plate measurements, and sample property
              concepts displayed on this website are illustrative unless explicitly marked
              as verified and accompanied by official RERA registration details. Nothing
              on this site constitutes a binding offer for sale, guaranteed appreciation,
              rental return, or financial advice.
            </p>
          )}
          {kind === 'privacy' && (
            <p>
              Personal information submitted via enquiry or site-visit forms (such as
              name, phone number, email, and enquiry notes) is collected solely with your
              consent to respond to your property request. Optional analytics remain
              disabled without configuration and consent, and never transmit personal
              identifiers.
            </p>
          )}
          {kind === 'terms' && (
            <p>
              Property specifications, pricing, taxes, registration charges, and
              availability remain subject to formal confirmation and executed legal
              agreements approved by the developer.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div className="pt-36 pb-24 bg-[#F8F6F0] min-h-screen text-center px-4 space-y-4">
      <h1 className="font-serif-display text-5xl">Page Not Found</h1>
      <p className="text-sm text-[#171717]/70">
        The requested page could not be located.
      </p>
      <Link
        to="/"
        className="inline-flex min-h-[44px] items-center bg-[#171717] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F6F0]"
      >
        Return Home
      </Link>
    </div>
  );
}
