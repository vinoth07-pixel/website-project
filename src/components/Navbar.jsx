import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, MessageCircle } from 'lucide-react';
import { AGENCY_CONFIG } from '../data/agencyData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const NAV_LINKS = [
  { label: 'Industries', href: '#industries' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export function AgencyLogo({ dark = false }) {
  return (
    <a href="#top" className="inline-flex items-center gap-2.5 group focus:outline-none">
      <div
        className={`relative flex h-9 w-9 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
          dark
            ? 'bg-white text-[#0F1115]'
            : 'bg-[#0F1115] text-white shadow-sm shadow-black/15'
        }`}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:rotate-3"
        >
          <path
            d="M4 6.5L10.2 18.5L13.6 11.5L10.8 6.5H4Z"
            fill="currentColor"
          />
          <path
            d="M14.2 6.5L17.4 13L20.5 6.5H14.2Z"
            fill="#6366F1"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-bold tracking-tight ${
            dark ? 'text-white' : 'text-[#0F1115]'
          }`}
        >
          {AGENCY_CONFIG.name}
        </span>
        <span
          className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${
            dark ? 'text-zinc-400' : 'text-zinc-500'
          }`}
        >
          {AGENCY_CONFIG.tagline}
        </span>
      </div>
    </a>
  );
}

export default function Navbar({ onOpenConsultation }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    setMobileOpen(false);
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between rounded-2xl px-4 sm:px-6 py-3 transition-all duration-300 ${
            scrolled
              ? 'bg-white/88 backdrop-blur-xl border border-zinc-200/80 shadow-[0_12px_36px_-12px_rgba(15,17,21,0.12)]'
              : 'bg-white/70 backdrop-blur-md border border-zinc-200/60 shadow-[0_4px_20px_-8px_rgba(15,17,21,0.06)]'
          }`}
        >
          <AgencyLogo />

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="px-3.5 py-2 text-sm font-medium text-zinc-600 hover:text-[#0F1115] rounded-xl hover:bg-zinc-100/80 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50/90 px-3.5 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
              WhatsApp
            </a>
            <button
              type="button"
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F1115] px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-600 transition-colors shadow-sm cursor-pointer"
            >
              Free Consultation
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center rounded-xl border border-zinc-200 bg-white p-2 text-zinc-700 hover:bg-zinc-50 cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {/* Mobile Dropdown Drawer */}
        {mobileOpen && (
          <div className="lg:hidden mt-2 rounded-2xl border border-zinc-200/80 bg-white/95 backdrop-blur-xl p-4 shadow-xl animate-fade-up">
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 hover:text-[#0F1115] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-zinc-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-emerald-600" />
                Chat on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenConsultation();
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F1115] px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-600 transition-colors cursor-pointer"
              >
                Get a Free Consultation
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
