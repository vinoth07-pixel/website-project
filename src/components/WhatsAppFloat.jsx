import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl(
        'Hello INSYRAA Concierge, I would like to enquire about your developments.'
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with INSYRAA on WhatsApp"
      title="Chat with INSYRAA on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex h-12 items-center gap-0 hover:gap-2.5 border border-[#C5A572]/70 bg-[#171717] px-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F6F0] shadow-[0_14px_34px_-10px_rgba(0,0,0,0.65)] hover:bg-[#C5A572] hover:text-[#171717] transition-all duration-300"
    >
      <MessageCircle className="h-5 w-5 text-[#C5A572] group-hover:text-[#171717] shrink-0" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 group-hover:max-w-[180px] group-hover:opacity-100 transition-all duration-300">
        WhatsApp Concierge
      </span>
    </a>
  );
}
