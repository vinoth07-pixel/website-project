import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X, Search, Calendar, ArrowUpRight, Scale } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import AnnouncementBar from './AnnouncementBar';

export function InsyraaLogo({ light = false }) {
  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span
        className={`flex h-9 w-9 items-center justify-center border ${
          light
            ? 'border-[#C5A572]/70 bg-[#171717] text-[#C5A572]'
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
          className={`font-serif-display text-lg sm:text-xl font-semibold tracking-[0.22em] ${
            light ? 'text-[#F8F6F0]' : 'text-[#171717]'
          }`}
        >
          INSYRAA
        </span>
        <span
          className={`mt-1 text-[9px] font-medium uppercase tracking-[0.22em] ${
            light ? 'text-[#C5A572]' : 'text-[#73706A]'
          }`}
        >
          Property Developers
        </span>
      </span>
    </span>
  );
}

const DESKTOP_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Properties', to: '/properties' },
  { label: 'Projects', to: '/projects' },
  { label: 'Locations', to: '/locations' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function SiteHeader() {
  const { business, compareIds } = useApp();
  const location = useLocation();
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = location.pathname === '/';

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const useLightText = isHome && !scrolled;

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <AnnouncementBar />
      <div
        className={`transition-all duration-300 ${
          scrolled || !isHome
            ? 'bg-[#F8F6F0]/95 backdrop-blur-md border-b border-[#171717]/12 py-3 shadow-sm'
            : 'bg-gradient-to-b from-[#171717]/80 via-[#171717]/40 to-transparent py-4'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <nav
            className="flex items-center justify-between gap-4"
            aria-label="Primary Navigation"
          >
            <Link to="/" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A572]">
              <InsyraaLogo light={useLightText} />
            </Link>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-7">
              {DESKTOP_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                      useLightText
                        ? isActive
                          ? 'text-[#C5A572]'
                          : 'text-[#F8F6F0]/90 hover:text-[#C5A572]'
                        : isActive
                        ? 'text-[#9E7E4C]'
                        : 'text-[#171717]/80 hover:text-[#171717]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-2.5">
              {business.features?.propertyComparison && compareIds.length > 0 && (
                <Link
                  to="/compare"
                  className={`inline-flex min-h-[44px] items-center gap-1.5 border px-3 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                    useLightText
                      ? 'border-[#C5A572]/50 text-[#C5A572] hover:bg-[#C5A572] hover:text-[#171717]'
                      : 'border-[#171717]/20 text-[#171717] hover:border-[#C5A572]'
                  }`}
                >
                  <Scale className="h-3.5 w-3.5" />
                  Compare ({compareIds.length})
                </Link>
              )}

              <Link
                to="/properties"
                aria-label="Search properties"
                className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center border transition-colors ${
                  useLightText
                    ? 'border-[#F8F6F0]/25 text-[#F8F6F0] hover:border-[#C5A572] hover:text-[#C5A572]'
                    : 'border-[#171717]/20 text-[#171717] hover:border-[#C5A572]'
                }`}
              >
                <Search className="h-4 w-4" />
              </Link>

              {business.features?.siteVisitBooking && (
                <Link
                  to="/book-site-visit"
                  className={`inline-flex min-h-[44px] items-center gap-2 border px-4 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                    useLightText
                      ? 'border-[#F8F6F0]/30 text-[#F8F6F0] hover:border-[#C5A572] hover:text-[#C5A572]'
                      : 'border-[#171717]/20 text-[#171717] hover:border-[#C5A572]'
                  }`}
                >
                  <Calendar className="h-3.5 w-3.5 text-[#C5A572]" />
                  Book Site Visit
                </Link>
              )}

              <Link
                to="/contact"
                className={`inline-flex min-h-[44px] items-center gap-1.5 px-4 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  useLightText
                    ? 'bg-[#C5A572] text-[#171717] hover:bg-[#F8F6F0]'
                    : 'bg-[#171717] text-[#F8F6F0] hover:bg-[#C5A572] hover:text-[#171717]'
                }`}
              >
                Enquire Now
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Mobile Header Controls: Search + Menu (>= 44px touch targets) */}
            <div className="flex lg:hidden items-center gap-2">
              <Link
                to="/properties"
                aria-label="Search properties"
                className={`inline-flex h-11 w-11 items-center justify-center border transition-colors ${
                  useLightText
                    ? 'border-[#F8F6F0]/30 text-[#F8F6F0] bg-[#171717]/40'
                    : 'border-[#171717]/20 text-[#171717] bg-white/80'
                }`}
              >
                <Search className="h-4 w-4" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                className={`inline-flex h-11 w-11 items-center justify-center border transition-colors cursor-pointer ${
                  useLightText
                    ? 'border-[#F8F6F0]/30 text-[#F8F6F0] bg-[#171717]/40'
                    : 'border-[#171717]/20 text-[#171717] bg-white/80'
                }`}
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </nav>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                transition={{ duration: 0.22 }}
                className="lg:hidden overflow-hidden mt-3 bg-[#F8F6F0] border border-[#171717]/15 shadow-xl"
              >
                <div className="p-4 space-y-1 max-h-[75vh] overflow-y-auto">
                  {[
                    ...DESKTOP_LINKS,
                    { label: 'Upcoming Projects', to: '/upcoming-projects' },
                    { label: 'Process', to: '/process' },
                    { label: 'Gallery', to: '/gallery' },
                    ...(business.features?.propertyComparison
                      ? [{ label: `Compare (${compareIds.length})`, to: '/compare' }]
                      : []),
                    ...(business.features?.emiCalculator
                      ? [{ label: 'EMI Calculator', to: '/emi-calculator' }]
                      : []),
                  ].map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `flex min-h-[44px] items-center px-3 text-xs font-semibold uppercase tracking-[0.16em] border-b border-[#171717]/5 ${
                          isActive ? 'text-[#9E7E4C]' : 'text-[#171717]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}

                  <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <Link
                      to="/properties"
                      className="inline-flex min-h-[44px] items-center justify-center border border-[#171717]/20 bg-white px-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#171717]"
                    >
                      Explore Properties
                    </Link>
                    <Link
                      to="/book-site-visit"
                      className="inline-flex min-h-[44px] items-center justify-center bg-[#171717] px-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F6F0]"
                    >
                      Book a Site Visit
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
