import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { CtaButtons } from "@/components/ui/cta-buttons";

export const metadata: Metadata = {
  title: "B2B Lead Generation Agency USA | RDX Revenue Agency",
  description:
    "B2B lead generation and appointment setting for SaaS and IT companies in the United States. Research-led outbound, verified data, and bookable meetings.",
  alternates: { canonical: "/usa" },
};

const points = [
  "US-based decision-maker research across SaaS, IT services, and technology",
  "Compliance-aware outreach aligned with CAN-SPAM and US data rules",
  "Verified business emails for US companies of every size",
  "Appointment setting with US founders, VPs, and revenue leaders",
];

export default function UsaPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          B2B Lead Generation in the United States
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-foreground/70">
          The US is one of the largest and most competitive B2B software markets
          in the world. Breaking through the noise requires more than a big
          contact list — it requires relevant, verified prospects and outreach
          that respects how American B2B buyers actually evaluate vendors.
        </p>

        <p className="mt-4 text-base leading-relaxed text-foreground/75">
          RDX Revenue Agency builds outbound pipelines for SaaS and IT companies
          selling into the United States. We take a research-first approach:
          define your ideal customer profile, map the accounts and
          decision-makers that fit it, verify their contact data, and run
          personalized cold email and LinkedIn outreach that starts real
          conversations. The goal is not to send thousands of messages — it is
          to book qualified meetings with people who can actually buy.
        </p>

        <h2 className="mt-10 font-display text-2xl font-bold text-foreground">
          Why outbound works differently in the US
        </h2>
        <p className="mt-3 text-base leading-relaxed text-foreground/75">
          American B2B buyers receive more outbound messages than almost any
          other market. Their inboxes are crowded, their LinkedIn feeds are
          full, and their tolerance for generic pitches is close to zero. That
          means deliverability and relevance are not optional — they are the
          whole game. We protect deliverability with dedicated sending domains,
          proper SPF, DKIM, and DMARC authentication, and disciplined sending
          volume. We earn relevance by researching each account before we ever
          write a first line.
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
          Who we help
        </h2>
        <p className="mt-3 text-base leading-relaxed text-foreground/75">
          We work with B2B SaaS companies, IT and software service providers,
          and technology businesses that want a predictable pipeline of
          qualified meetings with US buyers. Whether you are a seed-stage
          startup looking for your first outbound motion or a scaling company
          that needs to reach mid-market and enterprise accounts, the process
          is the same: research first, verify second, personalize third, and
          report honestly every week.
        </p>
        <p className="mt-4 text-base leading-relaxed text-foreground/75">
          If you are unsure whether outbound is the right motion for your US
          expansion, start with a free strategy call. We will review your ICP,
          your current deliverability setup, and your target accounts, and give
          you an honest read on where outbound can move the needle.
        </p>

        <div className="mt-10">
          <CtaButtons align="left" />
        </div>
        <p className="mt-6 text-sm text-foreground/60">
          Serving clients globally as a partner to SaaS and IT businesses.
          Learn more about our <Link href="/services" className="text-accent underline">B2B lead generation services</Link> or explore our{" "}
          <Link href="/services/appointment-setting" className="text-accent underline">appointment setting</Link> offering.
        </p>
      </section>
    </div>
  );
}
