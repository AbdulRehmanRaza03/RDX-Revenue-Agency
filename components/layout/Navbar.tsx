import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { MobileMenu } from "./MobileMenu";
import { Logo } from "./Logo";

/**
 * Global navigation. Six links, one primary action.
 * The Services item opens a panel on hover or keyboard focus (CSS only,
 * no client JS). The mobile menu is a separate client component.
 */
export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border-light bg-white/90 backdrop-blur-md supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label={`${siteConfig.brandName} — home`} className="shrink-0">
          <Logo />
        </Link>

        <nav className="hidden items-center lg:flex" aria-label="Primary">
          <ul className="flex items-center gap-0.5">
            {siteConfig.nav.map((item) =>
              item.href === "/services" ? (
                <li key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-[16px] font-medium text-foreground/75 transition-colors hover:text-foreground group-focus-within:text-foreground"
                  >
                    {item.label}
                    <ChevronDown
                      className="h-3.5 w-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180"
                      aria-hidden="true"
                    />
                  </Link>
                  <div className="invisible absolute left-1/2 top-full w-[34rem] -translate-x-1/2 pt-2 opacity-0 transition-[opacity,visibility] duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <div className="grid grid-cols-2 gap-1 rounded-xl border border-border-light bg-white p-2 shadow-[0_18px_50px_-12px_rgb(8_11_17/0.25)]">
                      {siteConfig.services.map((s) => (
                        <Link
                          key={s.slug}
                          href={`/services/${s.slug}`}
                          className="rounded-lg px-3 py-2.5 transition-colors hover:bg-surface-light focus-visible:bg-surface-light"
                        >
                          <span className="block text-sm font-semibold text-foreground">
                            {s.title}
                          </span>
                          <span className="mt-0.5 block text-[13px] leading-snug text-foreground/60">
                            {s.tag}
                          </span>
                        </Link>
                      ))}
                      <Link
                        href="/services/appointment-setting"
                        className="rounded-lg px-3 py-2.5 transition-colors hover:bg-surface-light"
                      >
                        <span className="block text-sm font-semibold text-foreground">
                          Appointment Setting
                        </span>
                        <span className="mt-0.5 block text-[13px] leading-snug text-foreground/60">
                          Qualified meetings on your calendar
                        </span>
                      </Link>
                      <Link
                        href="/services"
                        className="flex items-center rounded-lg bg-surface-light px-3 py-2.5 text-sm font-semibold text-accent transition-colors hover:bg-blue-tint"
                      >
                        See all services and how they fit together
                      </Link>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded-md px-3 py-2 text-[16px] font-medium text-foreground/75 transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              )
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden rounded-md px-3 py-2 text-[16px] font-medium text-foreground/75 transition-colors hover:text-foreground sm:inline-flex"
          >
            Contact
          </Link>
          <Link
            href={siteConfig.primaryCta.href}
            className="hidden h-10 items-center rounded-md bg-ink px-4 text-sm font-semibold text-white transition-colors hover:bg-accent sm:inline-flex"
          >
            {siteConfig.primaryCta.label}
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
