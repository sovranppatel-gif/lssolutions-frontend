import { Phone } from "lucide-react";
import { COMPANY } from "@/data/company";
import { formatPhoneHref } from "@/lib/utils";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/common/Button";
import { Reveal } from "@/components/common/MotionPrimitives";

export function FinalCTA({
  id = "contact-cta",
  eyebrow = "Begin Your Next Campaign",
  title = "Let's Create Something Impactful Together.",
  description = "Have a brand, advertising or campaign project in mind? Let's discuss your goals and create the right strategy.",
}) {
  return (
    <section id={id} className="bg-offwhite py-20 sm:py-28">
      <PageContainer>
        <Reveal>
          <div className="relative bg-navy text-white rounded-sm border border-gold/30 p-8 sm:p-14 lg:p-16 overflow-hidden shadow-[0_32px_70px_-30px_rgba(11,23,48,0.45)]">
            <div
              className="absolute top-0 left-0 right-0 h-[2px] hairline-gold"
              aria-hidden="true"
            />
            <div
              className="hidden lg:block absolute -right-16 -bottom-16 w-72 h-72 rounded-full border border-gold/15 pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-3 mb-4">
                  <span className="h-px w-8 bg-gold inline-block" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-[0.26em] text-champagne">
                    {eyebrow}
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-[1.12] text-white">
                  {title}
                </h2>
                <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed">
                  {description}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-4 shrink-0">
                <Button href="/contact" variant="gold" size="lg" showArrow>
                  Start a Conversation
                </Button>
                <a
                  href={formatPhoneHref(COMPANY.phoneRaw)}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.1em] rounded-sm border border-white/30 text-white hover:border-gold hover:text-champagne transition-colors"
                >
                  <Phone className="w-4 h-4 text-gold" aria-hidden="true" />
                  <span>Call {COMPANY.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </PageContainer>
    </section>
  );
}
