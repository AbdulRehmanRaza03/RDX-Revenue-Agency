import type { Metadata } from "next";
import { LegalReviewBanner } from "@/components/layout/LegalReviewBanner";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How RDX Revenue Agency collects, uses, and protects the information you provide. Clear, professional privacy information.",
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

        <div className="mt-8 flex flex-col gap-8 text-base leading-relaxed text-foreground/80">
          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              1. Introduction
            </h2>
            <p className="mt-2">
              {siteConfig.brandName} (&quot;we&quot;, &quot;us&quot;, or
              &quot;our&quot;) respects your privacy. This Privacy Policy
              explains what information we collect when you use our website,
              how we use it, and the choices you have.
            </p>
            <p className="mt-2">
              By using this website, you agree to the collection and use of
              information as described in this policy. If you do not agree,
              please do not use the website.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              2. Information we collect
            </h2>
            <p className="mt-2">
              We collect only the information you voluntarily provide through
              our contact and diagnostic forms, which may include:
            </p>
            <ul className="mt-2 ml-5 list-disc flex flex-col gap-1">
              <li>Your name.</li>
              <li>Your work email address.</li>
              <li>Your company name (optional).</li>
              <li>Your message or the details you choose to share.</li>
            </ul>
            <p className="mt-2">
              We do not collect sensitive personal information and do not
              require you to provide information beyond what is needed to
              respond to your inquiry.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              3. How we use your information
            </h2>
            <p className="mt-2">We use the information you provide to:</p>
            <ul className="mt-2 ml-5 list-disc flex flex-col gap-1">
              <li>Respond to your inquiries and requests.</li>
              <li>Coordinate a discovery call if you request one.</li>
              <li>Follow up on your expressed interest.</li>
              <li>Improve our services and website.</li>
            </ul>
            <p className="mt-2">
              We do not sell your personal information to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              4. How we store and protect your information
            </h2>
            <p className="mt-2">
              Information submitted through our forms is stored using our
              service providers&apos; secure infrastructure. We apply
              reasonable security measures to protect the information you
              provide. However, no method of transmission over the internet or
              electronic storage is completely secure, and we cannot guarantee
              absolute security.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              5. Third-party services
            </h2>
            <p className="mt-2">
              We may use third-party service providers to store form
              submissions and send notifications. These providers process
              information only as necessary to provide their services to us.
              We do not use advertising, tracking, or analytics cookies on this
              website at this time.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              6. Data retention
            </h2>
            <p className="mt-2">
              We retain the information you provide for a limited period
              consistent with our business purposes and any legal obligations,
              after which it is deleted. You may request deletion of your
              information at any time (see Section 7).
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              7. Your rights
            </h2>
            <p className="mt-2">
              Depending on your location, you may have the right to request
              access to, correction of, or deletion of your personal
              information. To make such a request, contact us at{" "}
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="text-accent underline"
              >
                {siteConfig.contactEmail}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              8. Children&apos;s privacy
            </h2>
            <p className="mt-2">
              Our website and services are not directed to children, and we do
              not knowingly collect personal information from children.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              9. Changes to this policy
            </h2>
            <p className="mt-2">
              We may update this Privacy Policy from time to time. The
              &quot;Last updated&quot; date at the top of this page will reflect
              the most recent changes.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              10. Contact us
            </h2>
            <p className="mt-2">
              If you have any questions about this Privacy Policy or how your
              information is handled, contact us at{" "}
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="text-accent underline"
              >
                {siteConfig.contactEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </section>
    </div>
  );
}
