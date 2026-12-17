import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, ShieldCheck, ArrowUpRight } from "lucide-react";
import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";
import { FOOTER_QUICK_LINKS, FOOTER_LEGAL_LINKS } from "@/data/navigation";
import { formatPhoneHref } from "@/lib/utils";
import { PageContainer } from "@/components/layout/PageContainer";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-navy text-white border-t border-gold/25">
      <PageContainer className="py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand & Intro */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-flex items-center bg-white/95 rounded-sm px-3 py-1.5 shadow-sm"
            >
              <Image
                src={COMPANY.logoPath}
                alt={`${COMPANY.name} Logo`}
                width={150}
                height={85}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              {COMPANY.description}
            </p>
            <div className="pt-1">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-champagne">
                {COMPANY.primaryTagline}
              </p>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/75 hover:text-champagne transition-colors inline-flex items-center gap-1 group"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold mb-5">
              Our Services
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm text-white/75 hover:text-champagne transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <span>{service.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-gold" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Social */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Contact Details
            </h3>
            <ul className="space-y-3.5 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>{COMPANY.location}</span>
              </li>
              <li>
                <a
                  href={formatPhoneHref(COMPANY.phoneRaw)}
                  className="flex items-center gap-3 hover:text-champagne transition-colors"
                >
                  <Phone className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                  <span>{COMPANY.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-3 hover:text-champagne transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                  <span>{COMPANY.email}</span>
                </a>
              </li>
              <li className="flex items-center gap-3 text-white/70">
                <ShieldCheck className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <span className="text-xs tracking-wider uppercase">
                  GST: {COMPANY.gst}
                </span>
              </li>
            </ul>

            <div className="pt-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50 mb-3">
                Social Channels
              </p>
              <div className="flex flex-wrap gap-2">
                {COMPANY.socialLinks.map((social) =>
                  social.url ? (
                    <a
                      key={social.key}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 text-xs border border-white/15 rounded-sm text-white/80 hover:border-gold hover:text-champagne transition-colors"
                    >
                      {social.name}
                    </a>
                  ) : (
                    <span
                      key={social.key}
                      title={`${social.name} profile URL configurable via environment settings`}
                      className="px-3 py-1.5 text-xs border border-white/10 rounded-sm text-white/45 cursor-default"
                    >
                      {social.name}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </PageContainer>

      <div className="border-t border-white/10 bg-navy-light/40">
        <PageContainer className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {currentYear} {COMPANY.name}. All rights reserved. {COMPANY.location}.
          </p>
          <div className="flex items-center gap-6">
            {FOOTER_LEGAL_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-champagne transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </PageContainer>
      </div>
    </footer>
  );
}
