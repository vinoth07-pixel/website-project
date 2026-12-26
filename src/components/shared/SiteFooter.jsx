import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { hasConfiguredValue, buildConfiguredWhatsAppUrl } from '../../config/business';
import { InsyraaLogo } from './SiteHeader';

export default function SiteFooter() {
  const { business } = useApp();

  const hasPhone = hasConfiguredValue(business.phone);
  const hasEmail = hasConfiguredValue(business.email);
  const hasAddress = hasConfiguredValue(business.address);
  const whatsappUrl = buildConfiguredWhatsAppUrl(business.whatsapp);

  const socials = [
    { label: 'Instagram', href: business.instagram },
    { label: 'LinkedIn', href: business.linkedin },
    { label: 'Facebook', href: business.facebook },
  ].filter((s) => hasConfiguredValue(s.href));

  return (
    <footer className="bg-[#171717] text-[#F8F6F0]/80 border-t border-[#F8F6F0]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 pt-16 pb-28 lg:pb-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#F8F6F0]/12">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <InsyraaLogo light />
            {hasConfiguredValue(business.tagline) && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A572]">
                {business.tagline}
              </p>
            )}
            <p className="text-sm text-[#F8F6F0]/65 leading-relaxed max-w-sm">
              {business.description}
            </p>
            {socials.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 border border-[#F8F6F0]/15 px-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F8F6F0]/80 hover:border-[#C5A572] hover:text-[#C5A572] transition-colors"
                  >
                    {s.label}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Properties & Categories */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C5A572]">
              Properties
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/properties" className="hover:text-white transition-colors">All Properties</Link></li>
              <li><Link to="/residential" className="hover:text-white transition-colors">Residential</Link></li>
              <li><Link to="/apartments" className="hover:text-white transition-colors">Apartments</Link></li>
              <li><Link to="/villas" className="hover:text-white transition-colors">Villas</Link></li>
              <li><Link to="/commercial" className="hover:text-white transition-colors">Commercial</Link></li>
              <li><Link to="/plots" className="hover:text-white transition-colors">Land &amp; Plots</Link></li>
            </ul>
          </div>

          {/* Projects & Company */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C5A572]">
              Developments &amp; Studio
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/projects" className="hover:text-white transition-colors">Project Catalogue</Link></li>
              <li><Link to="/upcoming-projects" className="hover:text-white transition-colors">Upcoming Projects</Link></li>
              <li><Link to="/locations" className="hover:text-white transition-colors">Locations</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Company</Link></li>
              <li><Link to="/process" className="hover:text-white transition-colors">Buying Process</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Project Gallery</Link></li>
              {business.features?.emiCalculator && (
                <li><Link to="/emi-calculator" className="hover:text-white transition-colors">EMI Estimator</Link></li>
              )}
            </ul>
          </div>

          {/* Verified Contact Channels */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C5A572]">
              Contact &amp; Enquiries
            </h3>
            <ul className="space-y-3 text-sm text-[#F8F6F0]/70">
              {hasEmail && (
                <li className="flex items-start gap-2.5">
                  <Mail className="h-4 w-4 text-[#C5A572] shrink-0 mt-0.5" />
                  <a href={`mailto:${business.email}`} className="hover:text-white">
                    {business.email}
                  </a>
                </li>
              )}
              {hasPhone && (
                <li className="flex items-start gap-2.5">
                  <Phone className="h-4 w-4 text-[#C5A572] shrink-0 mt-0.5" />
                  <a href={`tel:${business.phone}`} className="hover:text-white">
                    {business.phone}
                  </a>
                </li>
              )}
              {hasAddress && (
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#C5A572] shrink-0 mt-0.5" />
                  <span>
                    {[business.address, business.city, business.state, business.country]
                      .filter(Boolean)
                      .join(', ')}
                  </span>
                </li>
              )}
              {!hasEmail && !hasPhone && !hasAddress && (
                <li className="text-xs text-[#F8F6F0]/55 leading-relaxed">
                  Online enquiry and site-visit forms are active below.
                </li>
              )}
            </ul>

            <div className="flex flex-wrap gap-2 pt-1">
              <Link
                to="/contact"
                className="inline-flex min-h-[44px] items-center border border-[#F8F6F0]/25 px-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F6F0] hover:border-[#C5A572] hover:text-[#C5A572] transition-colors"
              >
                Enquiry Form
              </Link>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center bg-[#C5A572] px-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#171717] hover:bg-[#F8F6F0] transition-colors"
                >
                  WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Legal & Compliance Row */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#F8F6F0]/55">
          <p>
            © {new Date().getFullYear()} {business.legalName || business.name}. Sample
            architectural renderings and illustrative concept data only.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy" className="hover:text-[#F8F6F0]">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-[#F8F6F0]">Terms</Link>
            <Link to="/disclaimer" className="hover:text-[#F8F6F0]">Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
