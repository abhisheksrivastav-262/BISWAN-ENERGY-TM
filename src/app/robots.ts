import type { MetadataRoute } from "next";
import { COMPANY_INFO } from "@/data/biswanData";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/"],
      },
    ],
    sitemap: `${COMPANY_INFO.website}/sitemap.xml`,
  };
}
