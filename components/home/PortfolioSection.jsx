import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { PortfolioGallery } from "@/components/common/PortfolioGallery";
import { Button } from "@/components/common/Button";
import { Reveal } from "@/components/common/MotionPrimitives";

export function PortfolioSection() {
  return (
    <section id="our-work" className="bg-offwhite py-20 sm:py-28">
      <PageContainer>
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Selected Work & Capabilities"
              title="Work That Creates Impact."
              description="Explore verified snapshots from our company profile alongside our cross-channel campaign capabilities across digital, political, outdoor, print, and creative production."
            />
            <Button href="/portfolio" variant="navy" size="md" showArrow className="shrink-0">
              View All Projects
            </Button>
          </div>
        </Reveal>

        <PortfolioGallery limit={6} />
      </PageContainer>
    </section>
  );
}
