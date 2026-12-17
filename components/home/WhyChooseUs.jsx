import { COMPANY } from "@/data/company";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/common/MotionPrimitives";

export function WhyChooseUs() {
  return (
    <section className="bg-navy text-white py-20 sm:py-28 relative overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-px hairline-gold opacity-50"
        aria-hidden="true"
      />

      <PageContainer className="relative z-10">
        <Reveal>
          <SectionHeading
            eyebrow="The LS Solutions Standard"
            title="Why Brands Choose LS Solutions"
            description="Built on disciplined strategy, creative clarity, pan-India media coordination, and transparent accountability."
            theme="dark"
          />
        </Reveal>

        <StaggerContainer className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {COMPANY.differentiators.map((item) => (
            <StaggerItem key={item.number}>
              <div className="group h-full bg-navy-light/65 border border-white/10 rounded-sm p-6 sm:p-7 transition-all duration-300 hover:border-gold/60 hover:bg-navy-light">
                <div className="flex items-center justify-between mb-5">
                  <span className="font-display text-3xl font-semibold text-gold">
                    {item.number}
                  </span>
                  <span
                    className="w-6 h-px bg-gold/40 group-hover:w-10 group-hover:bg-gold transition-all duration-300"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-lg font-semibold text-white tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-white/70 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </PageContainer>

      <div
        className="absolute bottom-0 left-0 right-0 h-px hairline-gold opacity-40"
        aria-hidden="true"
      />
    </section>
  );
}
