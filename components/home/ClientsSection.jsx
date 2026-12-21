import { CLIENTS } from "@/data/clients";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ClientLogo } from "@/components/common/ClientLogo";
import { Button } from "@/components/common/Button";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/common/MotionPrimitives";

export function ClientsSection() {
  return (
    <section id="clients" className="bg-white py-20 sm:py-28 border-y border-navy/10">
      <PageContainer>
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <SectionHeading
              eyebrow="Clientele"
              title="Trusted by Brands That Believe in Quality, Creativity & Results."
              description="Organizations, academic institutions, enterprises, and community initiatives across regions that have partnered with LS Solutions."
            />
            <Button href="/clients" variant="outlineDark" size="md" showArrow className="shrink-0">
              View All Clients
            </Button>
          </div>
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
          {CLIENTS.map((client) => (
            <StaggerItem key={client.id} className="h-full">
              <ClientLogo client={client} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </PageContainer>
    </section>
  );
}
