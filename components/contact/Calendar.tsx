import { ExternalLink } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

/**
 * Calendar booking component (Section 14.3 / PROMPT-P6).
 *
 * - If CALENDAR_URL is configured and points to Cal.com/Calendly, render an
 *   embed (iframe) with a link fallback.
 * - If not configured, render an honest fallback directing to the contact
 *   form. NEVER show a fake calendar.
 */
export function Calendar() {
  const url = siteConfig.calendarUrl;
  const provider = siteConfig.calendarProvider;
  const configured = Boolean(url);

  if (!configured) {
    return (
      <div className="mt-4 rounded-lg border border-border-light bg-background p-4 dark:border-border-dark">
        <p className="text-sm leading-relaxed text-foreground/70">
          Online scheduling is not configured yet. Please use the contact form
          and we will reach out to arrange a call.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-4">
      {/* Embed for known providers */}
      {(provider === "cal.com" || provider === "calendly") && (
        <div className="overflow-hidden rounded-lg border border-border-light dark:border-border-dark">
          <iframe
            src={url}
            title="Book a discovery call"
            className="h-130 w-full"
            loading="lazy"
            style={{ border: 0 }}
            allow="fullscreen; autoplay; payment"
          />
        </div>
      )}

      {/* Link fallback (always available, distinguishes optional vs core) */}
      <div className="mt-3 flex items-center gap-2">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover"
        >
          Open scheduling in a new tab
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

/** A small note used on the contact page to distinguish optional vs core. */
export function CalendarNote() {
  if (siteConfig.calendarUrl) return null;

  return (
    <p className="mt-3 text-xs text-foreground/60">
      Scheduling is an optional feature — the contact form is always available.
    </p>
  );
}
