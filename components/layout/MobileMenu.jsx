"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, Phone, Mail, ArrowUpRight, MapPin } from "lucide-react";
import { COMPANY } from "@/data/company";
import { NAV_LINKS } from "@/data/navigation";
import { cn, formatPhoneHref } from "@/lib/utils";

export function MobileMenu({ isOpen, onClose, pathname, activeHomeHref = "/" }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-navy/80 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-navy border-l border-white/10 text-white flex flex-col justify-between p-6 overflow-y-auto shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <Link
                  href="/"
                  onClick={onClose}
                  className="bg-white/95 rounded-sm px-2.5 py-1 inline-flex items-center"
                >
                  <Image
                    src={COMPANY.logoPath}
                    alt={`${COMPANY.name} Logo`}
                    width={120}
                    height={68}
                    className="h-9 w-auto object-contain"
                  />
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="p-2 text-white/80 hover:text-gold border border-white/15 rounded-sm transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav aria-label="Mobile Primary" className="mt-8">
                <ul className="space-y-1">
                  {NAV_LINKS.map((item) => {
                    const isActive =
                      pathname === "/"
                        ? activeHomeHref === item.href
                        : item.href.includes("#")
                        ? false
                        : item.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(item.href);

                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className={cn(
                            "flex items-center justify-between py-3.5 px-3 rounded-sm text-base font-medium tracking-wide transition-colors border-b border-white/5",
                            isActive
                              ? "text-champagne bg-navy-light/70 border-l-2 border-l-gold"
                              : "text-white/85 hover:text-white hover:bg-white/5"
                          )}
                        >
                          <span>{item.label}</span>
                          <ArrowUpRight className="w-4 h-4 text-gold/75" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-8">
                <Link
                  href="/contact"
                  onClick={onClose}
                  className="w-full inline-flex items-center justify-center gap-2 bg-gold text-navy font-semibold uppercase tracking-[0.12em] text-xs py-3.5 px-5 rounded-sm hover:bg-champagne transition-colors"
                >
                  <span>Contact Us</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-white/10 space-y-3 text-xs text-white/70">
              <a
                href={formatPhoneHref(COMPANY.phoneRaw)}
                className="flex items-center gap-2.5 hover:text-champagne transition-colors"
              >
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <span>{COMPANY.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                className="flex items-center gap-2.5 hover:text-champagne transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <span>{COMPANY.email}</span>
              </a>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0" />
                <span>{COMPANY.location}</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
