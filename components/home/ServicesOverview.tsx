import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  Database,
  Mail,
  Search,
  Target,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { photos } from "@/lib/photos";

const serviceIcons: Record<string, LucideIcon> = {
  "b2b-lead-generation": Target,
  "b2b-prospect-research": Search,
  "lead-database-building": Database,
  "cold-email-outreach": Mail,
  "decision-maker-research": UserCheck,
  "monitoring-reporting": BarChart3,
};

/**
 * Services overview: a photo-led intro, then six service cards. Each card
 * names the service, says what it does and lists what you receive.
 */
export function ServicesOverview() {
  return (
    <section aria-labelledby="services-heading" className="bg-paper py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <h2
              id="services-heading"
              className="font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-foreground sm:text-5xl lg:text-[3.4rem]"
            >
              Six services. One outbound system.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/70 sm:text-xl">
              Take the full system — research, data, outreach, calling and
              reporting — or plug in only the part your team is missing. Every
              piece hands clean, checked work to the next.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/services"
                className="inline-flex h-12 items-center rounded-md bg-ink px-6 text-[16px] font-semibold text-white transition-colors hover:bg-accent"
              >
                Compare all services
              </Link>
              <Link
                href="/pricing"
                className="inline-flex h-12 items-center rounded-md border border-foreground/20 bg-white px-6 text-[16px] font-semibold text-foreground transition-colors hover:border-foreground/50"
              >
                See packages
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem] shadow-[0_40px_80px_-40px_rgb(8_11_17/0.5)]">
              <Image
                src={photos.sdrCall}
                alt="A sales development representative on a prospect call at her desk"
                fill
                quality={88}
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <ul className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.services.map((service) => {
            const Icon = serviceIcons[service.slug] ?? Target;
            return (
              <li key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col rounded-3xl border border-border-light bg-white p-8 transition-all hover:-translate-y-1 hover:border-accent hover:shadow-[0_30px_60px_-35px_rgb(11_95_255/0.55)]"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-white">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      className="h-6 w-6 text-foreground/30 transition-colors group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-6 font-display text-[1.55rem] font-bold leading-tight tracking-tight text-foreground transition-colors group-hover:text-accent">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[17px] leading-relaxed text-foreground/70">{service.description}</p>
                  <ul className="mt-6 flex-1 space-y-2.5 border-t border-border-light pt-5">
                    {service.deliverables.map((d) => (
                      <li key={d} className="flex gap-2.5 text-[15.5px] text-foreground/80">
                        <span aria-hidden="true" className="mt-[0.5em] h-2 w-2 shrink-0 rounded-full bg-accent" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
