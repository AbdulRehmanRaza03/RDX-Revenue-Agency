import Image from "next/image";
import { siteConfig } from "@/lib/siteConfig";
import { images } from "@/lib/images";
import { cn } from "@/lib/utils";

/**
 * Brand logo (centralized — circular, polished, modern badge with subtle border ring).
 */
export function Logo({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-accent/40 bg-primary-dark shadow-md ring-2 ring-accent/20 transition-all hover:scale-105 hover:ring-accent/50",
        className
      )}
    >
      <Image
        src={images.logo}
        alt={siteConfig.brandName}
        fill
        className="object-cover"
        priority
        sizes="40px"
      />
    </div>
  );
}
