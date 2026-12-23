import * as React from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Kept for API compatibility with existing call sites; no longer animates. */
  delay?: number;
  y?: number;
}

/**
 * Layout wrapper (formerly a scroll fade-in).
 *
 * The old version rendered every section at `opacity: 0` on the server and
 * only revealed it after JavaScript ran and the block scrolled into view, so
 * slow devices, crawlers and no-JS visitors saw blank sections. Content is now
 * always visible; the site keeps a single deliberate motion moment in the hero.
 */
export function Reveal({ children, className }: RevealProps) {
  return <div className={className}>{children}</div>;
}
