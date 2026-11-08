"use client";

import * as React from "react";
import { ExternalLink, Calendar as CalendarIcon, Clock, Video, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

/**
 * Calendar booking component (Section 14.3).
 *
 * - If CALENDAR_URL is configured (Cal.com/Calendly), renders the live interactive embed.
 * - If not configured, renders a structured 20-minute discovery session reservation card.
 */
export function Calendar() {
  const url = siteConfig.calendarUrl;
  const provider = siteConfig.calendarProvider;
  const configured = Boolean(url);

  if (!configured) {
    return (
      <div className="mt-4 rounded-xl border border-accent/20 bg-accent/5 p-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <CalendarIcon className="h-4 w-4 text-accent" />
          <span>20-Minute Outbound Strategy Session</span>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-foreground/75">
          Reserve an executive discovery call with founder Abdul Rehman Raza to review your current ICP, prospect research requirements, and technical deliverability roadmap.
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-foreground/80">
          <div className="flex items-center gap-1.5 rounded-lg border border-border-light bg-background/80 p-2.5 dark:border-border-dark">
            <Clock className="h-3.5 w-3.5 text-accent" />
            <span>20 Minutes</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-lg border border-border-light bg-background/80 p-2.5 dark:border-border-dark">
            <Video className="h-3.5 w-3.5 text-accent" />
            <span>Google Meet / Zoom</span>
          </div>
        </div>

        <ul className="mt-4 flex flex-col gap-1.5 text-xs text-foreground/70">
          <li className="flex items-center gap-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-success" />
            <span>Custom ICP &amp; Decision-Maker Review</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-success" />
            <span>Domain Health &amp; Deliverability Assessment</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-success" />
            <span>No-obligation 30-day pilot proposal</span>
          </li>
        </ul>

        <div className="mt-4 pt-4 border-t border-accent/20">
          <p className="text-xs font-medium text-foreground">
            👉 Fill the brief form on the right and we will send a direct calendar invite within 4 hours.
          </p>
        </div>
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

      {/* Link fallback */}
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

export function CalendarNote() {
  if (siteConfig.calendarUrl) return null;

  return (
    <p className="mt-3 text-xs text-foreground/60">
      Available for founders, VPs of Sales, and commercial leaders in US, UK, and International markets.
    </p>
  );
}
