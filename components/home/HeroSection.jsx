"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { COMPANY } from "@/data/company";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/common/Button";
import { LUXURY_EASE } from "@/components/common/MotionPrimitives";

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.75, delay, ease: LUXURY_EASE },
        };

  return (
    <section
      id="home"
      className="relative min-h-[94vh] sm:min-h-screen flex items-center bg-navy text-white overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* Background Agency Photography */}
      <div className="absolute inset-0">
        <motion.div
          className="relative w-full h-full"
          initial={shouldReduceMotion ? false : { scale: 1.05 }}
          animate={shouldReduceMotion ? false : { scale: 1 }}
          transition={{ duration: 1.6, ease: LUXURY_EASE }}
        >
          <Image
            src="/images/hero-agency.jpg"
            alt="LS Solutions creative media and campaign studio"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-55 sm:opacity-65"
          />
        </motion.div>

        {/* Directional dark navy scrim preserving right-side studio visual */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(11,23,48,0.97) 0%, rgba(11,23,48,0.88) 48%, rgba(11,23,48,0.45) 100%)",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/50"
          aria-hidden="true"
        />
      </div>

      {/* Subtle gold architectural framing */}
      <div
        className="absolute top-28 right-8 hidden xl:block w-32 h-32 border-t border-r border-gold/25 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-14 left-8 hidden xl:block w-20 h-20 border-b border-l border-gold/20 pointer-events-none"
        aria-hidden="true"
      />

      <PageContainer className="relative z-10">
        <div className="max-w-3xl">
          <motion.div {...fadeUp(0.05)} className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-10 bg-gold inline-block" aria-hidden="true" />
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-champagne">
              {COMPANY.location} • 360° Agency
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.15)}
            className="text-[2.65rem] sm:text-6xl lg:text-[4.75rem] font-bold tracking-tight leading-[1.02] uppercase text-white"
          >
            <span className="block">We Plan.</span>
            <span className="block">We Brand.</span>
            <span className="block gold-gradient-text">We Deliver.</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.25)}
            className="mt-6 text-lg sm:text-2xl font-display italic text-champagne tracking-wide"
          >
            Complete 360° Media, Branding &amp; Political Solutions Under One Roof.
          </motion.p>

          <motion.p
            {...fadeUp(0.35)}
            className="mt-5 max-w-2xl text-sm sm:text-base lg:text-lg text-white/75 leading-relaxed"
          >
            From strategic digital marketing and powerful brand communication to outdoor
            advertising and campaign execution, we help businesses and organizations reach
            the right audience and create meaningful impact.
          </motion.p>

          <motion.div
            {...fadeUp(0.45)}
            className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <Button href="/contact" variant="gold" size="lg" showArrow>
              Let&apos;s Discuss Your Project
            </Button>
            <Button href="/services" variant="outlineLight" size="lg">
              Explore Our Services
            </Button>
          </motion.div>

          {/* Architectural sub-bar */}
          <motion.div
            {...fadeUp(0.55)}
            className="mt-14 pt-6 border-t border-white/12 grid grid-cols-2 sm:grid-cols-4 gap-5 text-xs"
          >
            {[
              "Digital Marketing",
              "Political Campaigns",
              "Outdoor & Print Media",
              "Research & War Room",
            ].map((discipline) => (
              <div key={discipline} className="flex items-center gap-2.5 text-white/75">
                <span className="w-1.5 h-1.5 bg-gold rotate-45 shrink-0" aria-hidden="true" />
                <span className="uppercase tracking-[0.14em] font-medium">{discipline}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </PageContainer>

      {/* Scroll Indicator */}
      <a
        href="#company-intro"
        aria-label="Scroll to company introduction"
        className="hidden md:inline-flex items-center gap-2 absolute bottom-8 right-10 text-[11px] uppercase tracking-[0.22em] text-white/60 hover:text-champagne transition-colors"
      >
        <span>Scroll</span>
        <ArrowDown className="w-3.5 h-3.5 text-gold animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
