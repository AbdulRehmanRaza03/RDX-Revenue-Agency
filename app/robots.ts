import type { MetadataRoute } from "next";
import { baseUrl } from "@/lib/seo";

/**
 * Robots.txt
 * Allows crawling of public routes, protects API endpoints.
 * Legal pages handle noindex via meta tags so crawlers can read canonicals
 * without triggering Search Console "blocked by robots.txt" warnings.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
