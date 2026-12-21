import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { EXPERTISE_AREAS } from "@/data/services";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ServiceIcon } from "@/components/common/IconMap";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/common/MotionPrimitives";

export function ExpertiseSection() {
  return (
    <section id="expertise" className="bg-white py-20 sm:py-28 border-y border-navy/10">
      <PageContainer>
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <SectionHeading
              eyebrow="Core Capabilities"
              title="Our Expertise Across Media, Brand & Public Outreach"
              description="Six integrated disciplines engineered to give commercial brands, institutions, and public campaigns unified command over perception and reach."
            />
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-navy hover:text-gold transition-colors shrink-0"
            >
              <span>View All 8 Service Practices</span>
              <ArrowUpRight className="w-4 h-4 text-gold" />
            </Link>
          </div>
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {EXPERTISE_AREAS.map((area, index) => (
            <StaggerItem key={area.id}>
              <Link
                href={`/services/${area.slug}`}
                className="group relative flex flex-col justify-between h-full bg-offwhite/60 border border-navy/10 rounded-sm overflow-hidden transition-all duration-300 hover:bg-white hover:border-gold/80 hover:shadow-[0_24px_48px_-24px_rgba(11,23,48,0.18)]"
              >
                <div>
                  <div className="relative h-44 w-full overflow-hidden bg-navy">
                    <Image
                      src={area.image}
                      alt={area.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/25 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                      <span className="font-display text-2xl font-semibold text-champagne">
                        0{index + 1}
                      </span>
                      <span className="w-9 h-9 rounded-sm bg-navy/85 border border-gold/40 flex items-center justify-center text-champagne group-hover:bg-gold group-hover:text-navy transition-colors">
                        <ServiceIcon name={area.iconName} className="w-4 h-4" />
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7">
                    <h3 className="text-xl font-semibold text-navy tracking-tight group-hover:text-navy-light transition-colors">
                      {area.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-muted leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-navy/10 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-navy group-hover:text-gold transition-colors">
                  <span>Explore Service</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </PageContainer>
    </section>
  );
}
