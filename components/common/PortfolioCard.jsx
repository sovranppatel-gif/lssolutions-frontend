"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export function PortfolioCard({ item, onSelect }) {
  return (
    <article className="group bg-white border border-navy/10 rounded-sm overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-gold/75 hover:shadow-[0_24px_48px_-24px_rgba(11,23,48,0.22)]">
      <div>
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy">
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent opacity-80 group-hover:opacity-65 transition-opacity duration-300"
            aria-hidden="true"
          />

          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
            <span className="inline-block bg-navy/90 backdrop-blur-sm border border-gold/40 text-champagne text-[10px] font-semibold uppercase tracking-[0.18em] px-2.5 py-1 rounded-sm">
              {item.category}
            </span>
            <span className="inline-block bg-white/90 text-navy text-[10px] font-semibold uppercase tracking-[0.14em] px-2.5 py-1 rounded-sm">
              {item.year}
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
            {item.itemType}
          </p>
          <h3 className="mt-1.5 text-xl font-semibold text-navy tracking-tight group-hover:text-navy-light transition-colors">
            {item.title}
          </h3>
          <p className="mt-2.5 text-sm text-muted leading-relaxed line-clamp-3">
            {item.summary}
          </p>
        </div>
      </div>

      <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-navy/10 flex items-center justify-between">
        <span className="text-xs text-muted truncate max-w-[65%]">
          {item.scope[0]}
        </span>
        <button
          type="button"
          onClick={() => onSelect(item)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy hover:text-gold transition-colors cursor-pointer"
        >
          <span>View Details</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </article>
  );
}
