"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { cn } from "@/lib/utils";

/**
 * Mobile navigation menu (Section 7.1 / TEST-002).
 * Real <button>, keyboard operable, focus visible.
 */
export function MobileMenu() {
  const [open, setOpen] = React.useState(false);

  // Close on Escape for accessibility.
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-foreground hover:bg-surface-light dark:hover:bg-surface-dark"
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-16 border-b border-border-light bg-background p-4 dark:border-border-dark"
        >
          <ul className="flex flex-col gap-1">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block rounded-lg px-3 py-2 text-base font-medium text-foreground/80 hover:bg-surface-light hover:text-foreground dark:hover:bg-surface-dark"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-2">
              <Link
                href={siteConfig.primaryCta.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg bg-accent px-3 py-2 text-center text-base font-semibold text-white hover:bg-accent-hover"
              >
                {siteConfig.primaryCta.label}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}
