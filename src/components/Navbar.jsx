import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Properties', href: '#properties' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Site Visit', href: '#site-visit' },
  { label: 'Contact', href: '#contact' },
];

export function InsyraaWordmark({ light = false }) {
  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span
        className={`flex h-9 w-9 items-center justify-center border transition-colors duration-300 ${
          light
            ? 'border-[#C5A572]/60 bg-[#171717] text-[#C5A572]'
            : 'border-[#171717]/20 bg-[#171717] text-[#C5A572]'
        }`}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 20V4H8.5V20H5Z" fill="currentColor" />
          <path d="M11 20V9L19 4V20H15.5V9.5L11 12.2V20Z" fill="#F8F6F0" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif-display text-xl sm:text-[1.35rem] font-semibold tracking-[0.22em] ${
            light ? 'text-[#F8F6F0]' : 'text-[#171717]'
          }`}
        >
          {SITE_CONFIG.brandName}
        </span>
        <span
          className={`mt-1 text-[9px] font-medium uppercase tracking-[0.24em] ${
            light ? 'text-[#C5A572]' : 'text-[#73706A]'
          }`}
        >
          Property Developers
        </span>
      </span>
    </span>
  );
}

export default function Navbar({ isDetailPage, onNavigateHome, onJumpSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    onJumpSection(href);
  };

  const useLightText = !scrolled && !isDetailPage;

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled || isDetailPage
          ? 'bg-[#F8F6F0]/92 backdrop-blur-xl border-b border-[#171717]/10 py-3.5 shadow-[0_10px_30px_-15px_rgba(23,23,23,0.12)]'
          : 'bg-gradient-to-b from-[#171717]/75 via-[#171717]/35 to-transparent py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <nav className="flex items-center justify-between" aria-label="Primary Navigation">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              onNavigateHome();
            }}
            className="focus:outline-none"
          >
            <InsyraaWordmark light={useLightText} />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`relative text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-300 group ${
                  useLightText
                    ? 'text-[#F8F6F0]/85 hover:text-[#C5A572]'
                    : 'text-[#171717]/75 hover:text-[#171717]'
                }`}
              >
                {item.label}
                <span className="absolute -bottom-1.5 left-0 h-[1px] w-0 bg-[#C5A572] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 border px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${
                useLightText
                  ? 'border-[#F8F6F0]/30 text-[#F8F6F0] hover:border-[#C5A572] hover:text-[#C5A572]'
                  : 'border-[#171717]/20 text-[#171717] hover:border-[#C5A572] hover:bg-[#171717] hover:text-[#F8F6F0]'
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#C5A572]" />
              WhatsApp
            </a>

            <button
              type="button"
              onClick={() => onJumpSection('#site-visit')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 cursor-pointer ${
                useLightText
                  ? 'bg-[#C5A572] text-[#171717] hover:bg-[#F8F6F0]'
                  : 'bg-[#171717] text-[#F8F6F0] hover:bg-[#C5A572] hover:text-[#171717]'
              }`}
            >
              Book Visit
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className={`lg:hidden inline-flex items-center justify-center border p-2 transition-colors cursor-pointer ${
              useLightText
                ? 'border-[#F8F6F0]/30 text-[#F8F6F0] bg-[#171717]/40'
                : 'border-[#171717]/20 text-[#171717] bg-white/70'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden mt-3 bg-[#F8F6F0] border border-[#171717]/15 shadow-2xl"
            >
              <div className="p-5 space-y-1">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="block px-3 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#171717] hover:bg-[#171717]/5 hover:text-[#C5A572] transition-colors border-b border-[#171717]/5 last:border-none"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-[#171717]/20 bg-white px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#171717]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#C5A572]" />
                    WhatsApp Concierge
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onJumpSection('#site-visit');
                    }}
                    className="inline-flex items-center justify-center gap-2 bg-[#171717] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F6F0] cursor-pointer"
                  >
                    Schedule a Site Visit
                    <ArrowUpRight className="h-4 w-4 text-[#C5A572]" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
