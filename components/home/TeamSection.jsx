"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Linkedin } from "lucide-react";
import { TEAM_MEMBERS, TEAM_PLACEHOLDER_IMAGE } from "@/data/team";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import {
  LUXURY_EASE,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/common/MotionPrimitives";

function getInitialBadge(designation) {
  const words = designation
    .replace(/[()]/g, "")
    .split(/\s+/)
    .filter((w) => w.length > 0 && w !== "&");
  return words
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

function ProfilePortrait({ member, priority = false, sizes }) {
  const shouldReduceMotion = useReducedMotion();
  const hasRealPhoto = Boolean(member.image);
  const src = member.image || TEAM_PLACEHOLDER_IMAGE;

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden bg-navy rounded-sm">
      <motion.div
        className="relative w-full h-full"
        initial={shouldReduceMotion ? false : { opacity: 0.7, scale: 1.03 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: LUXURY_EASE }}
      >
        <Image
          src={src}
          alt={`${member.designation} — ${member.name}`}
          fill
          priority={priority}
          sizes={sizes}
          unoptimized={src.endsWith(".svg")}
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </motion.div>

      {!hasRealPhoto && (
        <div className="absolute inset-x-0 bottom-5 flex flex-col items-center justify-center pointer-events-none px-4 text-center">
          <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-champagne/80">
            {getInitialBadge(member.designation)} • Role Slot
          </span>
        </div>
      )}
    </div>
  );
}

function LinkedInLink({ url, label, dark = false }) {
  if (!url) return null;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`LinkedIn profile for ${label}`}
      className={
        dark
          ? "inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] rounded-sm border border-gold/40 text-champagne hover:bg-gold hover:text-navy transition-colors"
          : "inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy hover:text-gold transition-colors"
      }
    >
      <Linkedin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>LinkedIn</span>
    </a>
  );
}

export function TeamSection() {
  const activeMembers = [...TEAM_MEMBERS]
    .filter((member) => member.active)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const founder = activeMembers.find((m) => m.id === "director-founder");
  const coFounder = activeMembers.find((m) => m.id === "co-founder");
  const management = activeMembers.filter(
    (m) => m.department === "Management"
  );
  const coreTeam = activeMembers.filter((m) => m.department === "Core Team");

  return (
    <section
      id="our-team"
      className="scroll-mt-24 bg-white py-20 sm:py-28 border-t border-navy/10"
    >
      <PageContainer>
        <Reveal>
          <SectionHeading
            eyebrow="THE PEOPLE BEHIND LS SOLUTIONS"
            title="Meet Our Team"
            description="Behind every successful strategy and impactful campaign is a team of passionate professionals. Meet the people who bring ideas to life through leadership, creativity, technology and execution."
            className="mb-14 sm:mb-16"
          />
        </Reveal>

        {/* 1. Director & Founder — Featured Profile */}
        {founder && (
          <Reveal className="mb-8 sm:mb-10">
            <article className="group relative bg-navy text-white border border-gold/35 rounded-sm overflow-hidden shadow-[0_28px_64px_-28px_rgba(11,23,48,0.45)]">
              <div
                className="h-[2px] w-full hairline-gold"
                aria-hidden="true"
              />
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 bg-navy-light/50 flex items-center">
                  <div className="w-full max-w-sm mx-auto lg:max-w-none relative">
                    <div
                      className="hidden sm:block absolute -top-3 -left-3 w-16 h-16 border-t border-l border-gold/50 pointer-events-none z-10"
                      aria-hidden="true"
                    />
                    <ProfilePortrait
                      member={founder}
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7 p-7 sm:p-10 lg:p-14 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-3 mb-4">
                    <span
                      className="h-px w-8 bg-gold inline-block"
                      aria-hidden="true"
                    />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-champagne">
                      {founder.department} • Featured Profile
                    </span>
                  </div>

                  <p className="text-sm sm:text-base font-semibold uppercase tracking-[0.18em] text-gold">
                    {founder.designation}
                  </p>

                  <h3 className="mt-2 text-2xl sm:text-4xl font-semibold tracking-tight text-white">
                    {founder.name}
                  </h3>

                  {founder.leadershipIntro && (
                    <p className="mt-5 text-lg sm:text-xl font-display italic text-champagne/95 leading-relaxed">
                      &ldquo;{founder.leadershipIntro}&rdquo;
                    </p>
                  )}

                  <p className="mt-4 text-sm sm:text-base text-white/75 leading-relaxed max-w-2xl">
                    {founder.shortBio}
                  </p>

                  <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-white/55">
                      LS Solutions • Raipur, Chhattisgarh
                    </span>
                    <LinkedInLink
                      url={founder.linkedIn}
                      label={founder.designation}
                      dark
                    />
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* 2. Co-Founder — Second Prominent Leadership Profile */}
        {coFounder && (
          <Reveal delay={0.08} className="mb-14 sm:mb-16">
            <article className="group bg-offwhite border border-navy/15 rounded-sm overflow-hidden transition-all duration-300 hover:border-gold/75 hover:shadow-[0_24px_48px_-26px_rgba(11,23,48,0.2)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-start">
                <div className="lg:col-span-4 p-6 sm:p-8">
                  <div className="max-w-xs mx-auto lg:max-w-none">
                    <ProfilePortrait
                      member={coFounder}
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                  </div>
                </div>

                <div className="lg:col-span-8 p-6 sm:p-8 lg:p-10">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
                      {coFounder.department}
                    </span>
                    <LinkedInLink
                      url={coFounder.linkedIn}
                      label={coFounder.name}
                    />
                  </div>

                  <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-navy/70">
                    {coFounder.designation}
                  </p>
                  <h3 className="mt-1.5 text-2xl sm:text-3xl font-semibold text-navy tracking-tight">
                    {coFounder.name}
                  </h3>
                  {coFounder.roleTitle && (
                    <p className="mt-2 text-xs sm:text-sm font-semibold text-gold tracking-wide">
                      {coFounder.roleTitle}
                    </p>
                  )}

                  <div className="mt-4 space-y-3 text-sm text-ink/85 leading-relaxed max-w-3xl">
                    <p className="font-medium text-navy">{coFounder.shortBio}</p>
                    {coFounder.bioDetails?.map((paragraph, index) => (
                      <p key={index} className="text-muted">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* 3. Management — COO & CTO */}
        {management.length > 0 && (
          <div className="mb-14 sm:mb-16">
            <Reveal>
              <div className="flex items-center gap-3 mb-6">
                <span className="h-px w-6 bg-gold" aria-hidden="true" />
                <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-navy">
                  Executive Management
                </h3>
              </div>
            </Reveal>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
              {management.map((member) => (
                <StaggerItem key={member.id} className="h-full">
                  <article className="group h-full bg-offwhite/60 border border-navy/10 rounded-sm p-6 sm:p-7 flex flex-col sm:flex-row gap-6 items-start transition-all duration-300 hover:bg-white hover:border-gold/75 hover:shadow-[0_20px_42px_-24px_rgba(11,23,48,0.18)]">
                    <div className="w-full sm:w-40 shrink-0">
                      <ProfilePortrait
                        member={member}
                        sizes="(max-width: 640px) 100vw, 160px"
                      />
                    </div>

                    <div className="flex-1 flex flex-col justify-between h-full">
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
                          {member.department}
                        </span>
                        <h4 className="mt-1.5 text-xl font-semibold text-navy tracking-tight">
                          {member.name}
                        </h4>
                        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-navy/70">
                          {member.designation}
                        </p>
                        {member.roleTitle && (
                          <p className="mt-1.5 text-xs font-semibold text-gold leading-snug">
                            {member.roleTitle}
                          </p>
                        )}
                        <p className="mt-3 text-sm text-muted leading-relaxed">
                          {member.shortBio}
                        </p>
                      </div>

                      {member.linkedIn && (
                        <div className="mt-5 pt-4 border-t border-navy/10">
                          <LinkedInLink
                            url={member.linkedIn}
                            label={member.designation}
                          />
                        </div>
                      )}
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        )}

        {/* 4. Core Team Specialists */}
        {coreTeam.length > 0 && (
          <div>
            <Reveal>
              <div className="flex items-center gap-3 mb-6">
                <span className="h-px w-6 bg-gold" aria-hidden="true" />
                <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-navy">
                  Core Team &amp; Specialists
                </h3>
              </div>
            </Reveal>

            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {coreTeam.map((member) => (
                <StaggerItem key={member.id} className="h-full">
                  <article className="group relative h-full bg-offwhite/50 border border-navy/10 rounded-sm overflow-hidden flex flex-col justify-between transition-all duration-300 hover:bg-white hover:border-gold/75 hover:shadow-[0_20px_42px_-24px_rgba(11,23,48,0.18)]">
                    <span
                      className="absolute top-0 left-0 right-0 z-10 h-[2px] bg-gold scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100"
                      aria-hidden="true"
                    />

                    <div>
                      <ProfilePortrait
                        member={member}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />

                      <div className="p-5 sm:p-6">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                          {member.department}
                        </span>
                        <h4 className="mt-1.5 text-lg font-semibold text-navy tracking-tight">
                          {member.name}
                        </h4>
                        <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.12em] text-navy/75">
                          {member.designation}
                        </p>
                        {member.roleTitle && (
                          <p className="mt-1.5 text-[11px] font-semibold text-gold leading-snug">
                            {member.roleTitle}
                          </p>
                        )}
                        <p className="mt-3 text-xs sm:text-sm text-muted leading-relaxed">
                          {member.shortBio}
                        </p>
                      </div>
                    </div>

                    {member.linkedIn && (
                      <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-navy/10">
                        <LinkedInLink
                          url={member.linkedIn}
                          label={member.designation}
                        />
                      </div>
                    )}
                  </article>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        )}
      </PageContainer>
    </section>
  );
}
