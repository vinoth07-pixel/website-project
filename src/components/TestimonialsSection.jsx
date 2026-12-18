import React from 'react';
import { Star, Quote, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS } from '../data/agencyData';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-[#F8F7F4]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-600">
              Client Testimonials
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[#0F1115] leading-[1.12]">
              Trusted by{' '}
              <span className="font-editorial italic font-normal text-indigo-600">
                Founders, Principals
              </span>{' '}
              &amp; Academic Directors
            </h2>
          </div>

          <div className="inline-flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-2.5 shadow-sm self-start md:self-auto">
            <div className="flex items-center gap-0.5 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-xs font-bold text-[#0F1115]">
              4.9 / 5 Client Satisfaction
            </span>
          </div>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {TESTIMONIALS.map((item, idx) => (
            <article
              key={item.id}
              style={{ transitionDelay: `${idx * 90}ms` }}
              className="reveal flex flex-col justify-between rounded-[26px] border border-zinc-200/80 bg-white p-7 shadow-[0_10px_30px_-16px_rgba(15,17,21,0.08)] hover:-translate-y-1 hover:border-indigo-200 hover:shadow-[0_24px_48px_-18px_rgba(15,17,21,0.12)] transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-[11px] font-bold text-emerald-800">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    {item.resultBadge}
                  </span>
                  <Quote className="h-6 w-6 text-indigo-200" />
                </div>

                {/* Rating Stars */}
                <div className="mt-5 flex items-center gap-1">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>

                <blockquote className="mt-4 text-sm sm:text-[15px] text-zinc-700 leading-relaxed">
                  “{item.quote}”
                </blockquote>
              </div>

              {/* Author Block */}
              <div className="mt-7 pt-5 border-t border-zinc-100 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${item.avatarBg} font-display text-sm font-bold text-white shadow-sm`}
                  >
                    {item.initials}
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-[#0F1115]">
                      {item.name}
                    </p>
                    <p className="text-xs text-zinc-500">
                      {item.role}, {item.business}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-lg bg-[#F8F7F4] border border-zinc-200 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-600">
                  {item.businessType}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
