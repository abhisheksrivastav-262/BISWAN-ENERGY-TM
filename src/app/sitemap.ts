import type { MetadataRoute } from "next";
import { COMPANY_INFO, NAV_PAGES } from "@/data/biswanData";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = COMPANY_INFO.website;
  const routes = [
    ...NAV_PAGES.map((p) => p.href),
    "/careers",
    "/privacy-policy",
    "/terms-and-conditions",
    "/disclaimer",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "/" ? 1.0 : 0.8,
  }));
}
