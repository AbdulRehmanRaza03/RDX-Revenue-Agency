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
      width={40}
      height={40}
      className={cn("h-10 w-10 rounded-lg object-cover", className)}
      priority
    />
  );
}
