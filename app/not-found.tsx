import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-background px-4 py-24">
      <div className="max-w-xl text-center">
        <p className="font-display text-6xl font-bold text-accent">404</p>
        <h1 className="mt-4 font-display text-2xl font-bold text-foreground sm:text-3xl">
          Page not found
        </h1>
        <p className="mt-3 text-base leading-relaxed text-foreground/70">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
          Here are a few pages that might help:
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            Go to Homepage
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-xl border border-border-light bg-surface-light px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface-light/80 dark:border-border-dark dark:bg-surface-dark"
          >
            Our Services <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
