"use client";

import { usePathname } from "next/navigation";

/** Renders its children everywhere except the private admin area. */
export function PublicOnly({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return <>{children}</>;
}
