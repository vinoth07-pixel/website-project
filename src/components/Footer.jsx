import React from 'react';
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Linkedin,
  Instagram,
  Globe,
  Dribbble,
} from 'lucide-react';
import { AgencyLogo } from './Navbar';
import { AGENCY_CONFIG, SERVICES } from '../data/agencyData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const QUICK_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Industries', href: '#industries' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

const SOCIAL_LINKS = [
  {
    name: 'Behance Portfolio',
    href: 'https://www.behance.net',
    icon: Globe,
  },
  {
    name: 'Dribbble',
    href: 'https://dribbble.com',
    icon: Dribbble,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com',
    icon: Linkedin,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com',
    icon: Instagram,
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#0F1115] text-zinc-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <AgencyLogo dark />
            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              A specialized web design and development studio crafting high-converting
              digital experiences for Coaching Centres, Academic Institutions, and Real
              Estate Businesses.
            </p>
            <div className="flex items-center gap-2.5">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 hover:bg-indigo-600 hover:border-indigo-500 hover:text-white transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-zinc-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-sm text-zinc-400 hover:text-white transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
                <a
                  href={`mailto:${AGENCY_CONFIG.email}`}
                  className="hover:text-white transition-colors"
                >
                  {AGENCY_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
                <a
                  href={AGENCY_CONFIG.phoneHref}
                  className="hover:text-white transition-colors"
                >
                  {AGENCY_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
                <span>{AGENCY_CONFIG.location}</span>
              </li>
            </ul>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 rounded-xl bg-emerald-600/20 border border-emerald-500/30 px-4 py-2.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-600 hover:text-white transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Consultation
            </a>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            © {new Date().getFullYear()} {AGENCY_CONFIG.name} Digital Studio. All rights
            reserved.
          </p>
          <p>
            Crafted for Coaching Centres, Academic Institutions &amp; Real Estate Leaders.
          </p>
        </div>
      </div>
    </footer>
  );
}
