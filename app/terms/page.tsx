import type { Metadata } from "next";
import { LegalReviewBanner } from "@/components/layout/LegalReviewBanner";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and conditions for using the RDX Revenue Agency website and its services.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <LegalReviewBanner />

        <h1 className="mt-8 font-display text-3xl font-bold tracking-tight text-foreground">
          Terms &amp; Conditions
        </h1>
        <p className="mt-2 text-sm text-foreground/60">
          Last updated: January 1, 2026
        </p>

        <div className="mt-8 flex flex-col gap-8 text-base leading-relaxed text-foreground/80">
          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              1. Introduction and acceptance
            </h2>
            <p className="mt-2">
              These Terms &amp; Conditions govern your use of the{" "}
              {siteConfig.brandName} website. By accessing or using the
              website, you agree to be bound by these terms. If you do not
              agree, please do not use the website.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              2. About us
            </h2>
            <p className="mt-2">
              {siteConfig.brandName} ({siteConfig.brandFullForm}) provides B2B
              lead generation, prospect research, decision-maker
              identification, and cold email outreach services to businesses.
              These terms apply to your use of this website; any services are
              provided under a separate service agreement.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              3. Use of the website
            </h2>
            <p className="mt-2">You agree to:</p>
            <ul className="mt-2 ml-5 list-disc flex flex-col gap-1">
              <li>Use the website lawfully and for legitimate purposes.</li>
              <li>Provide accurate information when contacting us.</li>
            </ul>
            <p className="mt-2">You agree not to:</p>
            <ul className="mt-2 ml-5 list-disc flex flex-col gap-1">
              <li>Attempt to gain unauthorized access to the website or its systems.</li>
              <li>Interfere with the website&apos;s operation or security.</li>
              <li>Use the website to distribute unlawful or harmful content.</li>
              <li>Scrape, copy, or reproduce the website&apos;s content without permission.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              4. Services scope
            </h2>
            <p className="mt-2">
              Our services include B2B company and prospect research,
              decision-maker identification, lead database building, and
              personalized cold email outreach. The specific scope, deliverables,
              and terms of any engagement are defined in a separate service
              agreement or proposal, not on this website.
            </p>
            <p className="mt-2">
              We do not guarantee specific outcomes such as the number of leads,
              meetings, replies, or revenue. Any such terms, if applicable, are
              defined only in a signed service agreement.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              5. Client responsibilities
            </h2>
            <p className="mt-2">
              Clients are responsible for providing accurate information about
              their business, target market, and requirements, and for
              complying with all applicable laws in their own outreach and
              business activities.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              6. Intellectual property
            </h2>
            <p className="mt-2">
              All content on this website, including text, graphics, logos, and
              design, is the property of {siteConfig.brandName} or its
              licensors and is protected by applicable intellectual property
              laws. You may not reproduce or distribute this content without
              prior written permission.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              7. Third-party links
            </h2>
            <p className="mt-2">
              This website may contain links to third-party websites or
              platforms. We are not responsible for the content, policies, or
              practices of any third-party website.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              8. Limitation of liability
            </h2>
            <p className="mt-2">
              This website is provided on an &quot;as is&quot; and &quot;as
              available&quot; basis. To the fullest extent permitted by law,
              {siteConfig.brandName} shall not be liable for any indirect,
              incidental, or consequential damages arising from your use of the
              website.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              9. Changes to these terms
            </h2>
            <p className="mt-2">
              We may update these terms from time to time. Continued use of the
              website after changes constitutes acceptance of the updated
              terms.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              10. Governing law
            </h2>
            <p className="mt-2">
              These terms are governed by applicable law. Any disputes shall be
              subject to the jurisdiction of the applicable courts. This
              section should be reviewed by a qualified legal professional to
              confirm the correct governing law and jurisdiction for your
              business.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-foreground">
              11. Contact us
            </h2>
            <p className="mt-2">
              If you have questions about these terms, contact us at{" "}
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
