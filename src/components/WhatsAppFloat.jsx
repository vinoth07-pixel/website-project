import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl(
        'Hi VerveCraft Studio! I would like to enquire about a website for my business.'
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 group inline-flex items-center gap-2.5 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_32px_-8px_rgba(5,150,105,0.65)] hover:bg-emerald-700 hover:scale-105 transition-all duration-300"
    >
      <MessageCircle className="h-5 w-5 fill-white/15" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
