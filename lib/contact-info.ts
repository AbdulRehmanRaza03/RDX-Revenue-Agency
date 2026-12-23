import { siteConfig } from "@/lib/siteConfig";

/** Phone numbers that have been filled in, with a dialable tel: value. */
export function getPhones() {
  return siteConfig.phones
    .filter((p) => p.number.trim() !== "")
    .map((p) => ({ ...p, tel: `tel:${p.number.replace(/[^\d+]/g, "")}` }));
}

/** The office address as display lines, or null when not filled in. */
export function getAddressLines(): string[] | null {
  const a = siteConfig.address;
  const lines = [a.street, [a.city, a.region, a.postalCode].filter(Boolean).join(", "), a.country].filter(
    (l) => l && l.trim() !== ""
  );
  return lines.length > 0 ? lines : null;
}
