import { Eye, MessageSquareHeart, Layers, MapPinned } from "lucide-react";
import { COMPANY } from "@/data/company";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/common/MotionPrimitives";

const DIMENSION_ICONS = {
  impressions: Eye,
  engagement: MessageSquareHeart,
  campaigns: Layers,
  cities: MapPinned,
};

export function ImpactSection() {
  return (
    <section className="bg-white py-20 sm:py-28 border-t border-navy/10">
      <PageContainer>
        <Reveal>
          <SectionHeading
            eyebrow="Accountability & Measurement"
            title="Performance That Builds Trust."
            description="Every media rupee and campaign hour is evaluated against clear visibility, audience engagement, execution breadth, and regional reach benchmarks."
          />
        </Reveal>

        <StaggerContainer className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COMPANY.impactDimensions.map((metric) => {
            const Icon = DIMENSION_ICONS[metric.id] || Eye;
            const hasVerifiedStat =
              metric.isVerified && metric.verifiedValue !== null && metric.verifiedValue !== "";

            return (
              <StaggerItem key={metric.id} className="h-full">
                <div className="h-full bg-offwhite/70 border border-navy/10 rounded-sm p-7 flex flex-col justify-between hover:border-gold/70 transition-colors">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div className="w-11 h-11 rounded-sm bg-navy text-champagne flex items-center justify-center border border-gold/30">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                        KPI Pillar
                      </span>
                    </div>

                    {hasVerifiedStat ? (
                      <p className="font-display text-4xl sm:text-5xl font-semibold text-navy tracking-tight mb-2">
                        {metric.verifiedValue}
                      </p>
                    ) : (
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy/60 mb-2">
                        Tracked &amp; Reported Per Campaign
                      </p>
                    )}

                    <h3 className="text-xl font-semibold text-navy tracking-tight">
                      {metric.label}
                    </h3>
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-gold">
                      {metric.subtitle}
                    </p>
                    <p className="mt-3 text-sm text-muted leading-relaxed">
                      {metric.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-navy/10 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-navy/70">
                    <span>Verified Reporting</span>
                    <span className="w-2 h-2 rounded-full bg-gold" aria-hidden="true" />
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </PageContainer>
    </section>
  );
}
