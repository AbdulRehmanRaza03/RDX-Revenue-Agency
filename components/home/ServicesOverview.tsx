import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { images } from "@/lib/images";
import { Reveal } from "@/components/ui/reveal";

/**
 * Service overview (Section 8.1.2).
 * Brief, honest overview of the initial service set, linking to /services.
 * Features a real business image + hover polish (Phase 1).
 */
export function ServicesOverview() {
  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              A disciplined outbound process
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-foreground/70">
              We turn data into revenue through research, verified contacts,
              personalized outreach, and honest reporting.
            </p>
            <div className="mt-6">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
              >
                Explore all services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-xl border border-border-light shadow-sm dark:border-border-dark">
              <Image
                src={images.businessTeam}
                alt="Business team collaborating on outbound strategy"
                width={1600}
                height={1067}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.services.map((service, i) => (
            <Reveal key={service.title} delay={i * 0.05}>
              <div className="group h-full rounded-xl border border-border-light bg-surface-light p-5 transition-all duration-200 hover:-translate-y-1 hover:border-accent/40 hover:shadow-md dark:border-border-dark dark:bg-surface-dark">
                <h3 className="font-display text-base font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                  {service.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
