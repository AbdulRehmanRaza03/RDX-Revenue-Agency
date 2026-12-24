"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

/**
 * Vercel Web Analytics, loaded from Vercel's own
 * first-party paths (no cookies, no third-party trackers). Only runs on the
 * live Vercel deployment and never on admin pages.
 */
export function VercelInsights() {
  const pathname = usePathname();
  if (process.env.NODE_ENV !== "production" || pathname?.startsWith("/admin")) return null;
  return (
    <>
      <Script id="va-init" strategy="afterInteractive">
        {"window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};"}
      </Script>
      <Script src="/_vercel/insights/script.js" strategy="lazyOnload" />
    </>
  );
}
