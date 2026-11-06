import type { MetadataRoute } from "next";
import { baseUrl } from "@/lib/seo";

/**
 * Robots.txt (PROMPT-P7).
 * Allows crawling of public routes, disallows the API endpoint and the
 * noindex legal pages.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/privacy-policy", "/terms", "/cookie-policy"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
