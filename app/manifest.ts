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
    background_color: "#0b0f19",
    theme_color: "#2563eb",
    icons: [
      {
        src: "/logo.jpeg",
        sizes: "1284x849",
        type: "image/jpeg",
      },
    ],
  };
}
