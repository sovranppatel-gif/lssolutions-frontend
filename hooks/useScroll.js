"use client";

import { useEffect, useState } from "react";

export function useScroll(threshold = 40) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > threshold);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  return scrolled;
}

const HOME_SECTION_MAP = [
  { id: "home", href: "/" },
  { id: "company-intro", href: "/about" },
  { id: "expertise", href: "/services" },
  { id: "services", href: "/services" },
  { id: "our-work", href: "/portfolio" },
  { id: "clients", href: "/clients" },
  { id: "our-team", href: "/#our-team" },
  { id: "contact-cta", href: "/contact" },
];

export function useActiveHomeSection(enabled) {
  const [activeHref, setActiveHref] = useState("/");

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;

      if (window.scrollY < 80) {
        setActiveHref("/");
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48;

      if (nearBottom) {
        setActiveHref("/contact");
        return;
      }

      const triggerY = Math.min(220, window.innerHeight * 0.35);
      let current = "/";

      for (const entry of HOME_SECTION_MAP) {
        const el = document.getElementById(entry.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = entry.href;
        }
      }

      setActiveHref(current);
    };

    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [enabled]);

  return enabled ? activeHref : "/";
}
