import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/common/Button";

export default function NotFound() {
  return (
    <section className="bg-navy text-white min-h-[78vh] flex items-center pt-32 pb-20">
      <PageContainer className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">
          Error 404
        </p>
        <h1 className="mt-4 text-4xl sm:text-6xl font-semibold tracking-tight">
          Page Not Found
        </h1>
        <p className="mt-4 max-w-lg mx-auto text-sm sm:text-base text-white/75 leading-relaxed">
          The page you are looking for may have moved or does not exist. Explore our
          services or return to the LS Solutions homepage.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button href="/" variant="gold" size="md" showArrow>
            Back to Home
          </Button>
          <Button href="/services" variant="outlineLight" size="md">
            Explore Services
          </Button>
        </div>
      </PageContainer>
    </section>
  );
}
