import type { MetadataRoute } from "next";
import { baseUrl } from "@/lib/seo";
import { blogPosts } from "@/lib/blog";
import { industries } from "@/lib/industries";

/**
 * Sitemap — lists all public, indexable routes.
 * Legal pages (privacy, terms, cookie) are noindex and excluded.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { path: "", priority: 1.0, lastModified: "2026-01-01" },
    { path: "/services", priority: 0.9 },
    { path: "/services/b2b-lead-generation", priority: 0.8 },
    { path: "/services/b2b-prospect-research", priority: 0.8 },
    { path: "/services/decision-maker-research", priority: 0.8 },
    { path: "/services/lead-database-building", priority: 0.8 },
    { path: "/services/cold-email-outreach", priority: 0.8 },
    { path: "/pricing", priority: 0.8 },
    { path: "/team", priority: 0.6 },
    { path: "/case-studies", priority: 0.7 },
    { path: "/why-rdx", priority: 0.6 },
    { path: "/industries", priority: 0.7 },
    { path: "/process", priority: 0.6 },
    { path: "/about", priority: 0.6 },
    { path: "/founder", priority: 0.6 },
    { path: "/blog", priority: 0.8 },
    { path: "/contact", priority: 0.8 },
    { path: "/growth-audit", priority: 0.9 },
  ];

  const staticEntries = staticRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: new Date(route.lastModified ?? "2026-01-01"),
    changeFrequency: "monthly" as const,
    priority: route.priority,
  }));

  const blogEntries = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  const industryEntries = industries.map((industry) => ({
    url: `${baseUrl}/industries/${industry.slug}`,
    lastModified: new Date("2026-01-01"),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticEntries, ...industryEntries, ...blogEntries];
}
