import Image from "next/image";
import { COMPANY } from "@/data/company";
import { createPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/common/PageHero";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ExpertiseSection } from "@/components/home/ExpertiseSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { WorkProcess } from "@/components/home/WorkProcess";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/common/MotionPrimitives";

export const metadata = createPageMetadata({
  title: "About Us",
  description:
    "Learn about LS Solutions in Raipur, Chhattisgarh—our strategic approach, core values, 360° media expertise, and commitment to transparent campaign execution.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About LS Solutions"
        title="Integrated Media, Branding & Campaign Execution Built on Trust."
        description={COMPANY.positioning}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        backgroundImage="/images/company-intro.jpg"
      />

      {/* Our Story */}
      <section className="bg-offwhite py-20 sm:py-28">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6">
              <SectionHeading
                eyebrow="Our Story"
                title="Bridging Strategy, Creativity & On-Ground Execution"
              />
              <div className="mt-6 space-y-4 text-sm sm:text-base text-ink/85 leading-relaxed">
                <p>{COMPANY.description}</p>
                {COMPANY.aboutNarrative.map((paragraph, idx) => (
                  <p key={idx} className="text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-navy/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="uppercase tracking-[0.2em] text-muted block">
                    Headquarters
                  </span>
                  <span className="mt-1 text-sm font-semibold text-navy block">
                    {COMPANY.location}
                  </span>
                </div>
                <div>
                  <span className="uppercase tracking-[0.2em] text-muted block">
                    Registered GSTIN
                  </span>
                  <span className="mt-1 text-sm font-semibold text-navy block">
                    {COMPANY.gst}
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full rounded-sm overflow-hidden bg-navy shadow-[0_28px_60px_-24px_rgba(11,23,48,0.28)]">
                <Image
                  src="/images/company-intro.jpg"
                  alt="LS Solutions strategy and creative direction team"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-champagne">
                    {COMPANY.primaryTagline}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </PageContainer>
      </section>

      {/* Our Vision & Our Mission */}
      <section className="bg-navy text-white py-20 sm:py-24 relative overflow-hidden">
        <div
          className="absolute top-0 left-0 right-0 h-px hairline-gold opacity-60"
          aria-hidden="true"
        />
        <PageContainer>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal>
              <div className="h-full bg-navy-light/70 border border-gold/30 rounded-sm p-8 sm:p-10">
                <span className="text-xs font-semibold uppercase tracking-[0.26em] text-gold">
                  Our Vision
                </span>
                <h2 className="mt-4 text-2xl sm:text-3xl font-display italic text-white leading-snug">
                  &ldquo;{COMPANY.vision}&rdquo;
                </h2>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full bg-navy-light/70 border border-gold/30 rounded-sm p-8 sm:p-10">
                <span className="text-xs font-semibold uppercase tracking-[0.26em] text-gold">
                  Our Mission
                </span>
                <h2 className="mt-4 text-2xl sm:text-3xl font-display italic text-white leading-snug">
                  &ldquo;{COMPANY.mission}&rdquo;
                </h2>
              </div>
            </Reveal>
          </div>
        </PageContainer>
      </section>

      {/* Our Approach & Core Values */}
      <section className="bg-white py-20 sm:py-28">
        <PageContainer>
          <Reveal>
            <SectionHeading
              eyebrow="Our Approach & Values"
              title="Seven Principles That Guide Every Engagement"
              description="From strategy desk to field deployment, every project is anchored in clarity, accountability, and creative rigor."
            />
          </Reveal>

          <StaggerContainer className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {COMPANY.coreValues.map((value, idx) => (
              <StaggerItem key={value.title}>
                <div className="h-full bg-offwhite/60 border border-navy/10 rounded-sm p-6 hover:border-gold/80 transition-colors">
                  <span className="font-display text-2xl font-semibold text-gold">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-navy">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </PageContainer>
      </section>

      <ExpertiseSection />
      <WhyChooseUs />
      <WorkProcess />
      <FinalCTA
        eyebrow="Partner With LS Solutions"
        title="Ready to Build Visibility That Creates Value?"
        description="Speak with our team in Raipur to plan your next digital, outdoor, print, or political communication campaign."
      />
    </>
  );
}
