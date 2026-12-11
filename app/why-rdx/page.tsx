import type { Metadata } from "next";
import Image from "next/image";
import { whyChooseRdX } from "@/lib/social-proof";
import { images } from "@/lib/images";
import { Reveal } from "@/components/ui/reveal";
import { CtaButtons } from "@/components/ui/cta-buttons";
import { Check, X } from "lucide-react";

export const metadata: Metadata = {
  title: "Why Choose RDX for B2B Lead Generation | RDX Revenue Agency",
  description:
    "Why choose RDX Revenue Agency for B2B lead generation: research-first outreach, decision-maker precision, and honest reporting.",
  alternates: { canonical: "/why-rdx" },
};

export default function WhyRdxPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                Strategic Differentiation
              </span>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Why RDX Revenue Agency
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-foreground/75">
                We are not a generic marketing agency that sells vanity clicks or blasts scraped lists. We engineer structured, research-backed outbound acquisition engines tailored to technology companies and B2B providers.
              </p>
              <div className="mt-8 flex items-center gap-6 text-sm text-foreground/70">
                <div>
                  <p className="font-display text-2xl font-bold text-accent">Verified</p>
                  <p className="text-xs">Contact data</p>
                </div>
                <div className="h-8 w-px bg-border-light dark:bg-border-dark" />
                <div>
                  <p className="font-display text-2xl font-bold text-accent">Dedicated</p>
                  <p className="text-xs">Sending domains</p>
                </div>
                <div className="h-8 w-px bg-border-light dark:bg-border-dark" />
                <div>
                  <p className="font-display text-2xl font-bold text-accent">Zero</p>
                  <p className="text-xs">Lock-in contracts</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-2xl border border-border-light shadow-md dark:border-border-dark">
              <Image
                src={images.strategy}
                alt="RDX Strategy and Outbound Execution"
                width={1600}
                height={1067}
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </Reveal>
        </div>

        {/* 4 Pillars Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {whyChooseRdX.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              <div className="flex h-full gap-4 rounded-xl border border-border-light bg-surface-light p-6 transition-all hover:border-accent/40 hover:shadow-md dark:border-border-dark dark:bg-surface-dark">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/10 font-display text-lg font-bold text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-foreground">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Side-by-Side Comparison Table */}
        <Reveal delay={0.1}>
          <div className="mt-16 overflow-hidden rounded-2xl border border-border-light bg-surface-light dark:border-border-dark dark:bg-surface-dark">
            <div className="border-b border-border-light p-6 dark:border-border-dark">
              <h3 className="font-display text-xl font-bold text-foreground">
                RDX Revenue Agency vs Generic Outbound Agencies
              </h3>
              <p className="mt-1 text-sm text-foreground/70">
                How our methodology protects your brand reputation while generating real pipeline.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border-light bg-background/50 dark:border-border-dark">
                    <th className="p-4 font-semibold text-foreground">Outbound Metric / Approach</th>
                    <th className="p-4 font-semibold text-accent">RDX Revenue Agency</th>
                    <th className="p-4 font-semibold text-foreground/60">Typical Bulk Agency</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-light dark:divide-border-dark">
                  <tr>
                    <td className="p-4 font-medium text-foreground">Data Verification</td>
                    <td className="p-4 text-foreground/90 flex items-center gap-2">
                      <Check className="h-4 w-4 text-success" /> Multi-step MX &amp; SMTP ping verification
                    </td>
                    <td className="p-4 text-foreground/60 flex items-center gap-2">
                      <X className="h-4 w-4 text-warning" /> Scraped unchecked lists with high bounce
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-foreground">Email Deliverability</td>
                    <td className="p-4 text-foreground/90 flex items-center gap-2">
                      <Check className="h-4 w-4 text-success" /> Dedicated secondary domains + SPF/DKIM/DMARC
                    </td>
                    <td className="p-4 text-foreground/60 flex items-center gap-2">
                      <X className="h-4 w-4 text-warning" /> Blasts from primary domains risking blacklists
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-foreground">Personalization Depth</td>
                    <td className="p-4 text-foreground/90 flex items-center gap-2">
                      <Check className="h-4 w-4 text-success" /> Company triggers, role challenges &amp; tech stack
                    </td>
                    <td className="p-4 text-foreground/60 flex items-center gap-2">
                      <X className="h-4 w-4 text-warning" /> Generic &quot;Hey [First_Name]&quot; copy templates
                    </td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-foreground">Commitment Terms</td>
                    <td className="p-4 text-foreground/90 flex items-center gap-2">
                      <Check className="h-4 w-4 text-success" /> 30-day proof-of-concept pilot first
                    </td>
                    <td className="p-4 text-foreground/60 flex items-center gap-2">
                      <X className="h-4 w-4 text-warning" /> Enforces 3–6 month upfront lock-in
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-12">
            <CtaButtons align="left" />
          </div>
        </Reveal>
      </section>
    </div>
  );
}
