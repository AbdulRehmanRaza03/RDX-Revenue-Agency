import { Suspense } from "react";
import { PublicOnly } from "@/components/layout/PublicOnly";
import { Tracker } from "@/components/analytics/Tracker";
import { VercelInsights } from "@/components/analytics/VercelInsights";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { defaultMetadata, organizationJsonLd, professionalServiceJsonLd } from "@/lib/seo";

/* Fonts are self-hosted (no build-time call to Google Fonts, no third-party
 * request for visitors). Archivo is a variable font with width + weight axes. */
const archivo = localFont({
  src: "./fonts/archivo-var.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-var.woff2",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = defaultMetadata;

export const viewport: Viewport = {
  themeColor: "#080b11",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {/* Structured data (JSON-LD) for SEO rich snippets */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(professionalServiceJsonLd),
          }}
        />
        <PublicOnly>
          <Navbar />
        </PublicOnly>
        <main id="main" className="flex-1">
          {children}
        </main>
        <PublicOnly>
          <Footer />
        </PublicOnly>
        <Suspense fallback={null}>
          <Tracker />
          <VercelInsights />
        </Suspense>
      </body>
    </html>
  );
}
