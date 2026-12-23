import { cn } from "@/lib/utils";

/**
 * On-brand cover graphic used instead of stock photography (blog posts,
 * industries, page visuals). Carbon ground, measurement grid and the RDX
 * slash; the slash position is derived from `seed` so covers vary but stay
 * stable between renders. Pure CSS — no image request.
 */
export function BrandCover({
  label,
  title,
  seed,
  className,
  size = "md",
}: {
  label?: string;
  title?: string;
  seed?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const key = seed ?? title ?? label ?? "rdx";
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  const right = 4 + (h % 40); // % from right edge
  const width = 18 + ((h >> 5) % 14); // % of width
  const tone = (h >> 9) % 3;

  return (
    <div
      aria-hidden="true"
      className={cn("relative isolate overflow-hidden bg-ink text-white", className)}
    >
      <div className="rdx-grid absolute inset-0 -z-10" />
      <div
        className="rdx-slash -z-10"
        style={{
          right: `${right}%`,
          top: "-10%",
          width: `${width}%`,
          height: "120%",
          opacity: tone === 0 ? 1 : tone === 1 ? 0.85 : 0.65,
        }}
      />
      {(label || title) && (
        <div
          className={cn(
            "absolute inset-x-0 bottom-0 flex flex-col gap-1.5",
            size === "sm" ? "p-4" : size === "lg" ? "p-8" : "p-5"
          )}
        >
          {label && <span className="text-[13px] font-medium text-white/65">{label}</span>}
          {title && (
            <span
              className={cn(
                "max-w-[85%] font-display font-extrabold leading-[1.05] tracking-tight",
                size === "sm" ? "text-lg" : size === "lg" ? "text-3xl sm:text-4xl" : "text-2xl"
              )}
              style={{ fontStretch: "116%" }}
            >
              {title}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
