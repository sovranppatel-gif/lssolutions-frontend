import { COMPANY } from "@/data/company";
import { createPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/common/PageHero";
import { PageContainer } from "@/components/layout/PageContainer";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${COMPANY.name}, Raipur, Chhattisgarh, India.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal Information"
        title="Privacy Policy"
        description={`How ${COMPANY.name} handles enquiry details and website visitor information.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />

      <section className="bg-offwhite py-16 sm:py-24">
        <PageContainer>
          <div className="max-w-3xl bg-white border border-navy/10 rounded-sm p-8 sm:p-12 space-y-8 text-sm sm:text-base text-ink/85 leading-relaxed">
            <div>
              <h2 className="text-xl font-semibold text-navy">
                1. Information We Collect
              </h2>
              <p className="mt-2 text-muted">
                When you submit an enquiry through our contact channels or communicate
                with {COMPANY.name} by phone, email, or WhatsApp, we may collect your
                name, organization name, phone number, email address, service
                interest, and project brief details solely to respond to your request.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-navy">
                2. How We Use Information
              </h2>
              <p className="mt-2 text-muted">
                Information shared with us is used strictly to evaluate project scope,
                prepare proposals, coordinate client communications, and deliver
                agreed media, branding, or campaign services. We do not sell or rent
                client contact details to third parties.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-navy">
                3. Third-Party Communication Platforms
              </h2>
              <p className="mt-2 text-muted">
                If you choose to initiate a conversation via WhatsApp, email, or an
                external link, your communication is also subject to the privacy
                policies of those respective service providers.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-navy">
                4. Data Security &amp; Retention
              </h2>
              <p className="mt-2 text-muted">
                We take reasonable administrative and technical precautions to protect
                client correspondence and project materials shared with our team.
              </p>
            </div>

            <div className="pt-4 border-t border-navy/10">
              <h2 className="text-xl font-semibold text-navy">5. Contact Us</h2>
              <p className="mt-2 text-muted">
                For questions regarding this Privacy Policy or your enquiry data,
                please contact {COMPANY.name} ({COMPANY.location}) at{" "}
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="text-navy font-medium underline hover:text-gold"
                >
                  {COMPANY.email}
                </a>{" "}
                or{" "}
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
