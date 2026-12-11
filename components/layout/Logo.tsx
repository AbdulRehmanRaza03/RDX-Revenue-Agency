import Image from "next/image";
import { siteConfig } from "@/lib/siteConfig";
import { images } from "@/lib/images";
import { cn } from "@/lib/utils";

/**
 * Brand logo (official mark, displayed at natural aspect ratio with no crop).
 */
export function Logo({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex h-10 w-auto shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white/95",
        className
      )}
    >
      <Image
        src={images.logo}
        alt={siteConfig.brandName}
        width={160}
        height={40}
        className="h-10 w-auto object-contain"
        priority
        sizes="160px"
      />
    </div>
  );
}
