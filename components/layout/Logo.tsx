import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * The official RDX Revenue Agency logo (black RDX, blue X stroke,
 * "REVENUE AGENCY" beneath), always on a white ground. On dark sections it
 * sits inside a white rounded plate so it reads exactly as designed.
 */
export function Logo({
  className,
  variant = "ink",
}: {
  className?: string;
  variant?: "ink" | "white";
}) {
  const img = (
    <Image
      src="/logo-full-hd.png"
      alt="RDX Revenue Agency"
      width={1157}
      height={353}
      priority
      sizes="170px"
      className="h-12 w-auto"
    />
  );

  if (variant === "white") {
    return (
      <span className={cn("inline-flex rounded-xl bg-white px-4 py-3", className)}>
        {img}
      </span>
    );
  }
  return <span className={cn("inline-flex", className)}>{img}</span>;
}
