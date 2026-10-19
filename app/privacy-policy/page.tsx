import type { Metadata } from "next";
import { LegalReviewBanner } from "@/components/layout/LegalReviewBanner";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Draft privacy policy for RDX Revenue Agency.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <LegalReviewBanner />

        <h1 className="mt-8 font-display text-3xl font-bold tracking-tight text-foreground">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-foreground/60">
          Last updated: January 1, 2026
        </p>

        <div className="mt-8 flex flex-col gap-6 text-base leading-relaxed text-foreground/80">
          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">
              Information we collect
            </h2>
            <p className="mt-2">
              We collect the information you provide through our forms,
              including your name, work email address, company name (if
              provided), and any message you choose to share. We collect only
              what is needed to respond to your inquiry.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">
              How we use your information
            </h2>
            <p className="mt-2">
              We use your information to respond to your inquiries, coordinate
              a discovery call if requested, and follow up on your expressed
              interest. We do not sell your personal information.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">
              Data retention
            </h2>
            <p className="mt-2">
              We retain contact information for a limited period consistent
              with our business purposes and legal obligations, after which it
              is deleted.
            </p>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">
              Your choices
            </h2>
            <p className="mt-2">
              You may request access to, correction of, or deletion of your
              information by contacting us at the address listed on our
              contact page.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
