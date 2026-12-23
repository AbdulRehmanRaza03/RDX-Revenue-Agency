import type { Metadata } from "next";
import * as React from "react";
import Image from "next/image";
import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { siteConfig } from "@/lib/siteConfig";
import { founder } from "@/lib/founder";
import { getAddressLines, getPhones } from "@/lib/contact-info";

export const metadata: Metadata = {
  title: "Book a Free B2B Lead Generation Strategy Call",
  description:
    "Book a free 30-minute B2B lead generation strategy call. We review your ICP, deliverability and outbound plan, and reply within 24 hours.",
  alternates: { canonical: "/contact" },
};

const steps = [
  {
    title: "Tell us about your business",
    body: "Two minutes: what you sell, who you sell to and where.",
  },
  {
    title: "We research your market",
    body: "Before the call we look at your ICP, competitors and domain setup.",
  },
  {
    title: "Get a 30-day plan on the call",
    body: "Target accounts, messaging angles and a clear recommendation — even if it's not us.",
  },
];

export default function ContactPage() {
  const phones = getPhones();
  const address = getAddressLines();

  return (
    <div className="bg-paper">
      <section className="relative isolate overflow-hidden border-b border-border-light">
        <div aria-hidden="true" className="rdx-grid-light absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" />
        <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:pb-24 lg:pt-20">
          {/* Left: what happens and who you talk to */}
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 rounded-full border border-border-light bg-white px-3.5 py-1.5 text-[14px] font-medium text-foreground/70">
              <span className="h-2 w-2 rounded-full bg-verified" aria-hidden="true" />
              Free 30-minute strategy call
            </p>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] text-foreground sm:text-[3.4rem]">
              Let&apos;s plan your next 30 days of pipeline.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-foreground/70 sm:text-xl">
              Tell us where you want to grow. We&apos;ll come to the call with a
              view on your market, your ideal buyers and the fastest way to
              reach them — and an honest answer on whether outbound fits.
            </p>

            <ol className="mt-10 space-y-6">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink font-display text-[16px] font-bold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-[18px] font-semibold text-foreground">{s.title}</p>
                    <p className="mt-1 text-[16px] leading-relaxed text-foreground/65">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Founder */}
            <div className="mt-10 flex items-center gap-4 rounded-2xl border border-border-light bg-white p-5">
              <Image
                src={founder.photoUrl}
                alt={founder.name}
                width={64}
                height={64}
                className="h-16 w-16 shrink-0 rounded-full object-cover"
              />
              <div>
                <p className="text-[17px] font-semibold text-foreground">You&apos;ll speak with {founder.name}</p>
                <p className="text-[15px] text-foreground/60">
                  {founder.title}, {siteConfig.brandName}
                </p>
              </div>
            </div>

            {/* Direct contact */}
            <ul className="mt-8 space-y-3 text-[16px]">
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <a href={`mailto:${siteConfig.emails.info}`} className="font-medium text-foreground hover:text-accent">
                  {siteConfig.emails.info}
                </a>
              </li>
              {phones.map((p) => (
                <li key={p.label} className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <a href={p.tel} className="font-medium text-foreground hover:text-accent">
                    {p.number}
                  </a>
                  <span className="text-foreground/50">{p.label}</span>
                </li>
              ))}
              {address && (
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <address className="not-italic text-foreground/80">
                    {address.map((l) => (
                      <span key={l} className="block">{l}</span>
                    ))}
                  </address>
                </li>
              )}
              <li className="flex items-center gap-3 text-foreground/65">
                <Clock className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                We reply within 24 hours
              </li>
            </ul>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-7">
            <React.Suspense
              fallback={
                <div className="rounded-3xl border border-border-light bg-white p-10 text-[16px] text-foreground/60">
                  Loading the form…
                </div>
              }
            >
              <ContactForm />
            </React.Suspense>
            <p className="mt-5 flex items-center justify-center gap-2 text-[14px] text-foreground/55">
              <ShieldCheck className="h-4 w-4 text-verified" aria-hidden="true" />
              Your details are used only to reply to you. We never share or sell them.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
