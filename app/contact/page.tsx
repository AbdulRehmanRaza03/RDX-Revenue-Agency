import type { Metadata } from "next";
import * as React from "react";
import Image from "next/image";
import { Mail, Linkedin, Clock, ShieldCheck, CheckCircle2, MessageSquare, Sparkles } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Calendar, CalendarNote } from "@/components/contact/Calendar";
import { siteConfig } from "@/lib/siteConfig";
import { images } from "@/lib/images";
import { founder } from "@/lib/founder";

export const metadata: Metadata = {
  title: "Book a Strategy Session & Contact",
  description:
    "Schedule a 20-minute outbound architecture session with founder Abdul Rehman Raza. Review your ICP, technical deliverability, and qualified B2B lead generation roadmap.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-background py-16 sm:py-20">
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Page Header */}
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-3 py-1 text-xs font-semibold text-accent">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Direct Founder-Led Discovery</span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Let&apos;s Engineer Your Outbound Pipeline
            </h1>

            <p className="mt-4 text-base leading-relaxed text-foreground/75 sm:text-lg">
              Book a 20-minute discovery call or submit your project details below. We review your ideal customer profile, domain deliverability, and prospect criteria — providing genuine, actionable advice with zero automated fluff.
            </p>

            {/* Quick Guarantees Bar */}
            <div className="mt-6 flex flex-wrap gap-4 text-xs text-foreground/70">
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-accent" />
                Response within 4 business hours
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-accent" />
                Confidential &amp; NDA protected
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-accent" />
                Custom ICP analysis included
              </span>
            </div>
          </div>

          {/* Contextual Visual Card */}
          <div className="relative overflow-hidden rounded-2xl border border-border-light shadow-md dark:border-border-dark">
            <div className="relative h-64 w-full sm:h-72">
              <Image
                src={images.meeting}
                alt="Executive business strategy meeting"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-primary-dark/80 via-primary-dark/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/20 bg-primary-dark/85 p-3.5 backdrop-blur-md text-white">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent font-display text-xs font-bold text-white">
                    AR
                  </div>
                  <div>
                    <p className="text-xs font-semibold">
                      &quot;We don&apos;t pitch generic templates. Every strategy session examines your actual ICP and target TAM.&quot;
                    </p>
                    <p className="text-[11px] text-white/70">
                      — {founder.name}, {founder.title}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Interaction Area: Booking + Form */}
        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          {/* Left Column: Interactive Booking & Direct Channels */}
          <div className="flex flex-col gap-6">
            <div className="rounded-2xl border border-border-light bg-surface-light p-6 shadow-xs dark:border-border-dark dark:bg-surface-dark sm:p-8">
              <h2 className="font-display text-xl font-bold text-foreground">
                Reserve 20-Min Strategy Call
              </h2>
              <p className="mt-1 text-xs text-foreground/65">
                Direct consultation with our principal outbound engineer.
              </p>
              <Calendar />
              <CalendarNote />
            </div>

            {/* Direct Contact Channels Card */}
            <div className="rounded-2xl border border-border-light bg-surface-light p-6 shadow-xs dark:border-border-dark dark:bg-surface-dark">
              <h3 className="font-display text-base font-semibold text-foreground">
                Direct Channels &amp; Verification
              </h3>

              <div className="mt-4 space-y-3">
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="flex items-center gap-3 rounded-xl border border-border-light bg-background p-3.5 transition-colors hover:border-accent hover:text-accent dark:border-border-dark"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                    <Mail className="h-5 w-5 text-accent" />
                  </span>
                  <div>
                    <p className="text-xs text-foreground/55 font-medium">Direct Inbox</p>
                    <p className="text-sm font-semibold text-foreground">{siteConfig.contactEmail}</p>
                  </div>
                </a>

                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-border-light bg-background p-3.5 transition-colors hover:border-accent hover:text-accent dark:border-border-dark"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                    <Linkedin className="h-5 w-5 text-accent" />
                  </span>
                  <div>
                    <p className="text-xs text-foreground/55 font-medium">Founder Verified Profile</p>
                    <p className="text-sm font-semibold text-foreground">Connect on LinkedIn →</p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Contact & Discovery Form */}
          <div className="flex flex-col gap-6">
            <React.Suspense
              fallback={
                <div className="rounded-xl border border-border-light bg-surface-light p-6 text-sm text-foreground/60 dark:border-border-dark dark:bg-surface-dark">
                  Loading contact form...
                </div>
              }
            >
              <ContactForm />
            </React.Suspense>

            {/* What to Prepare Card */}
            <div className="rounded-2xl border border-accent/20 bg-accent/5 p-6 sm:p-7">
              <h3 className="flex items-center gap-2 font-display text-base font-bold text-foreground">
                <MessageSquare className="h-4 w-4 text-accent" />
                <span>How to Prepare for Our Strategy Call</span>
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-xs text-foreground/75 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="font-bold text-accent">1.</span>
                  <span><strong>Target Geography &amp; Vertical:</strong> Have a general sense of the industries and countries you want to penetrate.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-accent">2.</span>
                  <span><strong>Average Contract Value (ACV):</strong> Knowing your deal size helps us calculate pipeline targets and ROI.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-accent">3.</span>
                  <span><strong>Current Sending Setup:</strong> Let us know if you already have secondary domains or are starting fresh.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
