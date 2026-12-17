import { COMPANY } from "@/data/company";
import { createPageMetadata } from "@/lib/seo";
import { HeroSection } from "@/components/home/HeroSection";
import { CompanyIntro } from "@/components/home/CompanyIntro";
import { ExpertiseSection } from "@/components/home/ExpertiseSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { PortfolioSection } from "@/components/home/PortfolioSection";
import { ClientsSection } from "@/components/home/ClientsSection";
import { WorkProcess } from "@/components/home/WorkProcess";
import { TeamSection } from "@/components/home/TeamSection";
import { ImpactSection } from "@/components/home/ImpactSection";
import { BrandPromise } from "@/components/home/BrandPromise";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata = createPageMetadata({
  title: `${COMPANY.name} | Complete 360° Media, Branding & Political Solutions`,
  description:
    "LS Solutions is a 360° Media, Branding, Digital Marketing and Political Campaign Management company in Raipur, Chhattisgarh. We Plan. We Brand. We Deliver.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CompanyIntro />
      <ExpertiseSection />
      <ServicesSection />
      <WhyChooseUs />
      <PortfolioSection />
      <ClientsSection />
      <WorkProcess />
      <TeamSection />
      <ImpactSection />
      <BrandPromise />
      <FinalCTA />
    </>
  );
}
