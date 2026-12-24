"use client";

import * as React from "react";
import Link from "next/link";
import { BadgeCheck, Database, Mail, Reply, Star } from "lucide-react";

/**
 * "See what you actually receive" — the two things a client gets each cycle,
 * shown the way they open on screen: a prospect spreadsheet and the first
 * email of a sequence in an inbox. Company names, people and addresses are
 * placeholders so no real prospect data is shown.
 */

const rows = [
  {
    company: "SaaS company A",
    industry: "B2B SaaS",
    size: "120",
    location: "Austin, US",
    role: "VP of Revenue Operations",
    email: "v••••@company-a.io",
    signal: "Hiring 3 Account Executives",
  },
  {
    company: "IT services firm B",
    industry: "IT services",
    size: "85",
    location: "Manchester, UK",
    role: "Managing Director",
    email: "m••••@company-b.co.uk",
    signal: "New cloud security practice",
  },
  {
    company: "Data SaaS company C",
    industry: "Data SaaS",
    size: "60",
    location: "Dubai, UAE",
    role: "Head of Growth",
    email: "g••••@company-c.com",
    signal: "Series A, uses HubSpot",
  },
  {
    company: "Dev agency D",
    industry: "Software development",
    size: "40",
    location: "Denver, US",
    role: "Founder & CEO",
    email: "f••••@company-d.dev",
    signal: "Launched a new AI service",
  },
  {
    company: "Consultancy E",
    industry: "IT consulting",
    size: "150",
    location: "London, UK",
    role: "Head of Technology",
    email: "h••••@company-e.com",
    signal: "Opened a second office",
  },
];

const columns = ["Company", "Industry", "Staff", "Location", "Decision-maker", "Verified email", "Buying signal"];

export function SampleDeliverable() {
  const [tab, setTab] = React.useState<"sheet" | "email">("sheet");

  const onTabKey = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const next = tab === "sheet" ? "email" : "sheet";
    setTab(next);
    document.getElementById(`tab-${next}`)?.focus();
  };

  const tabClass = (active: boolean) =>
    `inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-[15px] font-semibold transition-colors ${
      active ? "bg-ink text-white" : "text-foreground/70 hover:text-foreground"
    }`;

  return (
    <section aria-labelledby="deliverable-heading" className="bg-paper py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2
              id="deliverable-heading"
              className="font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-foreground sm:text-5xl"
            >
              See what you actually receive.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-foreground/70 sm:text-xl">
              A verified prospect sheet and personalized emails, delivered
              every cycle. This preview uses placeholder companies and masked
              contact details.
            </p>
          </div>

          <div role="tablist" aria-label="Deliverable preview" className="inline-flex self-start rounded-xl border border-border-light bg-white p-1.5 lg:self-auto">
            <button
              type="button"
              role="tab"
              id="tab-sheet"
              aria-controls="panel-deliverable"
              aria-selected={tab === "sheet"}
              tabIndex={tab === "sheet" ? 0 : -1}
              onKeyDown={onTabKey}
              onClick={() => setTab("sheet")}
              className={tabClass(tab === "sheet")}
            >
              <Database className="h-4 w-4" aria-hidden="true" />
              Prospect sheet
            </button>
            <button
              type="button"
              role="tab"
              id="tab-email"
              aria-controls="panel-deliverable"
              aria-selected={tab === "email"}
              tabIndex={tab === "email" ? 0 : -1}
              onKeyDown={onTabKey}
              onClick={() => setTab("email")}
              className={tabClass(tab === "email")}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              First email
            </button>
          </div>
        </div>

        <div
          id="panel-deliverable"
          role="tabpanel"
          aria-labelledby={`tab-${tab}`}
          className="mt-12 overflow-hidden rounded-2xl border border-border-light bg-white shadow-[0_40px_80px_-40px_rgb(8_11_17/0.35)]"
        >
          {tab === "sheet" ? <Sheet /> : <EmailPreview />}
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {[
            ["Hand-verified", "Every title and email checked before delivery — no scraped lists."],
            ["Buying signals", "Each prospect comes with a reason to write to them now."],
            ["Ready for your CRM", "Delivered as a clean sheet you can import in minutes."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-xl border border-border-light bg-white p-6">
              <p className="flex items-center gap-2 text-[17px] font-semibold text-foreground">
                <BadgeCheck className="h-5 w-5 text-accent" aria-hidden="true" />
                {t}
              </p>
              <p className="mt-2 text-[16px] leading-relaxed text-foreground/65">{d}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/contact"
            className="inline-flex h-12 items-center rounded-md bg-accent px-6 text-[15px] font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            Get a sample for your market
          </Link>
          <Link href="/pricing" className="text-[15px] font-semibold text-foreground underline decoration-foreground/25 underline-offset-4 hover:decoration-accent">
            Compare package volumes
          </Link>
        </div>
      </div>
    </section>
  );
}

function Sheet() {
  return (
    <div>
      {/* App bar */}
      <div className="flex items-center gap-3 border-b border-border-light px-5 py-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-md bg-verified text-white">
          <Database className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-[15px] font-semibold text-foreground">Prospect list — US, UK &amp; UAE — Week 1</p>
          <p className="text-[12px] text-foreground/65">File · Edit · View · Data</p>
        </div>
        <span className="ml-auto hidden rounded-full bg-verified/10 px-3 py-1 text-[13px] font-semibold text-verified sm:inline">
          5 of 5 verified
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[980px] border-collapse text-left text-[15px]">
          <thead>
            <tr aria-hidden="true" className="bg-surface-light text-[12px] text-foreground/70">
              <th className="w-10 border-b border-r border-border-light px-2 py-1 text-center font-normal" />
              {columns.map((_, i) => (
                <th key={i} className="border-b border-r border-border-light px-3 py-1 text-center font-normal">
                  {String.fromCharCode(65 + i)}
                </th>
              ))}
            </tr>
            <tr className="bg-white">
              <th scope="col" className="border-b border-r border-border-light bg-surface-light px-2 py-2.5 text-center text-[12px] font-normal text-foreground/70">
                <span className="sr-only">Row</span>1
              </th>
              {columns.map((c) => (
                <th key={c} scope="col" className="border-b border-r border-border-light px-3 py-2.5 text-[14px] font-semibold text-foreground">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.company} className="hover:bg-blue-tint/40">
                <th scope="row" className="border-b border-r border-border-light bg-surface-light px-2 py-3 text-center text-[12px] font-normal text-foreground/70">{i + 2}</th>
                <td className="border-b border-r border-border-light px-3 py-3 font-medium text-foreground">{r.company}</td>
                <td className="border-b border-r border-border-light px-3 py-3 text-foreground/75">{r.industry}</td>
                <td className="border-b border-r border-border-light px-3 py-3 text-foreground/75">{r.size}</td>
                <td className="border-b border-r border-border-light px-3 py-3 text-foreground/75">{r.location}</td>
                <td className="border-b border-r border-border-light px-3 py-3 text-foreground">{r.role}</td>
                <td className="border-b border-r border-border-light px-3 py-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[13px] text-foreground/75">
                    <BadgeCheck className="h-4 w-4 shrink-0 text-verified" aria-label="Verified" />
                    {r.email}
                  </span>
                </td>
                <td className="border-b border-border-light px-3 py-3">
                  <span className="rounded-md bg-blue-tint px-2 py-1 text-[13px] font-medium text-accent-hover">{r.signal}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function EmailPreview() {
  return (
    <div className="grid lg:grid-cols-12">
      {/* Inbox list */}
      <div className="hidden border-r border-border-light bg-surface-light/60 lg:col-span-4 lg:block">
        <p className="border-b border-border-light px-5 py-4 text-[15px] font-semibold text-foreground">Sequence — step 1 of 3</p>
        {rows.slice(0, 4).map((r, i) => (
          <div
            key={r.company}
            className={`border-b border-border-light px-5 py-4 ${i === 0 ? "border-l-4 border-l-accent bg-white" : ""}`}
          >
            <p className="text-[15px] font-semibold text-foreground">{r.role}</p>
            <p className="mt-0.5 truncate text-[14px] text-foreground/60">{r.company} · {r.signal}</p>
          </div>
        ))}
      </div>

      {/* Open message */}
      <div className="p-6 sm:p-9 lg:col-span-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-display text-2xl font-bold tracking-tight text-foreground">
              Quick question on [Company]&apos;s AE hiring
            </p>
            <p className="mt-2 text-[15px] text-foreground/60">
              From <span className="font-medium text-foreground/80">[Your name]</span> · to [First name] · sent from a dedicated, authenticated domain
            </p>
          </div>
          <Star className="mt-1 h-5 w-5 shrink-0 text-foreground/25" aria-hidden="true" />
        </div>

        <div className="mt-7 space-y-4 text-[17px] leading-relaxed text-foreground/85">
          <p>Hi [First name],</p>
          <p>
            Noticed [Company] is adding three Account Executives this quarter —
            that usually puts pressure on your SDR team to keep every calendar
            full of qualified demos.
          </p>
          <p>
            We build verified decision-maker lists and run small, personalized
            outbound campaigns from separate domains, so your reps spend their
            time closing instead of researching.
          </p>
          <p>Open to seeing how a 30-day pilot would map out your target accounts?</p>
          <p className="text-foreground/65">
            Best,
            <br />
            [Your name]
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2 border-t border-border-light pt-6">
          {["Opens with their signal", "Under 90 words", "One clear question", "Plain text, no tracking pixels"].map((t) => (
            <span key={t} className="rounded-full bg-paper px-3.5 py-1.5 text-[14px] text-foreground/75">
              {t}
            </span>
          ))}
          <span className="ml-auto inline-flex items-center gap-1.5 text-[14px] font-medium text-accent">
            <Reply className="h-4 w-4" aria-hidden="true" /> Replies go straight to you
          </span>
        </div>
      </div>
    </div>
  );
}
