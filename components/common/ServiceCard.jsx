import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServiceIcon } from "@/components/common/IconMap";

export function ServiceCard({ service }) {
  return (
    <article className="group relative flex flex-col justify-between bg-white border border-navy/10 rounded-sm p-7 sm:p-8 transition-all duration-300 hover:border-gold/70 hover:shadow-[0_24px_48px_-24px_rgba(11,23,48,0.18)]">
      {/* Top accent line on hover */}
      <span
        className="absolute top-0 left-0 right-0 h-[2px] bg-gold scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div>
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <span className="font-display text-2xl font-semibold text-gold tracking-tight">
              {service.number}
            </span>
            <span className="h-4 w-px bg-navy/15" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
              {service.category}
            </span>
          </div>
          <div className="w-10 h-10 rounded-sm bg-offwhite border border-navy/10 flex items-center justify-center text-navy group-hover:bg-navy group-hover:text-champagne group-hover:border-navy transition-colors duration-300">
            <ServiceIcon name={service.iconName} className="w-5 h-5" />
          </div>
        </div>

        <h3 className="text-xl sm:text-2xl font-semibold text-navy tracking-tight group-hover:text-navy-light transition-colors">
          <Link href={`/services/${service.slug}`} className="focus:outline-none">
            <span className="absolute inset-0" aria-hidden="true" />
            {service.title}
          </Link>
        </h3>

        <p className="mt-3 text-sm text-muted leading-relaxed">
          {service.shortDescription}
        </p>

        <ul className="mt-6 pt-5 border-t border-navy/10 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
          {service.items.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 text-xs sm:text-[13px] text-ink/85 font-medium"
            >
              <span
                className="w-1.5 h-1.5 rounded-full bg-gold shrink-0"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-7 pt-4 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-navy group-hover:text-gold transition-colors">
        <span>Explore Service</span>
        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </article>
  );
}
