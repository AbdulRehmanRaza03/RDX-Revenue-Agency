import Link from "next/link";
import { RoiProjection } from "@/components/roi/RoiProjection";

/** Homepage ROI calculator section (full calculator also at /roi-calculator). */
export function RoiSection() {
  return (
    <section aria-labelledby="roi-heading" className="relative isolate overflow-hidden bg-gradient-to-b from-blue-tint via-[#f4f8ff] to-white py-24 sm:py-28">
      <div aria-hidden="true" className="rdx-grid-light absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[15px] font-semibold text-accent-hover shadow-sm">
          <span className="h-2 w-2 rounded-full bg-verified" aria-hidden="true" />
          Free ROI calculator
        </p>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 id="roi-heading" className="font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-foreground sm:text-5xl">
              What could outbound return for you?
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-foreground/70 sm:text-xl">
              See meetings, pipeline, revenue and ROI over three years, from your own deal size, close rate and sales cycle.
            </p>
          </div>
          <Link href="/roi-calculator" className="inline-flex h-12 shrink-0 items-center rounded-md bg-white px-6 text-[16px] font-semibold text-foreground shadow-sm ring-1 ring-border-light transition-colors hover:ring-accent">
            How the estimate works
          </Link>
        </div>
        <div className="mt-12">
          <RoiProjection />
        </div>
      </div>
    </section>
  );
}
