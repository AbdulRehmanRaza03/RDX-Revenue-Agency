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
        disallow: ["/api/", "/admin", "/reviews/submit"],
      },
      // AI answer engines and assistants may read public pages so they can
      // describe and cite RDX accurately (AEO / GEO). Private areas stay closed.
      {
        userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "Bingbot"],
        allow: "/",
        disallow: ["/api/", "/admin", "/reviews/submit"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
