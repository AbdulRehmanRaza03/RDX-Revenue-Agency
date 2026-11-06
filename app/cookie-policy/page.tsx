import type { Metadata } from "next";
import { LegalReviewBanner } from "@/components/layout/LegalReviewBanner";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How RDX Revenue Agency uses cookies and how you can manage them.",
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

        <div className="mt-8 flex flex-col gap-8 text-base leading-relaxed text-foreground/80">
          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              1. What are cookies?
            </h2>
            <p className="mt-2">
              Cookies are small text files placed on your device when you visit
              a website. They help websites remember information about your
              visit, such as preferences and settings.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              2. How we use cookies
            </h2>
            <p className="mt-2">
              At this time, our website does not use non-essential analytics,
              advertising, or marketing cookies. We do not use third-party
              tracking cookies. Any cookies used are limited to those strictly
              necessary for basic website functionality.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              3. Essential cookies
            </h2>
            <p className="mt-2">
              Essential cookies are required for the website to function
              properly (for example, maintaining basic session state). They
              cannot be disabled through our website. We do not currently rely
              on essential cookies for any functionality beyond the basics of
              the platform we host on.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              4. Analytics, functional, and advertising cookies
            </h2>
            <p className="mt-2">
              We do not currently implement analytics, functional, advertising,
              or third-party marketing cookies. If we add these in the future,
              we will update this policy and provide an appropriate consent
              mechanism before they are activated.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              5. Managing cookies
            </h2>
            <p className="mt-2">
              You can control and delete cookies through your browser settings.
              Most browsers allow you to block or delete cookies. Disabling
              essential cookies may affect the functionality of this or other
              websites you visit.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              6. Changes to this policy
            </h2>
            <p className="mt-2">
              We may update this Cookie Policy from time to time. The current
              version will always be available on this page.
            </p>
          </section>
        </div>
      </section>
    </div>
  );
}
