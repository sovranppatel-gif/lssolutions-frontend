"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { PageContainer } from "@/components/layout/PageContainer";
import { LUXURY_EASE } from "@/components/common/MotionPrimitives";

export function BrandPromise() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative bg-navy text-white py-24 sm:py-36 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/brand-promise.jpg"
          alt="Illuminated metropolitan outdoor visibility and media reach"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-40"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,23,48,0.88) 0%, rgba(11,23,48,0.72) 50%, rgba(11,23,48,0.92) 100%)",
          }}
          aria-hidden="true"
        />
      </div>

      <PageContainer className="relative z-10 text-center">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: LUXURY_EASE }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-gold inline-block" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-champagne">
              Our Brand Promise
            </span>
            <span className="h-px w-8 bg-gold inline-block" aria-hidden="true" />
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight leading-[1.12] text-white">
            We Don&apos;t Just Run Campaigns.{" "}
            <span className="gold-gradient-text">
              We Build Visibility That Creates Value.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl mx-auto text-base sm:text-xl text-white/80 leading-relaxed font-light">
            Combining creativity, technology, media and strategy to help brands
            communicate with confidence.
          </p>
        </motion.div>
      </PageContainer>
    </section>
  );
}
