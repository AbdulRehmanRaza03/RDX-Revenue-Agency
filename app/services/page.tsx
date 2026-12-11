import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Search,
  Database,
  MailCheck,
  Send,
  Users2,
  BarChart3,
  Layers,
  Cpu,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "B2B Outbound Lead Generation & Prospect Research Services",
  description:
    "Engineered B2B outbound pipeline services: ICP market research, verified prospect data, decision-maker mapping, personalized cold email campaigns, and real-time deliverability reporting.",
  keywords: [
    "B2B lead generation services",
    "cold email agency",
    "prospect research service",
    "email verification service",
    "outbound sales pipeline",
    "ICP research agency",
  ],
  alternates: { canonical: "/services" },
};

const serviceIcons = {
  "icp-market-research": Search,
  "b2b-prospect-research": Database,
  "contact-discovery-email-verification": MailCheck,
  "personalized-cold-email-outreach": Send,
  "decision-maker-research": Users2,
  "monitoring-reporting": BarChart3,
};

export default function ServicesPage() {
  const techStack = [
    { name: "Apollo.io", role: "Firmographic & Technographic Data" },
    { name: "Clay.com", role: "Waterfall Enrichment & Data Signals" },
    { name: "NeverBounce / ZeroBounce", role: "Multi-Pass SMTP Verification" },
    { name: "Google Workspace & M365", role: "Authenticated Sending Infrastructure" },
    { name: "Instantly / Smartlead", role: "Spintax Sequencer & Domain Warmup" },
    { name: "HubSpot & Salesforce", role: "Bidirectional CRM Pipeline Sync" },
  ];

  return (
    <div className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero Section */}
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-3 py-1 text-xs font-semibold text-accent">
              <Sparkles className="h-3.5 w-3.5" />
              <span>B2B Lead Generation &amp; Outreach</span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Research-Backed Outbound That Builds Real Sales Conversations
            </h1>

            <p className="mt-5 text-base leading-relaxed text-foreground/75 sm:text-lg">
              We handle the entire outbound workflow — from defining your ideal
              customer profile and verifying decision-maker emails to running
              personalized cold email and LinkedIn outreach with clear weekly
              reporting.
            </p>

            <div className="mt-6 flex flex-wrap gap-4 text-xs text-foreground/70">
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Research-driven ICP definition
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Verified contact data
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Dedicated sending domains
              </span>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-border-light shadow-lg dark:border-border-dark">
            <div className="relative h-72 w-full sm:h-84">
              <Image
                src={images.analytics}
                alt="Outbound analytics telemetry and CRM pipeline"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-primary-dark/85 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/15 bg-primary-dark/80 p-4 backdrop-blur-md text-white">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span>Engineered Delivery Standard</span>
                  <span className="text-emerald-400">● Always-on monitoring</span>
                </div>
                <p className="mt-1 text-xs text-white/70">
                  Real-time SPF, DKIM, and DMARC monitoring across all secondary sending inboxes.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* The 6 Core Services Grid */}
        <div className="mt-20">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-4xl">
              Our 6-Stage Outbound Capabilities
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground/65 sm:text-base">
              Each service functions as an independent sprint or as part of a seamless, end-to-end outbound acquisition engine.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {siteConfig.services.map((service) => {
              const Icon = serviceIcons[service.slug as keyof typeof serviceIcons] || Layers;
              return (
                <div
                  key={service.slug}
                  className="group flex flex-col justify-between rounded-2xl border border-border-light bg-surface-light p-7 transition-all hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl dark:border-border-dark dark:bg-surface-dark"
                >
                  <div>
                    {/* Header: Icon + Metric */}
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                        <Icon className="h-6 w-6" />
                      </div>
                      {service.metric && (
                        <span className="rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-bold text-accent">
                          {service.metric}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-xs leading-relaxed text-foreground/70">
                      {service.description}
                    </p>

                    {/* Deliverables Checklist */}
                    {service.deliverables && service.deliverables.length > 0 && (
                      <div className="mt-5 space-y-2 border-t border-border-light pt-4 dark:border-border-dark">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-foreground/60">
                          Included Deliverables:
                        </p>
                        {service.deliverables.slice(0, 3).map((item, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-foreground/75">
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Footer link to detail page */}
                  <div className="mt-6 border-t border-border-light pt-4 dark:border-border-dark">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-accent transition-all group-hover:translate-x-1"
                    >
                      View Full Specifications &amp; SOP
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tech Stack & Tooling Section */}
        <div className="mt-20 rounded-3xl border border-border-light bg-surface-light p-8 dark:border-border-dark dark:bg-surface-dark sm:p-12">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-accent">
              Tooling &amp; Infrastructure
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl">
              Enterprise Outbound Stack Included
            </h2>
            <p className="mt-2 text-sm text-foreground/65">
              You never need to purchase expensive individual software subscriptions. We bring our full data and delivery stack to every client engagement.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {techStack.map((tech) => (
              <div
                key={tech.name}
                className="flex items-center gap-3 rounded-xl border border-border-light bg-background p-4 dark:border-border-dark"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent font-bold text-xs">
                  <Cpu className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-foreground">
                    {tech.name}
                  </h3>
                  <p className="text-[11px] text-foreground/60">{tech.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scope Boundaries: Honesty & Transparency */}
        <div className="mt-16 rounded-2xl border border-border-light bg-surface-light p-8 dark:border-border-dark dark:bg-surface-dark">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-accent" />
            <h2 className="font-display text-lg font-bold text-foreground">
              Clear Scope Boundaries
            </h2>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-foreground/75 sm:text-sm">
            To ensure exceptional execution quality, we focus strictly on high-intent B2B cold email and prospect research. Paid social ads, broad SEO link building, consumer B2C marketing, and complex CRM migration projects are outside our service scope. We do what we do with world-class discipline.
          </p>
        </div>

        {/* Call to Action */}
        <div className="mt-16 flex flex-col gap-4 sm:flex-row sm:items-center justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-8 py-3.5 text-base font-semibold text-white shadow-md transition-all hover:bg-accent-hover"
          >
            Book 20-Min Strategy Consultation
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/pricing"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border-light bg-surface-light px-8 py-3.5 text-base font-semibold text-foreground transition-all hover:bg-background dark:border-border-dark dark:bg-surface-dark"
          >
            Review 30-Day Pilot Pricing
          </Link>
        </div>
      </div>
    </div>
  );
}
