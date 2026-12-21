"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Menu, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";
import { NAV_LINKS } from "@/data/navigation";
import { useActiveHomeSection, useScroll } from "@/hooks/useScroll";
import { cn, formatPhoneHref } from "@/lib/utils";
import { PageContainer } from "@/components/layout/PageContainer";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Button } from "@/components/common/Button";

function isNavItemActive(itemHref, pathname, activeHomeHref) {
  if (pathname === "/") {
    return activeHomeHref === itemHref;
  }
  if (itemHref.includes("#")) {
    return false;
  }
  if (itemHref === "/") {
    return pathname === "/";
  }
  return pathname.startsWith(itemHref);
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = useScroll(36);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const activeHomeHref = useActiveHomeSection(isHome);
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
          scrolled
            ? "bg-navy/95 backdrop-blur-md border-b border-gold/20 shadow-[0_12px_32px_-12px_rgba(11,23,48,0.6)] py-3"
            : "bg-gradient-to-b from-navy/85 via-navy/45 to-transparent py-4 sm:py-5"
        )}
      >
        <PageContainer className="flex items-center justify-between gap-4">
          {/* Left: Original LS Solutions Logo */}
          <Link
            href="/"
            aria-label={`${COMPANY.name} Home`}
            className="inline-flex items-center bg-white/95 rounded-sm px-2.5 py-1 shadow-sm transition-transform duration-300 hover:scale-[1.02] shrink-0"
          >
            <Image
              src={COMPANY.logoPath}
              alt={`${COMPANY.name} — ${COMPANY.positioning}`}
              width={132}
              height={75}
              priority
              className="h-9 sm:h-11 w-auto object-contain"
            />
          </Link>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            {NAV_LINKS.map((item) => {
              const isActive = isNavItemActive(
                item.href,
                pathname,
                activeHomeHref
              );

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative py-1.5 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.15em] transition-colors duration-200",
                    isActive
                      ? "text-champagne"
                      : "text-white/85 hover:text-white"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId={
                        shouldReduceMotion ? undefined : "navbar-active-bar"
                      }
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-gold"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Phone shortcut & Contact CTA */}
          <div className="hidden lg:flex items-center gap-5 shrink-0">
            <a
              href={formatPhoneHref(COMPANY.phoneRaw)}
              className="hidden xl:inline-flex items-center gap-2 text-xs font-medium tracking-wider text-white/80 hover:text-champagne transition-colors"
              aria-label={`Call ${COMPANY.phoneDisplay}`}
            >
              <Phone className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
              <span>{COMPANY.phoneDisplay}</span>
            </a>
            <Button href="/contact" variant="gold" size="sm" showArrow>
              Contact Us
            </Button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-3 lg:hidden">
            <a
              href={formatPhoneHref(COMPANY.phoneRaw)}
              aria-label={`Call ${COMPANY.name}`}
              className="p-2.5 text-champagne border border-white/20 rounded-sm hover:border-gold transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="p-2.5 text-white border border-white/20 rounded-sm hover:border-gold hover:text-champagne transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </PageContainer>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
        activeHomeHref={activeHomeHref}
      />
    </>
  );
}
