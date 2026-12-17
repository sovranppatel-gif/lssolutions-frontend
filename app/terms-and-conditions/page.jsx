import { COMPANY } from "@/data/company";
import { createPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/common/PageHero";
import { PageContainer } from "@/components/layout/PageContainer";

export const metadata = createPageMetadata({
  title: "Terms & Conditions",
  description: `Terms and Conditions governing website usage and service enquiries with ${COMPANY.name}.`,
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal Information"
        title="Terms & Conditions"
        description={`General terms governing access to the ${COMPANY.name} website and service enquiries.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
      />

      <section className="bg-offwhite py-16 sm:py-24">
        <PageContainer>
          <div className="max-w-3xl bg-white border border-navy/10 rounded-sm p-8 sm:p-12 space-y-8 text-sm sm:text-base text-ink/85 leading-relaxed">
            <div>
              <h2 className="text-xl font-semibold text-navy">
                1. Acceptance of Terms
              </h2>
              <p className="mt-2 text-muted">
                By accessing this website operated by {COMPANY.name} ({COMPANY.location}
                , GSTIN: {COMPANY.gst}), you agree to comply with these Terms &amp;
                Conditions and applicable Indian laws.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-navy">
                2. Scope of Services &amp; Proposals
              </h2>
              <p className="mt-2 text-muted">
                Service descriptions on this website are provided for informational
                purposes. Specific deliverables, media schedules, pricing, timelines,
                and campaign responsibilities are governed by formal written proposals,
                work orders, or service agreements executed between {COMPANY.name} and
                the client.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-navy">
                3. Intellectual Property
              </h2>
              <p className="mt-2 text-muted">
                All trademarks, brand logos, copy, and visual assets displayed on this
                website remain the property of {COMPANY.name} or their respective
                owners and may not be reproduced or redistributed without prior written
                permission.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-navy">
                4. Third-Party Links &amp; Platforms
              </h2>
              <p className="mt-2 text-muted">
                This website may link to external platforms such as WhatsApp or social
                channels. {COMPANY.name} is not responsible for the availability or
                content of external third-party services.
              </p>
            </div>

            <div className="pt-4 border-t border-navy/10">
              <h2 className="text-xl font-semibold text-navy">
                5. Governing Law &amp; Contact
              </h2>
              <p className="mt-2 text-muted">
                These terms are governed by the laws of India, with jurisdiction in
                Raipur, Chhattisgarh. For enquiries, contact{" "}
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-navy font-medium underline hover:text-gold"
                >
                  {COMPANY.email}
                </a>{" "}
                or call{" "}
                <span className="text-navy font-medium">
                  {COMPANY.phoneDisplay}
                </span>
                .
              </p>
            </div>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
