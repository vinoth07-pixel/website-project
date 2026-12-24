import React from 'react';
import { Mail, Phone, MapPin, ArrowUpRight, MessageCircle } from 'lucide-react';
import { InsyraaWordmark } from './Navbar';
import { SITE_CONFIG } from '../config/siteConfig';
import { PROPERTIES } from '../data/insyraaData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const QUICK_LINKS = [
  { label: 'About INSYRAA', href: '#about' },
  { label: 'Featured Properties', href: '#properties' },
  { label: 'Project Pipeline', href: '#projects' },
  { label: 'Development Services', href: '#services' },
  { label: 'Architectural Gallery', href: '#gallery' },
  { label: 'Schedule a Site Visit', href: '#site-visit' },
  { label: 'Contact Concierge', href: '#contact' },
];

export default function Footer({ onJumpSection, onSelectProperty }) {
  return (
    <footer className="bg-[#171717] text-[#F8F6F0]/80 border-t border-[#F8F6F0]/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 pt-16 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#F8F6F0]/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <InsyraaWordmark light />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A572]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm text-[#F8F6F0]/65 leading-relaxed max-w-sm">
              Real estate and property developers crafting architectural residences,
              private courtyard villas, and contemporary commercial landmarks.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              {SITE_CONFIG.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 border border-[#F8F6F0]/15 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F8F6F0]/75 hover:border-[#C5A572] hover:text-[#C5A572] transition-colors"
                >
                  {social.label}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C5A572]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onJumpSection(link.href);
                    }}
                    className="text-sm text-[#F8F6F0]/70 hover:text-[#F8F6F0] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Sample Developments */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C5A572]">
              Sample Portfolio
            </h3>
            <ul className="mt-4 space-y-2.5">
              {PROPERTIES.map((prop) => (
                <li key={prop.id}>
                  <button
                    type="button"
                    onClick={() => onSelectProperty(prop.id)}
                    className="text-left text-sm text-[#F8F6F0]/70 hover:text-[#C5A572] transition-colors cursor-pointer"
                  >
                    {prop.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C5A572]">
              Concierge Desk
            </h3>
            <ul className="space-y-3 text-sm text-[#F8F6F0]/70">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#C5A572] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-[#F8F6F0] transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#C5A572] shrink-0 mt-0.5" />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="hover:text-[#F8F6F0] transition-colors"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#C5A572] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.studioAddress}</span>
              </li>
            </ul>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#C5A572]/40 bg-[#C5A572]/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#C5A572] hover:bg-[#C5A572] hover:text-[#171717] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Advisory
            </a>
          </div>
        </div>

        {/* Bottom Copyright & Sample Disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#F8F6F0]/50">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. {SITE_CONFIG.tagline}
          </p>
          <p>
            Architectural showcase featuring clearly identified sample property concepts.
          </p>
        </div>
      </div>
    </footer>
  );
}
