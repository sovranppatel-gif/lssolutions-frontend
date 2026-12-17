"use client";

import { useState } from "react";
import { COMPANY } from "@/data/company";
import { cn } from "@/lib/utils";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/MotionPrimitives";

export function WorkProcess() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="bg-offwhite py-20 sm:py-28">
      <PageContainer>
        <Reveal>
          <SectionHeading
            eyebrow="Our Methodology"
            title="From Strategy to Successful Execution."
            description="A disciplined five-stage workflow ensuring every campaign moves cleanly from discovery through creative production, deployment, and measurable reporting."
            align="center"
            className="mb-14 sm:mb-16"
          />
        </Reveal>

        {/* Connected Process Timeline */}
        <div className="relative">
          {/* Desktop connecting rail */}
          <div
            className="hidden lg:block absolute top-11 left-[10%] right-[10%] h-px bg-navy/15"
            aria-hidden="true"
          >
            <div
              className="h-full bg-gold transition-all duration-500"
              style={{
                width: `${(activeStep / (COMPANY.workProcess.length - 1)) * 100}%`,
              }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 sm:gap-6 relative z-10">
            {COMPANY.workProcess.map((item, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  onMouseEnter={() => setActiveStep(idx)}
                  className={cn(
                    "group text-left bg-white border rounded-sm p-6 sm:p-7 transition-all duration-300 cursor-pointer flex flex-col justify-between",
                    isActive
                      ? "border-gold shadow-[0_20px_44px_-22px_rgba(11,23,48,0.22)] -translate-y-1"
                      : "border-navy/10 hover:border-gold/60"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span
                        className={cn(
                          "w-11 h-11 rounded-sm flex items-center justify-center font-display text-xl font-semibold border transition-colors duration-300",
                          isActive
                            ? "bg-navy text-champagne border-gold"
                            : "bg-offwhite text-navy border-navy/15 group-hover:border-gold"
                        )}
                      >
                        {item.step}
                      </span>
                      <span
                        className={cn(
                          "text-[10px] font-semibold uppercase tracking-[0.2em]",
                          isActive ? "text-gold" : "text-muted"
                        )}
                      >
                        Phase {item.step}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold text-navy tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div
                    className={cn(
                      "mt-6 h-[2px] transition-all duration-300",
                      isActive ? "w-full bg-gold" : "w-8 bg-navy/15 group-hover:w-14"
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
