import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { Calendar, CalendarNote } from "@/components/contact/Calendar";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a discovery call or send us a message. We respond honestly and follow up with a qualified conversation.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="max-w-3xl">
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Contact us
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-foreground/70">
            Book a discovery call or send us a message. We will review your
            details and respond with a genuine, qualified conversation — not an
            automated pitch.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Discovery call (optional feature — Section 14.3) */}
          <div className="rounded-xl border border-border-light bg-surface-light p-6 dark:border-border-dark dark:bg-surface-dark">
            <h2 className="font-display text-lg font-semibold text-foreground">
              Book a discovery call
            </h2>
            <Calendar />
            <CalendarNote />
          </div>

          {/* Contact form (core feature) */}
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
