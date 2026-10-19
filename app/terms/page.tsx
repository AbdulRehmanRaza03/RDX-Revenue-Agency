import type { Metadata } from "next";
import { LegalReviewBanner } from "@/components/layout/LegalReviewBanner";

export const metadata: Metadata = {
  title: "Terms",
  description: "Draft terms of service for RDX Revenue Agency.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <LegalReviewBanner />

        <h1 className="mt-8 font-display text-3xl font-bold tracking-tight text-foreground">
          Terms of Service
        </h1>
        <p className="mt-2 text-sm text-foreground/60">
          Last updated: January 1, 2026
        </p>

        <div className="mt-8 flex flex-col gap-6 text-base leading-relaxed text-foreground/80">
          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">
              Overview
            </h2>
            <p className="mt-2">
              These terms govern your use of this website. By using the
              website, you agree to these terms. If you do not agree, please do
              not use the website.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">
              Use of the website
            </h2>
            <p className="mt-2">
              You agree to use the website lawfully and to provide accurate
              information when contacting us. You may not attempt to interfere
              with the website&apos;s operation or access it in an unauthorized
              manner.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">
              Limitation of liability
            </h2>
            <p className="mt-2">
              This website is provided on an &quot;as is&quot; basis without
              warranties of any kind. To the extent permitted by law, we are not
              liable for indirect or consequential damages arising from your
              use of the website.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">
              Changes to these terms
            </h2>
            <p className="mt-2">
              We may update these terms from time to time. Continued use of the
              website after changes constitutes acceptance of the updated
              terms.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
