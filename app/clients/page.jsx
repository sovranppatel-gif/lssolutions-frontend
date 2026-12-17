import { CLIENTS } from "@/data/clients";
import { COMPANY } from "@/data/company";
import { createPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/common/PageHero";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ClientLogo } from "@/components/common/ClientLogo";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/common/MotionPrimitives";

export const metadata = createPageMetadata({
  title: "Our Clients",
  description:
    "Organizations, institutions, and brands that have partnered with LS Solutions for media, branding, digital marketing, and campaign execution.",
  path: "/clients",
});

export default function ClientsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Clients"
        title="Trusted by Brands That Believe in Quality, Creativity & Results."
        description="We partner with educational institutions, commercial enterprises, retail brands, clean energy providers, and social organizations."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Clients" }]}
        backgroundImage="/images/company-intro.jpg"
      />

      <section className="bg-offwhite py-20 sm:py-28">
        <PageContainer>
          <Reveal>
            <SectionHeading
              eyebrow="Client Roster"
              title="Organizations We Have Served"
              description={`Every client relationship at ${COMPANY.name} is built on transparent communication, disciplined execution, and consistent delivery.`}
              className="mb-14"
            />
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CLIENTS.map((client) => (
              <StaggerItem key={client.id} className="h-full">
                <ClientLogo client={client} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </PageContainer>
      </section>

      <WhyChooseUs />
      <FinalCTA
        eyebrow="Join Our Client Roster"
        title="Looking for an Accountable Media & Branding Partner?"
        description="Connect with our Raipur team to discuss how we can support your organization's visibility and outreach."
      />
    </>
  );
}
