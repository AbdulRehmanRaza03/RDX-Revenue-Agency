import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BarChart3, CheckCircle2, Database, Mail, Search, ShieldCheck, Users } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { images } from "@/lib/images";
import { Reveal } from "@/components/ui/reveal";

const serviceIcons = [
  Search, // ICP & Market Research
  Users, // B2B Prospect Research
  Database, // Contact Discovery & Email Verification
  Mail, // Personalized Cold Email Outreach
  ShieldCheck, // Decision-Maker Research
  BarChart3, // Monitoring & Reporting
];

/**
 * Service Overview:
 * Human, agency-grade presentation with metrics badges, deliverable highlights,
 * and direct links to service detail pages.
 */
export function ServicesOverview() {
  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              What we actually do
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Outbound lead generation, done carefully
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-foreground/75">
              We research your market, find the people who can buy, verify
              their contact details, and send personalized emails that start
              real conversations — then report the results honestly.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-bold text-accent transition-colors hover:text-accent-hover"
              >
                Explore detailed service specifications
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-2xl border border-border-light shadow-md dark:border-border-dark">
              <Image
                src={images.businessTeam}
                alt="RDX Revenue Agency strategic team collaborating on outbound pipeline research"
                width={1600}
                height={1067}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-102"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/20 bg-primary-dark/85 p-4 text-white backdrop-blur">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  Outbound Delivery Standard
                </p>
                <p className="mt-1 text-xs text-zinc-300">
                  Every account is manually mapped, validated, and scrubbed against dead domains before copy delivery.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* 6 Structured Service Cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.services.map((service, i) => {
            const Icon = serviceIcons[i] ?? Search;
            return (
              <Reveal key={service.title} delay={i * 0.05}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group relative flex h-full flex-col justify-between rounded-2xl border border-border-light bg-surface-light p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl dark:border-border-dark dark:bg-surface-dark"
                >
                  <div>
                    {/* Top Icon & Metric Badge */}
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <span className="rounded-full border border-border-light bg-background/80 px-2.5 py-1 text-[11px] font-bold text-accent dark:border-border-dark">
                        {service.metric}
                      </span>
                    </div>

                    <div className="mt-5">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                        {service.tag}
                      </span>
                      <h3 className="mt-1 font-display text-lg font-bold text-foreground transition-colors group-hover:text-accent">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-foreground/75">
                        {service.description}
                      </p>
                    </div>

                    {/* Deliverable Highlights */}
                    <ul className="mt-4 flex flex-col gap-1.5 border-t border-border-light/80 pt-4 text-xs text-foreground/70 dark:border-border-dark/80">
                      {service.deliverables.slice(0, 2).map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
                          <span className="line-clamp-1">{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-accent transition-transform group-hover:translate-x-1">
                    <span>View deliverables &amp; process</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
