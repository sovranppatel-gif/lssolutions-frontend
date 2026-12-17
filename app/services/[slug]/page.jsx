import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { CheckCircle2, ArrowUpRight } from "lucide-react";
import {
  SERVICES,
  SERVICE_ALIASES,
  getServiceBySlug,
} from "@/data/services";
import { PORTFOLIO_ITEMS } from "@/data/portfolio";
import { SERVICE_FAQS } from "@/data/faqs";
import { createPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/common/PageHero";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/common/Button";
import { ServiceIcon } from "@/components/common/IconMap";
import { ServiceDetailFAQ } from "@/components/services/ServiceDetailFAQ";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/common/MotionPrimitives";

export function generateStaticParams() {
  const serviceSlugs = SERVICES.map((s) => ({ slug: s.slug }));
  const aliasSlugs = Object.keys(SERVICE_ALIASES).map((slug) => ({ slug }));
  return [...serviceSlugs, ...aliasSlugs];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return createPageMetadata({
      title: "Service Not Found",
      description: "Requested service could not be found.",
      path: `/services/${slug}`,
    });
  }

  return createPageMetadata({
    title: `${service.title} Services`,
    description: `${service.shortDescription} Delivered by LS Solutions in Raipur, Chhattisgarh and pan-India.`,
    path: `/services/${service.slug}`,
    ogImage: service.image,
    keywords: service.items,
  });
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;

  if (SERVICE_ALIASES[slug]) {
    redirect(`/services/${SERVICE_ALIASES[slug]}`);
  }

  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const relevantProjects = PORTFOLIO_ITEMS.filter(
    (item) =>
      service.portfolioCategories.includes(item.category) ||
      item.secondaryCategories?.some((cat) =>
        service.portfolioCategories.includes(cat)
      )
  ).slice(0, 3);

  const relatedServices = SERVICES.filter((s) =>
    service.relatedSlugs.includes(s.slug)
  );

  const faqs = SERVICE_FAQS[service.slug] || [];

  return (
    <>
      <PageHero
        eyebrow={`Service ${service.number} — ${service.category}`}
        title={service.title}
        description={service.heroSubtitle}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
        backgroundImage={service.image}
      >
        <div className="flex flex-wrap gap-4">
          <Button
            href={`/contact?service=${encodeURIComponent(service.title)}`}
            variant="gold"
            size="md"
            showArrow
          >
            Enquire About {service.title}
          </Button>
          <Button href="/portfolio" variant="outlineLight" size="md">
            View Related Work
          </Button>
        </div>
      </PageHero>

      {/* Service Introduction + What We Offer */}
      <section className="bg-offwhite py-20 sm:py-28">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-7 space-y-6">
              <SectionHeading
                eyebrow="Overview"
                title={`Strategic ${service.title} Built for Real Impact`}
              />
              <p className="text-base sm:text-lg text-ink/85 leading-relaxed">
                {service.shortDescription}
              </p>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {service.introduction}
              </p>

              <div className="pt-4">
                <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-navy mb-4">
                  What We Offer
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.items.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 bg-white border border-navy/10 rounded-sm px-4 py-3.5"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-gold shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-medium text-navy">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="bg-white border border-navy/10 rounded-sm overflow-hidden shadow-[0_24px_48px_-24px_rgba(11,23,48,0.2)]">
                <div className="relative aspect-[4/3] w-full bg-navy">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8 bg-navy text-white">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded-sm bg-navy-light border border-gold/40 flex items-center justify-center text-champagne">
                      <ServiceIcon name={service.iconName} className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne">
                      Direct Consultation
                    </span>
                  </div>
                  <p className="text-sm text-white/75 leading-relaxed">
                    Need a tailored {service.title.toLowerCase()} plan for your business,
                    institution, or campaign? Discuss your goals directly with our team.
                  </p>
                  <div className="mt-5">
                    <Button
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      variant="gold"
                      size="sm"
                      showArrow
                      className="w-full"
                    >
                      Request a Proposal
                    </Button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </PageContainer>
      </section>

      {/* Key Capabilities */}
      <section className="bg-white py-20 sm:py-28 border-y border-navy/10">
        <PageContainer>
          <Reveal>
            <SectionHeading
              eyebrow="Key Capabilities"
              title="Structured Execution Across Every Touchpoint"
              className="mb-14"
            />
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.capabilities.map((cap, idx) => (
              <StaggerItem key={cap.title}>
                <div className="h-full bg-offwhite/60 border border-navy/10 rounded-sm p-7 sm:p-8 hover:border-gold/70 transition-colors">
                  <span className="font-display text-2xl font-semibold text-gold">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-navy">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-muted leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </PageContainer>
      </section>

      {/* Our Approach */}
      <section className="bg-navy text-white py-20 sm:py-24">
        <PageContainer>
          <Reveal>
            <SectionHeading
              eyebrow="Our Approach"
              title={`How We Deliver ${service.title}`}
              theme="dark"
              className="mb-12"
            />
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.approach.map((step, idx) => (
              <Reveal key={step} delay={idx * 0.06}>
                <div className="h-full bg-navy-light/70 border border-white/10 rounded-sm p-6">
                  <span className="inline-block font-display text-2xl font-semibold text-gold mb-3">
                    Step 0{idx + 1}
                  </span>
                  <p className="text-sm text-white/80 leading-relaxed">{step}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* Relevant Portfolio Projects */}
      {relevantProjects.length > 0 && (
        <section className="bg-offwhite py-20 sm:py-24 border-b border-navy/10">
          <PageContainer>
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
                <SectionHeading
                  eyebrow="Relevant Work & Capabilities"
                  title="Representative Snapshots & Frameworks"
                />
                <Button href="/portfolio" variant="outlineDark" size="sm" showArrow>
                  View Full Portfolio
                </Button>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relevantProjects.map((project) => (
                <article
                  key={project.id}
                  className="bg-white border border-navy/10 rounded-sm overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[4/3] w-full bg-navy">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                        {project.category} • {project.itemType}
                      </span>
                      <h3 className="mt-2 text-lg font-semibold text-navy">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-5 pt-3 border-t border-navy/10">
                    <Link
                      href="/portfolio"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy hover:text-gold transition-colors"
                    >
                      <span>Explore in Portfolio</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </PageContainer>
        </section>
      )}

      {/* Related Services & FAQs */}
      <section className="bg-white py-20 sm:py-28">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Common Questions"
                title="Frequently Asked Questions"
                className="mb-8"
              />
              <ServiceDetailFAQ faqs={faqs} />
            </div>

            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Complementary Disciplines"
                title="Related Services"
                className="mb-8"
              />
              <div className="space-y-4">
                {relatedServices.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/services/${rel.slug}`}
                    className="group block bg-offwhite/70 border border-navy/10 rounded-sm p-5 hover:bg-white hover:border-gold/80 transition-all"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                        {rel.number} — {rel.category}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-navy group-hover:text-gold transition-colors" />
                    </div>
                    <h3 className="mt-1.5 text-lg font-semibold text-navy">
                      {rel.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-muted line-clamp-2">
                      {rel.shortDescription}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      <FinalCTA
        eyebrow="Start Your Project"
        title={`Ready to Plan Your ${service.title} Initiative?`}
        description="Connect with LS Solutions to align strategy, creative production, and disciplined execution."
      />
    </>
  );
}
