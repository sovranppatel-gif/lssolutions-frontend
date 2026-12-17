import { SERVICES } from "@/data/services";
import { getSiteUrl } from "@/lib/seo";

export default function sitemap() {
  const baseUrl = getSiteUrl();
  const lastModified = new Date("2026-12-17");

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/portfolio",
    "/clients",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const staticEntries = staticRoutes.map((route) => ({
    url: baseUrl ? `${baseUrl}${route}` : route || "/",
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  const serviceEntries = SERVICES.map((service) => ({
    url: baseUrl
      ? `${baseUrl}/services/${service.slug}`
      : `/services/${service.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticEntries, ...serviceEntries];
}
