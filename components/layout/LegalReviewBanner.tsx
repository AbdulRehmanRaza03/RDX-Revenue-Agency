import { AlertTriangle } from "lucide-react";

/**
 * Legal disclaimer banner — shown on all legal pages.
 * Draft - to be reviewed by qualified legal counsel before publication.
 */
export function LegalReviewBanner() {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-warning/40 bg-warning/10 px-4 py-3 text-sm text-foreground/80">
      <AlertTriangle
        className="mt-0.5 h-4 w-4 shrink-0 text-warning"
        aria-hidden="true"
      />
      <p>
        Draft — to be reviewed by qualified legal counsel before publication.
        This document does not constitute legal advice and does not guarantee
        compliance in any jurisdiction.
      </p>
    </div>
  );
}
