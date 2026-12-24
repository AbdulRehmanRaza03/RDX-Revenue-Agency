import type { MetadataRoute } from "next";
import { baseUrl } from "@/lib/seo";
import { blogPosts } from "@/lib/blog";
import { industries } from "@/lib/industries";
import { caseStudies } from "@/lib/social-proof";

/**
 * Sitemap — lists all public, indexable routes.
 * Includes services, case studies, industries, blog guides, and verified reviews.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = new Date();

  const staticRoutes = [
    { path: "", priority: 1.0 },
    { path: "/services", priority: 0.9 },
    { path: "/services/b2b-lead-generation", priority: 0.8 },
    { path: "/services/b2b-prospect-research", priority: 0.8 },
    { path: "/services/decision-maker-research", priority: 0.8 },
    { path: "/services/lead-database-building", priority: 0.8 },
    { path: "/services/cold-email-outreach", priority: 0.8 },
    { path: "/services/monitoring-reporting", priority: 0.8 },
    { path: "/services/appointment-setting", priority: 0.8 },
    { path: "/services/sdr-outsourcing", priority: 0.8 },
    { path: "/pricing", priority: 0.8 },
    { path: "/results", priority: 0.8 },
    { path: "/roi-calculator", priority: 0.8 },
    { path: "/usa", priority: 0.8 },
    { path: "/uk", priority: 0.8 },
    { path: "/team", priority: 0.6 },
    { path: "/why-rdx", priority: 0.6 },
    { path: "/industries", priority: 0.7 },
    { path: "/process", priority: 0.6 },
    { path: "/about", priority: 0.6 },
    { path: "/founder", priority: 0.7 },
    { path: "/blog", priority: 0.8 },
    { path: "/contact", priority: 0.8 },
    { path: "/growth-audit", priority: 0.9 },
    { path: "/acceptable-use-and-anti-spam", priority: 0.4 },
    { path: "/testimonials", priority: 0.6 },
    { path: "/portfolio", priority: 0.8 },
    // Other legal pages are noindex.
    ...(caseStudies.some((c) => c.approved && c.nameUseConsent) ? [{ path: "/case-studies", priority: 0.7 }] : []),
  ];

  const staticEntries = staticRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: currentDate,
    changeFrequency: "weekly" as const,
    priority: route.priority,
  }));

  const blogEntries = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const industryEntries = industries.map((industry) => ({
    url: `${baseUrl}/industries/${industry.slug}`,
    lastModified: currentDate,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const caseStudyEntries = caseStudies
    .filter((cs) => cs.approved && cs.nameUseConsent)
    .map((cs) => ({
      url: `${baseUrl}/case-studies/${cs.slug}`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  return [...staticEntries, ...industryEntries, ...caseStudyEntries, ...blogEntries];
}
