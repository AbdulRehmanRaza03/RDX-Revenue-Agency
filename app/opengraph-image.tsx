import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "RDX Revenue Agency — B2B lead generation for SaaS & IT companies";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return renderOgImage({
    label: "B2B lead generation for SaaS & IT companies",
    title: "Outbound that reaches the people who sign.",
  });
}
