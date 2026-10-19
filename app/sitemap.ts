import type { MetadataRoute } from "next";
import { baseUrl } from "@/lib/seo";

/**
 * Sitemap (PROMPT-P7).
 * Lists all public, indexable routes. Legal pages are intentionally excluded
 * because they are marked noindex (draft templates).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1.0 },
    { path: "/services", priority: 0.8 },
    { path: "/about", priority: 0.7 },
    { path: "/contact", priority: 0.8 },
    { path: "/growth-audit", priority: 0.9 },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: new Date("2026-01-01"),
    changeFrequency: "monthly",
    priority: route.priority,
  }));
}
