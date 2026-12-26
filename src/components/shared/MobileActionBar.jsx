import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, MessageCircle, Calendar, Send } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { hasConfiguredValue, buildConfiguredWhatsAppUrl } from '../../config/business';
import { trackEvent } from '../../lib/analytics';

export default function MobileActionBar() {
  const { business } = useApp();
  const location = useLocation();

  // Hide on forms and calculators to prevent overlapping inputs
  const hiddenPrefixes = ['/contact', '/book-site-visit', '/compare'];
  if (hiddenPrefixes.some((p) => location.pathname.startsWith(p))) {
    return null;
  }

  const isDetailPage =
    location.pathname.startsWith('/properties/') ||
    location.pathname.startsWith('/projects/');

  const hasPhone = hasConfiguredValue(business.phone);
  const whatsappUrl = buildConfiguredWhatsAppUrl(business.whatsapp);

  return (
    <div
      aria-label="Mobile quick actions"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[#171717]/15 bg-[#F8F6F0]/95 backdrop-blur-md px-3 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(23,23,23,0.1)]"
    >
      <div className="grid grid-flow-col auto-cols-fr gap-2">
        {hasPhone && (
          <a
            href={`tel:${business.phone}`}
            onClick={() => trackEvent('phone_click', { source: location.pathname })}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 border border-[#171717]/20 bg-white text-[11px] font-semibold uppercase tracking-[0.12em] text-[#171717]"
          >
            <Phone className="h-3.5 w-3.5 text-[#C5A572]" />
            Call
          </a>
        )}

        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { source: location.pathname })}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 border border-[#171717]/20 bg-white text-[11px] font-semibold uppercase tracking-[0.12em] text-[#171717]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#C5A572]" />
            WhatsApp
          </a>
        )}

        <Link
          to={isDetailPage ? '/book-site-visit' : '/contact'}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 bg-[#171717] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F8F6F0]"
        >
          {isDetailPage ? (
            <>
              <Calendar className="h-3.5 w-3.5 text-[#C5A572]" />
              Book Visit
            </>
          ) : (
            <>
              <Send className="h-3.5 w-3.5 text-[#C5A572]" />
              Enquire
            </>
          )}
        </Link>
      </div>
    </div>
  );
}
