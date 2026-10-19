import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import { MobileMenu } from "./MobileMenu";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";

/**
 * Global navigation (Section 7.1).
 * Logo, primary links, and a "Book a Discovery Call" CTA.
 * Mobile menu is a separate client component (MobileMenu).
 */
export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border-light bg-background/90 backdrop-blur dark:border-border-dark">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 font-display font-bold tracking-tight text-foreground"
        >
          <Logo />
          <span className="hidden sm:inline">{siteConfig.brandName}</span>
          <span className="sm:hidden">RDX</span>
        </Link>

        {/* Desktop nav */}
        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Primary navigation"
        >
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-surface-light hover:text-foreground dark:hover:bg-surface-dark"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* CTA + mobile menu */}
        <div className="flex items-center gap-2">
          <Link
            href={siteConfig.primaryCta.href}
            className="hidden rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-hover md:inline-flex"
          >
            {siteConfig.primaryCta.label}
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
