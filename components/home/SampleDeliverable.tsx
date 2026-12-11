"use client";

import * as React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Database,
  Mail,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Lock,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const sampleLeads = [
  {
    company: "CloudScale Systems (Anonymized)",
    industry: "B2B SaaS · 120 Employees",
    role: "VP of Revenue Operations",
    email: "v.ops@[company].io",
    status: "SMTP Verified ✓",
    trigger: "Hiring 3 Account Executives",
  },
  {
    company: "NorthBridge IT Group (Anonymized)",
    industry: "IT Services · 85 Employees",
    role: "Managing Director",
    email: "m.director@[company].com",
    status: "SMTP Verified ✓",
    trigger: "Expanded Cloud Security Practice",
  },
  {
    company: "MetricFlow Labs (Anonymized)",
    industry: "Data SaaS · 60 Employees",
    role: "Head of Growth",
    email: "growth@[company].co",
    status: "SMTP Verified ✓",
    trigger: "Series A · HubSpot + Snowflake",
  },
];

export function SampleDeliverable() {
  const [activeTab, setActiveTab] = React.useState<"database" | "email">("database");

  return (
    <section className="relative overflow-hidden border-y border-border-light bg-surface-light py-20 dark:border-border-dark dark:bg-surface-dark/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-accent">
                <Sparkles className="h-3.5 w-3.5" />
                Live Deliverable Preview
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                See What You Actually Receive
              </h2>
              <p className="mt-3 text-base leading-relaxed text-foreground/75">
                Instead of generic stock promises, inspect an anonymized sample of
                our verified B2B prospect data and research-backed cold email
                copy.
              </p>
            </div>

            {/* Interactive Tab Switcher */}
            <div
              role="tablist"
              aria-label="Deliverable preview tabs"
              className="inline-flex rounded-xl border border-border-light bg-background p-1 shadow-xs dark:border-border-dark"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "database"}
                onClick={() => setActiveTab("database")}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "database"
                    ? "bg-accent text-white shadow-sm"
                    : "text-foreground/70 hover:text-foreground"
                }`}
              >
                <Database className="h-3.5 w-3.5" />
                <span>Sample Prospect Sheet</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "email"}
                onClick={() => setActiveTab("email")}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "email"
                    ? "bg-accent text-white shadow-sm"
                    : "text-foreground/70 hover:text-foreground"
                }`}
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Cold Email Blueprint</span>
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 overflow-hidden rounded-3xl border border-border-light bg-background shadow-xl dark:border-border-dark">
            {/* Mock Browser / App Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-light bg-surface-light px-5 py-3.5 dark:border-border-dark dark:bg-surface-dark">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 font-mono text-xs text-foreground/60">
                  {activeTab === "database"
                    ? "rdx-icp-prospect-deliverable-sample.csv"
                    : "rdx-sequence-step-01-preview.eml"}
                </span>
              </div>
              <div className="flex items-center gap-3 text-[11px] font-semibold text-success">
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  SPF / DKIM / DMARC Aligned
                </span>
              </div>
            </div>

            {activeTab === "database" ? (
              <div className="overflow-x-auto p-4 sm:p-6">
                <table className="w-full min-w-[640px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-border-light text-[11px] font-bold uppercase tracking-wider text-foreground/55 dark:border-border-dark">
                      <th className="pb-3 pr-4">Target Account</th>
                      <th className="pb-3 pr-4">Decision-Maker</th>
                      <th className="pb-3 pr-4">Verified Inbox</th>
                      <th className="pb-3">Buying Signal / Context</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-light/70 dark:divide-border-dark/70">
                    {sampleLeads.map((row) => (
                      <tr key={row.company} className="hover:bg-surface-light/60 dark:hover:bg-surface-dark/40">
                        <td className="py-4 pr-4">
                          <p className="font-semibold text-foreground">{row.company}</p>
                          <p className="text-[11px] text-foreground/55">{row.industry}</p>
                        </td>
                        <td className="py-4 pr-4 font-medium text-foreground/85">
                          {row.role}
                        </td>
                        <td className="py-4 pr-4">
                          <div className="flex flex-col gap-1">
                            <span className="font-mono text-[11px] text-foreground/80">
                              {row.email}
                            </span>
                            <span className="inline-flex w-fit items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-bold text-success">
                              <CheckCircle2 className="h-3 w-3" />
                              {row.status}
                            </span>
                          </div>
                        </td>
                        <td className="py-4">
                          <span className="rounded-lg border border-accent/20 bg-accent/5 px-2.5 py-1 text-[11px] font-medium text-accent">
                            {row.trigger}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border-light pt-4 text-xs text-foreground/60 dark:border-border-dark">
                  <span className="inline-flex items-center gap-1.5">
                    <Lock className="h-3.5 w-3.5 text-accent" />
                    Illustrative anonymized format. Client deliverables contain 300–1,000+ researched records per cycle.
                  </span>
                  <Link
                    href="/pricing"
                    className="inline-flex items-center gap-1 font-bold text-accent hover:underline"
                  >
                    Compare Package Volumes
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="p-6 sm:p-8">
                <div className="grid gap-6 lg:grid-cols-12">
                  <div className="rounded-2xl border border-border-light bg-surface-light p-5 font-sans text-sm leading-relaxed text-foreground/85 dark:border-border-dark dark:bg-surface-dark lg:col-span-8">
                    <div className="border-b border-border-light pb-3 text-xs text-foreground/60 dark:border-border-dark">
                      <p>
                        <strong className="text-foreground">Subject:</strong> quick question on CloudScale&apos;s AE hiring
                      </p>
                      <p className="mt-1">
                        <strong className="text-foreground">From:</strong> [Client Name] &lt;[authorized-secondary-domain]&gt;
                      </p>
                    </div>
                    <div className="mt-4 space-y-3 text-xs sm:text-sm">
                      <p>Hi [First Name],</p>
                      <p>
                        Noticed CloudScale is adding 3 new Account Executives this
                        quarter — usually that puts extra pressure on your SDR
                        team to keep everyone&apos;s calendar full with qualified
                        mid-market demos.
                      </p>
                      <p>
                        We help B2B SaaS teams build clean, SMTP-verified
                        decision-maker lists and run low-volume, personalized
                        outbound from isolated domains so your reps spend time
                        closing instead of researching.
                      </p>
                      <p>
                        Open to seeing how a 30-day pilot maps out your target
                        accounts?
                      </p>
                      <p className="text-foreground/60">
                        Best,
                        <br />
                        [Your Name]
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-4 rounded-2xl border border-accent/25 bg-accent/5 p-5 lg:col-span-4">
                    <div>
                      <h3 className="font-display text-sm font-bold text-foreground">
                        Why This Structure Works
                      </h3>
                      <ul className="mt-3 space-y-2.5 text-xs text-foreground/80">
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
                          <span><strong>Trigger-first opener:</strong> Proves real research in the first sentence.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
                          <span><strong>Plain-text format:</strong> Zero tracking pixels or heavy HTML that trigger spam filters.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
                          <span><strong>Low-friction CTA:</strong> Asks for interest rather than demanding a 30-minute slot cold.</span>
                        </li>
                      </ul>
                    </div>

                    <Link
                      href="/contact?plan=pilot"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-accent-hover"
                    >
                      Start Your 30-Day Pilot
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
