import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Services",
  description:
    "ICP research, verified contact data, personalized cold email campaigns, and honest reporting for B2B outbound teams.",
  keywords: [
    "B2B lead generation services",
    "cold email agency",
    "outbound sales process",
    "ICP research service",
    "email verification service",
    "lead generation reporting",
  ],
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Services
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-foreground/70">
              We turn data into revenue through a disciplined, verifiable
              outbound process — research first, then personalized, monitored
              outreach with honest reporting. We do not claim capabilities we
              have not demonstrated.
            </p>
          </div>
          <div className="relative overflow-hidden rounded-xl border border-border-light shadow-sm dark:border-border-dark">
            <Image
              src={images.analytics}
              alt="Analytics dashboard showing outbound performance data"
              width={1600}
              height={1067}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {siteConfig.services.map((service) => (
            <div
              key={service.title}
              className="rounded-xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark"
            >
              <h2 className="font-display text-lg font-semibold text-foreground">
                {service.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                {service.description}
              </p>
              <ul className="mt-4 flex flex-col gap-2">
                {service.deliverables.map((d) => (
                  <li
                    key={d}
                    className="flex items-start gap-2 text-sm text-foreground/80"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    {d}
                  </li>
                ))}
              </ul>
              {service.note && (
                <p className="mt-4 rounded-lg border border-border-light bg-background px-3 py-2 text-xs font-medium text-foreground/70 dark:border-border-dark">
                  {service.note}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark">
          <h2 className="font-display text-lg font-semibold text-foreground">
            Scope boundaries
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-foreground/70">
            Paid advertising, conversion-rate optimization, CRM implementation,
            and revenue attribution are not initial services and are not
            presented as current offers. We are honest about what we do and do
            not do.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href={siteConfig.primaryCta.href}
            className="rounded-lg bg-accent px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            {siteConfig.primaryCta.label}
          </Link>
          <Link
            href={siteConfig.secondaryCta.href}
            className="rounded-lg border border-border-light px-6 py-3 text-base font-semibold text-foreground transition-colors hover:bg-surface-light dark:border-border-dark dark:hover:bg-surface-dark"
          >
            {siteConfig.secondaryCta.label}
          </Link>
        </div>
      </section>
    </div>
  );
}
