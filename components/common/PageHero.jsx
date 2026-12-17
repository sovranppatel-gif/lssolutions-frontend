import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs = [],
  backgroundImage = "/images/hero-agency.jpg",
  children,
}) {
  return (
    <section className="relative bg-navy text-white pt-32 pb-16 sm:pt-40 sm:pb-24 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={backgroundImage}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-25"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(11,23,48,0.97) 0%, rgba(11,23,48,0.88) 55%, rgba(20,35,66,0.78) 100%)",
          }}
        />
      </div>

      {/* Subtle architectural gold rule */}
      <div
        className="absolute top-0 left-0 right-0 h-px hairline-gold opacity-60"
        aria-hidden="true"
      />

      <PageContainer className="relative z-10">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-white/60">
              {breadcrumbs.map((crumb, idx) => (
                <li key={crumb.label} className="inline-flex items-center gap-1.5">
                  {idx > 0 && (
                    <ChevronRight className="w-3.5 h-3.5 text-gold/70" aria-hidden="true" />
                  )}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="hover:text-champagne transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-champagne font-medium">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {eyebrow && (
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-gold inline-block" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-champagne">
              {eyebrow}
            </span>
          </div>
        )}

        <h1 className="max-w-4xl text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight leading-[1.08] text-white">
          {title}
        </h1>

        {description && (
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-white/75 leading-relaxed">
            {description}
          </p>
        )}

        {children && <div className="mt-8">{children}</div>}
      </PageContainer>

      <div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}
