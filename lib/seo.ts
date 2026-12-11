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
    default: "B2B Lead Generation & Cold Email Agency for SaaS & IT | RDX Revenue Agency",
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "B2B lead generation & cold email agency for SaaS and IT. Research-led ICP targeting, verified prospect data, and appointment setting. Book your free strategy call.",
  authors: [{ name: siteConfig.brandName }],
  creator: siteConfig.brandName,
  alternates: {
    canonical: "/",
    languages: {
      "en-US": `${siteUrl}/`,
      "en-GB": `${siteUrl}/`,
      "x-default": `${siteUrl}/`,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: siteConfig.brandName,
    title: "B2B Lead Generation & Cold Email Agency for SaaS & IT",
    description:
      "Research-led B2B lead generation and cold email outreach for SaaS and IT companies. Verified prospect data, personalized campaigns, and appointment setting.",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "B2B Lead Generation & Cold Email Agency for SaaS & IT",
    description:
      "Research-led B2B lead generation and cold email outreach for SaaS and IT companies. Verified prospect data, personalized campaigns, and appointment setting.",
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
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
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
  logo: `${siteUrl}/icon.png`,
  slogan: siteConfig.tagline,
  description:
    "B2B lead generation and prospect research agency offering ICP research, decision-maker identification, verified contact data, personalized cold email outreach, and honest reporting.",
  email: siteConfig.emails.info,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: siteConfig.emails.sales,
    areaServed: ["US", "GB"],
  },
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
  "@id": `${siteUrl}/#professionalservice`,
  name: siteConfig.brandName,
  url: siteUrl,
  logo: `${siteUrl}/icon.png`,
  description:
    "B2B lead generation and cold email outreach agency. ICP research, decision-maker identification, verified contact data, personalized campaigns, and honest reporting.",
  areaServed: [
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "United Kingdom" },
  ],
  priceRange: "$$",
  email: siteConfig.emails.info,
  sameAs: [
    siteConfig.social.linkedin,
    siteConfig.social.twitter,
    siteConfig.social.instagram,
  ],
};
