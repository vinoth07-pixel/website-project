import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Home, Building2, CalendarDays, MessageCircle, Phone } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { hasConfiguredValue, buildConfiguredWhatsAppUrl } from '../../config/business';
import { trackEvent } from '../../lib/analytics';

const PROPERTY_PREFIXES = [
  '/properties',
  '/projects',
  '/locations',
  '/residential',
  '/apartments',
  '/villas',
  '/commercial',
  '/plots',
  '/upcoming-projects',
  '/gallery',
  '/compare',
];

const GRID_COLUMNS = {
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  5: 'grid-cols-5',
};

export default function MobileBottomNav() {
  const { business } = useApp();
  const location = useLocation();
  const prefersReduced = useReducedMotion();
  const pathname = location.pathname;

  const isHome = pathname === '/';
  const isProperties = PROPERTY_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
  const isBookVisit = pathname === '/book-site-visit';

  const hasPhone = hasConfiguredValue(business.phone);
  const whatsappUrl =
    business.features?.whatsappEnquiries === false
      ? null
      : buildConfiguredWhatsAppUrl(business.whatsapp);

  const items = [
    {
      id: 'home',
      label: 'Home',
      to: '/',
      icon: Home,
      active: isHome,
      type: 'link',
    },
    {
      id: 'properties',
      label: 'Properties',
      to: '/properties',
      icon: Building2,
      active: isProperties,
      type: 'link',
    },
    {
      id: 'site-visit',
      label: 'Book Site Visit',
      to: '/book-site-visit',
      icon: CalendarDays,
      active: isBookVisit,
      type: 'link',
      onClick: () => trackEvent('site_visit_start', { source: pathname }),
      emphasize: true,
    },
  ];

  // Verified contact channels only: never render placeholder or unconfigured numbers.
  if (whatsappUrl) {
    items.push({
      id: 'whatsapp',
      label: 'WhatsApp',
      href: whatsappUrl,
      icon: MessageCircle,
      type: 'external',
      onClick: () => trackEvent('whatsapp_click', { source: pathname }),
    });
  }
  if (hasPhone) {
    items.push({
      id: 'call',
      label: 'Call',
      href: `tel:${business.phone.trim()}`,
      icon: Phone,
      type: 'external',
      onClick: () => trackEvent('phone_click', { source: pathname }),
    });
  }

  return (
    <motion.nav
      aria-label="Mobile bottom navigation"
      initial={prefersReduced ? false : { y: '100%', opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[#C5A572]/40 bg-[#171717]/97 backdrop-blur-md shadow-[0_-10px_30px_rgba(23,23,23,0.22)] pt-1.5 px-2 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))]"
    >
      <div className={`grid ${GRID_COLUMNS[items.length] || 'grid-cols-5'} gap-0.5`}>
        {items.map((item) => {
          const Icon = item.icon;
          const content = (
            <>
              {item.active && (
                <motion.span
                  layoutId={prefersReduced ? undefined : 'mobile-bottom-nav-active'}
                  className="absolute inset-x-3 top-0 h-[2px] bg-[#C5A572]"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              <Icon
                aria-hidden="true"
                strokeWidth={1.75}
                className={`h-5 w-5 shrink-0 transition-colors duration-200 ${
                  item.active
                    ? 'text-[#C5A572]'
                    : item.emphasize
                    ? 'text-[#C5A572]'
                    : 'text-[#C5A572]/75'
                }`}
              />
              <span
                className={`text-center text-[8px] leading-[1.15] font-semibold uppercase tracking-[0.04em] min-[360px]:text-[9px] min-[360px]:tracking-[0.09em] transition-colors duration-200 ${
                  item.active ? 'text-[#C5A572]' : 'text-[#F8F6F0]/80'
                }`}
              >
                {item.label}
              </span>
            </>
          );

          const classes = `relative flex min-h-[58px] min-w-0 flex-col items-center justify-center gap-1.5 rounded-sm px-0.5 py-1.5 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A572] ${
            item.active ? 'bg-[#F8F6F0]/[0.07]' : 'hover:bg-[#F8F6F0]/[0.05]'
          }`;

          const tap = prefersReduced ? undefined : { scale: 0.96 };

          if (item.type === 'link') {
            return (
              <motion.div key={item.id} whileTap={tap}>
                <Link
                  to={item.to}
                  aria-current={item.active ? 'page' : undefined}
                  onClick={item.onClick}
                  className={classes}
                >
                  {content}
                </Link>
              </motion.div>
            );
          }

          return (
            <motion.a
              key={item.id}
              href={item.href}
              target={item.id === 'whatsapp' ? '_blank' : undefined}
              rel={item.id === 'whatsapp' ? 'noopener noreferrer' : undefined}
              onClick={item.onClick}
              whileTap={tap}
              className={classes}
            >
              {content}
            </motion.a>
          );
        })}
      </div>
    </motion.nav>
  );
}
