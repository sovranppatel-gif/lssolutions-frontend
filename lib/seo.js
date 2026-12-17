import { COMPANY } from "@/data/company";

export function getSiteUrl() {
  const configured = (process.env.NEXT_PUBLIC_SITE_URL || "").trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }

  const vercelProd = (process.env.VERCEL_PROJECT_PRODUCTION_URL || "").trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/\/+$/, "")}`;
  }

  const vercelUrl = (process.env.VERCEL_URL || "").trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/\/+$/, "")}`;
  }

  return "";
}

export function createPageMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  ogImage = "/images/hero-agency.png",
}) {
  const siteUrl = getSiteUrl();
  const fullTitle = title.includes(COMPANY.name)
    ? title
    : `${title} | ${COMPANY.name}`;

  const metadata = {
    title: fullTitle,
    description,
    keywords: [
      "LS Solutions",
      "LS Solutions Raipur",
      "Digital Marketing Agency Raipur",
      "Political Campaign Management Chhattisgarh",
      "Outdoor Branding Raipur",
      "360 Media Agency India",
      ...keywords,
    ],
    openGraph: {
      title: fullTitle,
      description,
      type: "website",
      locale: "en_IN",
      siteName: COMPANY.name,
      images: [
        {
          url: siteUrl ? `${siteUrl}${ogImage}` : ogImage,
          width: 1200,
          height: 630,
          alt: `${COMPANY.name} — ${COMPANY.positioning}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [siteUrl ? `${siteUrl}${ogImage}` : ogImage],
    },
  };

  if (siteUrl) {
    metadata.metadataBase = new URL(siteUrl);
    metadata.alternates = {
      canonical: path === "/" ? siteUrl : `${siteUrl}${path}`,
    };
    metadata.openGraph.url = path === "/" ? siteUrl : `${siteUrl}${path}`;
  }

  return metadata;
}

export function getOrganizationJsonLd() {
  const siteUrl = getSiteUrl();
  const socialUrls = COMPANY.socialLinks
    .map((item) => item.url)
    .filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: COMPANY.name,
    description: COMPANY.description,
    telephone: COMPANY.phoneRaw,
    email: COMPANY.email,
    taxID: COMPANY.gst,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Raipur",
      addressRegion: "Chhattisgarh",
      addressCountry: "IN",
    },
    areaServed: "IN",
    ...(siteUrl
      ? {
          url: siteUrl,
          logo: `${siteUrl}${COMPANY.logoPath}`,
        }
      : {}),
    ...(socialUrls.length > 0 ? { sameAs: socialUrls } : {}),
  };
}
