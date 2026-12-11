import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";

/**
 * Centralized SEO configuration (Section 10.5 / PROMPT-P7).
 * Shared metadata, Open Graph, Twitter, and structured data used across pages.
 */

const siteUrl = siteConfig.siteUrl;

export const baseUrl = siteUrl;

/** Standard Open Graph / Twitter image.
 * Uses the brand logo as a safe fallback. Replace with a dedicated
 * 1200x630 `public/og-image.png` for optimal social sharing.
 */
export const defaultOgImage = {
  url: `${siteUrl}/og-image.jpg`,
  width: 1200,
  height: 675,
  alt: siteConfig.tagline,
};

/** Default metadata applied site-wide. Pages override title/description. */
export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteConfig.brandName} — ${siteConfig.tagline}`,
    template: `%s — ${siteConfig.brandName}`,
  },
  description:
    "B2B cold email lead generation and outbound agency. ICP research, verified contact data, personalized outreach, and honest reporting.",
  keywords: [
    "B2B lead generation",
    "cold email outreach",
    "outbound sales",
    "ICP research",
    "email verification",
    "B2B SaaS",
  ],
  authors: [{ name: siteConfig.brandName }],
  creator: siteConfig.brandName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: siteConfig.brandName,
    title: `${siteConfig.brandName} — ${siteConfig.tagline}`,
    description:
      "B2B cold email lead generation and outbound agency built on research, verified data, and honest reporting.",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brandName} — ${siteConfig.tagline}`,
    description:
      "B2B cold email lead generation and outbound agency built on research, verified data, and honest reporting.",
    images: [defaultOgImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/logo.jpeg",
    apple: "/logo.jpeg",
  },
};

/** Organization structured data (JSON-LD). */
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: siteConfig.brandName,
  alternateName: siteConfig.brandFullForm,
  url: siteUrl,
  slogan: siteConfig.tagline,
  description:
    "B2B lead generation and prospect research agency offering ICP research, decision-maker identification, verified contact data, personalized cold email outreach, and honest reporting.",
  email: siteConfig.contactEmail,
  founder: {
    "@type": "Person",
    name: "Abdul Rehman Raza",
    url: `${siteUrl}/founder`,
  },
  sameAs: [
    siteConfig.social.linkedin,
    siteConfig.social.twitter,
    siteConfig.social.instagram,
  ],
};

/** ProfessionalService structured data for service-rich snippets. */
export const professionalServiceJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.brandName,
  url: siteUrl,
  description:
    "B2B lead generation and cold email outreach agency. ICP research, decision-maker identification, verified contact data, personalized campaigns, and honest reporting.",
  areaServed: siteConfig.targetMarkets,
  priceRange: "$$",
  email: siteConfig.contactEmail,
  sameAs: [
    siteConfig.social.linkedin,
    siteConfig.social.twitter,
    siteConfig.social.instagram,
  ],
};
