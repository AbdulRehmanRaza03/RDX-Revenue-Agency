"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

/**
 * Mobile / tablet navigation (below lg).
 * Full-height panel, locks page scroll while open, closes on Escape and on
 * navigation, and returns focus to the toggle button.
 */
export function MobileMenu() {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const [lastPath, setLastPath] = React.useState(pathname);

  // Close whenever the route changes.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        className="inline-flex h-10 w-10 items-center justify-center rounded-md text-foreground hover:bg-surface-light"
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>

      {/* Portalled to <body>: the sticky header uses backdrop-filter, which
          would otherwise become the containing block for this fixed panel. */}
      {open &&
        createPortal(
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="fixed inset-x-0 bottom-0 top-[72px] z-50 overflow-y-auto border-t border-border-light bg-white px-5 pb-10 pt-4"
        >
          <ul className="divide-y divide-border-light">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex py-3.5 font-display text-xl font-semibold tracking-tight text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                className="flex py-3.5 font-display text-xl font-semibold tracking-tight text-foreground"
              >
                Contact
              </Link>
            </li>
          </ul>

          <p className="mt-8 text-sm font-semibold text-foreground/50">Services</p>
          <ul className="mt-2 grid grid-cols-1 gap-1 sm:grid-cols-2">
            {siteConfig.services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="block rounded-md py-2 text-[15px] text-foreground/80 hover:text-accent"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-2.5">
            <Link
              href={siteConfig.primaryCta.href}
              className="block rounded-md bg-ink px-4 py-3.5 text-center text-[15px] font-semibold text-white"
            >
              {siteConfig.primaryCta.label}
            </Link>
            <Link
              href={siteConfig.secondaryCta.href}
              className="block rounded-md border border-border-light px-4 py-3.5 text-center text-[15px] font-semibold text-foreground"
            >
              {siteConfig.secondaryCta.label}
            </Link>
          </div>
        </nav>,
          document.body
        )}
    </div>
  );
}
