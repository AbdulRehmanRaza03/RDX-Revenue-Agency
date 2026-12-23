import type { Metadata } from "next";
import { OptOutForm } from "@/components/contact/OptOutForm";
import { legalConfig } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Opt-Out & Data Requests",
  description:
    "Request to stop receiving outreach from RDX Revenue Agency, or request access to or deletion of your personal data.",
  alternates: { canonical: "/opt-out" },
  robots: { index: false, follow: true },
};

export default function OptOutPage() {
  return (
    <div className="bg-background">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Opt out &amp; data requests
        </h1>
        <p className="mt-4 text-base leading-relaxed text-foreground/70">
          Use the form below to stop receiving outreach from {legalConfig.entityName}{" "}
          or to request access to or deletion of your personal data. You may
          also email us directly at{" "}
          <a href={`mailto:${legalConfig.contactEmail}`} className="text-accent underline">
            {legalConfig.contactEmail}
          </a>
          .
        </p>

        <div className="mt-8 rounded-xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark">
          <OptOutForm />
        </div>

        <p className="mt-6 text-sm text-foreground/60">
          Opt-out requests are honored promptly and added to our suppression
          lists. We respond to access and deletion requests within 5 business
          days (and always within statutory timelines).
        </p>
      </div>
    </div>
  );
}
