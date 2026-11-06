import type { Metadata } from "next";
import { LegalReviewBanner } from "@/components/layout/LegalReviewBanner";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Cookie policy for RDX Revenue Agency.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <LegalReviewBanner />
        <h1 className="mt-8 font-display text-3xl font-bold tracking-tight text-foreground">
          Cookie Policy
        </h1>
        <p className="mt-2 text-sm text-foreground/60">Last updated: January 1, 2026</p>

        <div className="mt-8 flex flex-col gap-6 text-base leading-relaxed text-foreground/80">
          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">What cookies we use</h2>
            <p className="mt-2">
              We use only essential cookies and anonymous analytics where
              applicable. We do not use advertising cookies or third-party
              tracking without your consent.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">Managing cookies</h2>
            <p className="mt-2">
              You can manage or disable cookies through your browser settings.
              Essential cookies are required for basic website functionality.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
