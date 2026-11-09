"use client";

import * as React from "react";
import { ExternalLink, Calendar as CalendarIcon, Clock, Video, CheckCircle2, ShieldCheck, Sparkles, UserCheck } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { founder } from "@/lib/founder";

/**
 * Calendar booking component with interactive preview, founder direct access,
 * and high-trust conversion elements.
 */
export function Calendar() {
  const url = siteConfig.calendarUrl;
  const provider = siteConfig.calendarProvider;
  const configured = Boolean(url);

  const [selectedSlot, setSelectedSlot] = React.useState<string>("Tomorrow at 2:00 PM EST");

  const availableSlots = [
    { label: "Tomorrow, 10:00 AM EST", day: "Tomorrow", time: "10:00 AM EST" },
    { label: "Tomorrow, 2:00 PM EST", day: "Tomorrow", time: "2:00 PM EST" },
    { label: "Thursday, 11:30 AM EST", day: "Thursday", time: "11:30 AM EST" },
    { label: "Friday, 3:00 PM EST", day: "Friday", time: "3:00 PM EST" },
  ];

  if (!configured) {
    return (
      <div className="mt-4 flex flex-col gap-5 rounded-2xl border border-accent/25 bg-linear-to-b from-accent/5 via-surface-light to-surface-light p-6 shadow-sm dark:via-surface-dark dark:bg-surface-dark">
        {/* Founder Host Header */}
        <div className="flex items-center gap-3.5 border-b border-border-light pb-4 dark:border-border-dark">
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-accent/20 font-display text-base font-bold text-accent">
            AR
            <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background bg-emerald-500" title="Online & Available" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display text-sm font-bold text-foreground">
                {founder.name}
              </span>
              <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-semibold text-accent">
                Founder Call
              </span>
            </div>
            <p className="text-xs text-foreground/65">
              Direct 1-on-1 Outbound Architecture Session · 20 Min
            </p>
          </div>
        </div>

        {/* Meeting Specs */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center gap-2 rounded-xl border border-border-light bg-background/90 p-3 dark:border-border-dark">
            <Clock className="h-4 w-4 text-accent" />
            <div>
              <p className="text-[10px] text-foreground/50 uppercase font-semibold">Duration</p>
              <p className="font-medium text-foreground">20 Minutes</p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-border-light bg-background/90 p-3 dark:border-border-dark">
            <Video className="h-4 w-4 text-accent" />
            <div>
              <p className="text-[10px] text-foreground/50 uppercase font-semibold">Location</p>
              <p className="font-medium text-foreground">Google Meet</p>
            </div>
          </div>
        </div>

        {/* Priority Timeslot Picker Preview */}
        <div>
          <label className="text-xs font-semibold text-foreground flex items-center gap-1.5 mb-2">
            <CalendarIcon className="h-3.5 w-3.5 text-accent" />
            <span>Select Preferred Discovery Window:</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            {availableSlots.map((slot) => {
              const isSelected = selectedSlot === slot.label;
              return (
                <button
                  type="button"
                  key={slot.label}
                  onClick={() => setSelectedSlot(slot.label)}
                  className={`flex flex-col items-start rounded-lg border p-2.5 text-left text-xs transition-all ${
                    isSelected
                      ? "border-accent bg-accent/10 text-accent font-semibold shadow-xs"
                      : "border-border-light bg-background text-foreground/75 hover:border-accent/40 dark:border-border-dark"
                  }`}
                >
                  <span className="text-[10px] opacity-75">{slot.day}</span>
                  <span className="font-medium">{slot.time}</span>
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-[11px] text-foreground/55 italic">
            * Selected: {selectedSlot}. Confirm via the quick form on the right.
          </p>
        </div>

        {/* What Happens On The Call Checklist */}
        <div className="rounded-xl border border-border-light bg-background/60 p-4 dark:border-border-dark">
          <p className="text-xs font-bold uppercase tracking-wider text-foreground">
            What You Get in 20 Minutes:
          </p>
          <ul className="mt-2.5 space-y-2 text-xs text-foreground/75">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
              <span>Full review of your Target ICP, accounts list, and decision-maker filters.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
              <span>Technical domain deliverability &amp; SPF/DKIM/DMARC health audit.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
              <span>Transparent pipeline ROI forecast and 30-day pilot blueprint.</span>
            </li>
          </ul>
        </div>

        {/* Trust & Zero Pressure Promise */}
        <div className="flex items-center gap-2 rounded-xl bg-accent/5 p-3 text-xs text-foreground/75">
          <ShieldCheck className="h-4 w-4 text-accent shrink-0" />
          <span>Strict zero-pressure policy: 100% technical and strategic advice, zero aggressive sales closing.</span>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-4">
      {(provider === "cal.com" || provider === "calendly") && (
        <div className="overflow-hidden rounded-2xl border border-border-light shadow-sm dark:border-border-dark">
          <iframe
            src={url}
            title="Book a discovery call"
            className="h-135 w-full"
            loading="lazy"
            style={{ border: 0 }}
            allow="fullscreen; autoplay; payment"
          />
        </div>
      )}

      <div className="mt-3 flex items-center gap-2">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-semibold text-accent hover:underline"
        >
          Open direct calendar schedule in a new window
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

export function CalendarNote() {
  if (siteConfig.calendarUrl) return null;

  return (
    <div className="mt-3 flex items-center gap-2 text-[11px] text-foreground/55">
      <Sparkles className="h-3 w-3 text-accent" />
      <span>Responses guaranteed within 4 business hours with direct Google Calendar invite.</span>
    </div>
  );
}
