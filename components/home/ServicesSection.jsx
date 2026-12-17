import { SERVICES } from "@/data/services";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ServiceCard } from "@/components/common/ServiceCard";
import { Button } from "@/components/common/Button";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/common/MotionPrimitives";

export function ServicesSection() {
  return (
    <section id="services" className="bg-offwhite py-20 sm:py-28">
      <PageContainer>
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <SectionHeading
              eyebrow="Full-Spectrum Solutions"
              title="Eight Specialized Services Under One Roof"
              description="Every service is structured with clear deliverables, dedicated specialists, and dedicated detail pages outlining capabilities and execution workflows."
            />
            <Button href="/services" variant="outlineDark" size="md" showArrow className="shrink-0">
              All Services Overview
            </Button>
          </div>
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {SERVICES.map((service) => (
            <StaggerItem key={service.slug} className="h-full">
              <ServiceCard service={service} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </PageContainer>
    </section>
  );
}
