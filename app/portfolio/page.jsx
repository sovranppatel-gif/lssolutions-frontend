import { createPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/common/PageHero";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { PortfolioGallery } from "@/components/common/PortfolioGallery";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Reveal } from "@/components/common/MotionPrimitives";

export const metadata = createPageMetadata({
  title: "Our Work & Portfolio",
  description:
    "Browse LS Solutions' documented company profile snapshots and 360° campaign capabilities across digital marketing, political campaigns, outdoor branding, print media, creative design, and video production.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Work That Creates Impact."
        description="Documented snapshots from our company profile alongside structured campaign capabilities across digital, political, outdoor, print, and creative production."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Work" }]}
        backgroundImage="/images/service-creative.jpg"
      />

      <section className="bg-offwhite py-20 sm:py-28">
        <PageContainer>
          <Reveal>
            <SectionHeading
              eyebrow="Portfolio & Capabilities"
              title="Filter by Discipline or Search"
              description="Select any category below to inspect deliverables, focus areas, and profile context."
              className="mb-10"
            />
          </Reveal>

          <PortfolioGallery showSearch />
        </PageContainer>
      </section>

      <FinalCTA
        eyebrow="Have a Brief in Mind?"
        title="Let's Plan Your Next Campaign."
        description="Share your brand or outreach objectives and our team will prepare a tailored execution roadmap."
      />
    </>
  );
}
