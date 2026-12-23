import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import { cn } from "@/lib/utils";

interface CtaButtonsProps {
  className?: string;
  align?: "left" | "center";
  size?: "default" | "lg";
  /** Use on dark backgrounds. */
  tone?: "light" | "dark";
}

/**
 * The site's two calls to action, styled once.
 * Primary: book a strategy call. Secondary: take the diagnostic.
 */
export function CtaButtons({
  className,
  align = "center",
  size = "default",
  tone = "light",
}: CtaButtonsProps) {
  const height = size === "lg" ? "h-13 px-7 text-base" : "h-12 px-6 text-[15px]";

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
          "inline-flex items-center justify-center rounded-md bg-accent font-semibold text-white transition-colors hover:bg-accent-hover",
          height
        )}
      >
        {siteConfig.primaryCta.label}
      </Link>
      <Link
        href={siteConfig.secondaryCta.href}
        className={cn(
          "inline-flex items-center justify-center rounded-md border font-semibold transition-colors",
          tone === "dark"
            ? "border-white/25 text-white hover:border-white/60"
            : "border-border-light bg-white text-foreground hover:border-foreground/40",
          height
        )}
      >
        {siteConfig.secondaryCta.label}
      </Link>
    </div>
  );
}
