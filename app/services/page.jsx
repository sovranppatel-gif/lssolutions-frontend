import { SERVICES } from "@/data/services";
import { createPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/common/PageHero";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ServiceCard } from "@/components/common/ServiceCard";
import { WorkProcess } from "@/components/home/WorkProcess";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/common/MotionPrimitives";

export const metadata = createPageMetadata({
  title: "Our Services",
  description:
    "Explore LS Solutions' 360° services: Digital Marketing, Political Campaign Management, Media & Advertising, Outdoor Branding, Creative Design & Video Production, Research & Analytics, Election War Room, and Social Media Trending.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="360° Service Portfolio"
        title="Integrated Media, Branding & Campaign Solutions."
        description="Eight specialized practices working seamlessly together—from performance digital marketing and cinema/print placements to outdoor hoardings and election war room operations."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        backgroundImage="/images/service-digital.jpg"
      />

      <section className="bg-offwhite py-20 sm:py-28">
        <PageContainer>
          <Reveal>
            <SectionHeading
              eyebrow="Specialized Practices"
              title="Select a Discipline to Explore Capabilities & Approach"
              description="Each service has a dedicated detail page outlining deliverables, methodology, FAQs, and consultation options."
              className="mb-14"
            />
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {SERVICES.map((service) => (
              <StaggerItem key={service.slug} className="h-full">
                <ServiceCard service={service} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </PageContainer>
      </section>

      <WorkProcess />
      <FinalCTA />
    </>
  );
}
