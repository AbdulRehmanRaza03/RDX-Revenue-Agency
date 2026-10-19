import { AlertTriangle } from "lucide-react";

/**
 * Legal template disclaimer banner (Section 8.6/8.7 / SEC-013).
 * Shown on both Privacy Policy and Terms draft pages.
 */
export function LegalReviewBanner() {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-warning/40 bg-warning/10 px-4 py-3 text-sm text-foreground/80">
      <AlertTriangle
        className="mt-0.5 h-4 w-4 shrink-0 text-warning"
        aria-hidden="true"
      />
      <p>
        This is a draft template and does not guarantee legal compliance. It
        requires review by a qualified professional for your actual business,
        jurisdictions, and services.
      </p>
    </div>
  );
}
