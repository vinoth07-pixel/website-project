import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function AnnouncementBar() {
  const { business } = useApp();
  const ann = business?.announcement;

  if (!ann?.enabled || !ann?.text?.trim()) return null;
  if (ann.expiresAt) {
    const exp = Date.parse(ann.expiresAt);
    if (!Number.isNaN(exp) && Date.now() > exp) return null;
  }

  return (
    <div className="bg-[#171717] text-[#F8F6F0] border-b border-[#C5A572]/30 text-xs">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-2 flex items-center justify-center gap-3 text-center">
        <span className="h-1.5 w-1.5 bg-[#C5A572] shrink-0" aria-hidden="true" />
        <p className="font-medium tracking-wide">{ann.text}</p>
        {ann.link && (
          <Link
            to={ann.link}
            className="inline-flex items-center gap-1 text-[#C5A572] font-semibold uppercase tracking-[0.14em] text-[10px] hover:underline shrink-0"
          >
            Details
            <ArrowRight className="h-3 w-3" />
          </Link>
        )}
      </div>
    </div>
  );
}
