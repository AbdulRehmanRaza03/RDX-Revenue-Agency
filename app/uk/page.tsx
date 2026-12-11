import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { CtaButtons } from "@/components/ui/cta-buttons";

export const metadata: Metadata = {
  title: "B2B Lead Generation Agency UK | RDX Revenue Agency",
  description:
    "B2B lead generation and appointment setting for SaaS and IT companies in the United Kingdom. Research-led outbound, verified data, and booked meetings.",
  alternates: { canonical: "/uk" },
};

const points = [
  "UK business and decision-maker research across SaaS and IT",
  "Compliance-aware outreach aligned with UK GDPR and PECR",
  "Verified business emails for UK companies of every size",
  "Appointment setting with UK founders, directors, and revenue leaders",
];

export default function UkPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          B2B Lead Generation in the United Kingdom
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-foreground/70">
          The UK is a mature, relationship-driven B2B market where buyers expect
          relevance and respect the moment you reach out. Half-hearted,
          spray-and-pray outreach burns domains and reputations fast — and the
          rules around data use are strict.
        </p>

        <p className="mt-4 text-base leading-relaxed text-foreground/75">
          RDX Revenue Agency builds research-led outbound pipelines for SaaS and
          IT companies selling into the United Kingdom. We define your ideal
          customer profile, identify the accounts and decision-makers that
          matter, verify contact data, and run personalized cold email and
          LinkedIn outreach that complies with UK GDPR and PECR. Every campaign
          is built to start genuine conversations — and to respect the
          recipient&apos;s right to opt out.
        </p>

        <h2 className="mt-10 font-display text-2xl font-bold text-foreground">
          Compliance you can trust
        </h2>
        <p className="mt-3 text-base leading-relaxed text-foreground/75">
          UK outbound sits under a specific set of rules: UK GDPR for data
          handling and the Privacy and Electronic Communications Regulations
          (PECR) for electronic marketing. We build compliance into the process
          — lawful bases for contacting business prospects, honest subject
          lines, an identifiable sender, a clear physical-address footer, and a
          simple, fast opt-out that is always honored. We avoid the practices
          that get domains blacklisted and brands reported.
        </p>

        <ul className="mt-6 flex flex-col gap-3">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-3 text-foreground/80">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" />
              <span>{p}</span>
            </li>
          ))}
        </ul>

        <h2 className="mt-10 font-display text-2xl font-bold text-foreground">
          A market that rewards precision
        </h2>
        <p className="mt-3 text-base leading-relaxed text-foreground/75">
          UK buyers are often smaller in number than their US counterparts and
          more deliberate in their evaluation. That makes list quality and
          message relevance the difference between a booked meeting and a
          deleted email. We focus on finding the right decision-maker — the
          founder, director, or head of department who owns the problem — and
          writing a first line that proves we have done the research.
        </p>
        <p className="mt-4 text-base leading-relaxed text-foreground/75">
          Delivery is protected with dedicated secondary sending domains,
          gradual warmup, and disciplined volume, so your main domain and your
          team&apos;s day-to-day email stay clean. You see the real numbers every
          week: what was delivered, who replied, and how many meetings were
          booked.
        </p>

        <div className="mt-10">
          <CtaButtons align="left" />
        </div>
        <p className="mt-6 text-sm text-foreground/60">
          Partnering with SaaS and IT businesses selling into the UK and beyond.
          Explore our <Link href="/services" className="text-accent underline">B2B lead generation services</Link> or{" "}
          <Link href="/services/sdr-outsourcing" className="text-accent underline">SDR outsourcing</Link> options.
        </p>
      </section>
    </div>
  );
}
