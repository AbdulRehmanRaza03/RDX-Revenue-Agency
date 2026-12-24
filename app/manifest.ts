import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/siteConfig";

/**
 * Web app manifest (mobile install polish).
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.brandName,
    short_name: "RDX",
    description: siteConfig.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#080b11",
    theme_color: "#080b11",
    icons: [
      { src: "/logo-circle-192.png", sizes: "192x192", type: "image/png" },
      { src: "/logo-circle.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
