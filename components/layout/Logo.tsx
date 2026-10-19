import Image from "next/image";
import { siteConfig } from "@/lib/siteConfig";
import { images } from "@/lib/images";
import { cn } from "@/lib/utils";

/**
 * Brand logo (centralized — used in Navbar, Footer, and anywhere the logo
 * appears). Swaps in the real provided logo (public/logo.jpeg).
 */
export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src={images.logo}
      alt={siteConfig.brandName}
      width={48}
      height={48}
      className={cn("h-10 w-auto object-contain", className)}
      priority
    />
  );
}
