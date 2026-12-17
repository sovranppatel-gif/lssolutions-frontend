import { MapPin, Phone, Mail, ShieldCheck, Clock } from "lucide-react";
import { COMPANY } from "@/data/company";
import { createPageMetadata } from "@/lib/seo";
import { formatPhoneHref } from "@/lib/utils";
import { PageHero } from "@/components/common/PageHero";
import { PageContainer } from "@/components/layout/PageContainer";
import { ContactForm } from "@/components/common/ContactForm";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { Reveal } from "@/components/common/MotionPrimitives";

export const metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Contact LS Solutions in Raipur, Chhattisgarh. Call +91 91718 91705 or email lssolutions1617@gmail.com to discuss digital marketing, branding, outdoor media, or political campaign management.",
  path: "/contact",
});

export default async function ContactPage({ searchParams }) {
  const resolvedParams = await searchParams;
  const preselectedService =
    typeof resolvedParams?.service === "string" ? resolvedParams.service : "";

  return (
    <>
      <PageHero
        eyebrow="Contact LS Solutions"
        title="Let's Discuss Your Project."
        description="Reach out for a strategic consultation on digital marketing, brand identity, outdoor advertising, media buying, or political campaign management."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
        backgroundImage="/images/hero-agency.jpg"
      />

      <section className="bg-offwhite py-20 sm:py-28">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Info Column */}
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="bg-navy text-white rounded-sm border border-gold/30 p-7 sm:p-9 space-y-7">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
                    Direct Desk
                  </span>
                  <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight">
                    {COMPANY.name}
                  </h2>
                  <p className="mt-2 text-sm text-white/75 leading-relaxed">
                    {COMPANY.positioning}
                  </p>
                </div>

                <div className="space-y-5 pt-4 border-t border-white/10 text-sm">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-champagne">
                        Location
                      </p>
                      <p className="mt-1 text-white/90">{COMPANY.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-champagne">
                        Phone &amp; WhatsApp
                      </p>
                      <a
                        href={formatPhoneHref(COMPANY.phoneRaw)}
                        className="mt-1 inline-block text-white/90 hover:text-gold transition-colors font-medium"
                      >
                        {COMPANY.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-champagne">
                        Email
                      </p>
                      <a
                        href={`mailto:${COMPANY.email}`}
                        className="mt-1 inline-block text-white/90 hover:text-gold transition-colors break-all"
                      >
                        {COMPANY.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <ShieldCheck className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-champagne">
                        GST Registration
                      </p>
                      <p className="mt-1 text-white/80 font-mono text-xs">
                        {COMPANY.gst}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-champagne">
                        Service Coverage
                      </p>
                      <p className="mt-1 text-white/80">
                        Raipur, Chhattisgarh &amp; Pan-India Campaign Execution
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <WhatsAppButton
                    label="Chat Directly on WhatsApp"
                    className="w-full"
                  />
                </div>
              </div>
            </Reveal>

            {/* Right Enquiry Form */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <ContactForm defaultService={preselectedService} />
            </Reveal>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
