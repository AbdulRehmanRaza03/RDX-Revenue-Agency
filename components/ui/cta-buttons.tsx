import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { cn } from "@/lib/utils";

interface CtaButtonsProps {
  className?: string;
  align?: "left" | "center";
  size?: "default" | "lg";
}

/**
 * Reusable, consistent CTA buttons (Phase 5).
 * Primary "Book a Discovery Call" + secondary "Run the Growth Diagnostic".
 * Single source of truth for CTA styling across all sections.
 */
export function CtaButtons({
  className,
  align = "center",
  size = "default",
}: CtaButtonsProps) {
  const padding = size === "lg" ? "px-7 py-3.5 text-base" : "px-6 py-3 text-base";

  return (
    <div
      className={cn(
        "flex flex-col gap-3 sm:flex-row sm:items-center",
        align === "center" && "sm:justify-center",
        className
      )}
    >
      <Link
        href={siteConfig.primaryCta.href}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-lg bg-accent font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-md",
          padding
        )}
      >
        {siteConfig.primaryCta.label}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
      <Link
        href={siteConfig.secondaryCta.href}
        className={cn(
          "inline-flex items-center justify-center rounded-lg border border-border-light bg-background font-semibold text-foreground transition-colors hover:border-accent/40 hover:bg-surface-light dark:border-border-dark dark:hover:bg-surface-dark",
          padding
        )}
      >
        {siteConfig.secondaryCta.label}
      </Link>
    </div>
  );
}
