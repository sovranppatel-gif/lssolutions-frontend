import Image from "next/image";
import { COMPANY } from "@/data/company";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/common/Button";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/common/MotionPrimitives";

export function CompanyIntro() {
  return (
    <section id="company-intro" className="bg-offwhite py-20 sm:py-28">
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6">
            <Reveal>
              <SectionHeading
                eyebrow="Integrated Agency Partner"
                title="Beyond Marketing. We Create Impact."
                description="LS Solutions unites strategic planning, creative communication, multi-channel advertising, field execution, and structured performance reporting into one accountable partnership."
              />

              <p className="mt-5 text-sm sm:text-base text-ink/80 leading-relaxed">
                Based in {COMPANY.location}, we serve businesses, institutions, and political
                leadership seeking coherent communication across digital platforms and physical
                public spaces. {COMPANY.secondaryStatement}
              </p>
            </Reveal>

            <StaggerContainer className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {COMPANY.introPillars.map((pillar) => (
                <StaggerItem key={pillar.title}>
                  <div className="bg-white border border-navy/10 rounded-sm p-5 h-full hover:border-gold/70 transition-colors">
                    <div className="w-6 h-[2px] bg-gold mb-3" aria-hidden="true" />
                    <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-navy">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <Reveal delay={0.15} className="mt-9">
              <Button href="/about" variant="navy" size="md" showArrow>
                Discover LS Solutions
              </Button>
            </Reveal>
          </div>

          {/* Right Editorial Photography */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="relative">
              <div
                className="hidden sm:block absolute -top-4 -right-4 w-full h-full border border-gold/50 rounded-sm pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-navy shadow-[0_28px_60px_-24px_rgba(11,23,48,0.28)]">
                <Image
                  src="/images/company-intro.jpg"
                  alt="LS Solutions brand strategy and media planning team"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy/75 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne">
                      Raipur • Pan-India Execution
                    </p>
                    <p className="mt-1 text-base sm:text-lg font-display italic text-white">
                      &ldquo;{COMPANY.primaryTagline}&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </PageContainer>
    </section>
  );
}
