import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * RDX Revenue Agency lockup: the round RDX badge (white RDX, blue X stroke on
 * ink, thin blue ring) next to the company name set in the site's own type.
 * The name is real text, so it stays sharp at any size and reads well for
 * screen readers and search engines. variant "white" is for dark sections.
 */
export function Logo({ className, variant = "ink" }: { className?: string; variant?: "ink" | "white" }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <Image
        src="/logo-circle.png"
        alt=""
        width={512}
        height={512}
        priority
        sizes="48px"
        className="h-11 w-11 rounded-full shadow-[0_2px_10px_rgba(11,95,255,0.25)] sm:h-12 sm:w-12"
      />
      <span aria-hidden="true" className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[22px] font-extrabold tracking-[-0.02em]",
            variant === "white" ? "text-white" : "text-foreground"
          )}
        >
          RDX
        </span>
        <span
          className={cn(
            "mt-1 text-[11px] font-semibold uppercase tracking-[0.22em]",
            variant === "white" ? "text-white/75" : "text-foreground/70"
          )}
        >
          Revenue Agency
        </span>
      </span>
      <span className="sr-only">RDX Revenue Agency, home</span>
    </span>
  );
}
