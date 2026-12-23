import type { Metadata } from "next";
import { MailX, ShieldCheck, Clock } from "lucide-react";
import { OptOutForm } from "@/components/contact/OptOutForm";
import { legalConfig } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Stop Our Emails (Opt-Out) & Data Requests",
  description:
    "Received an email from RDX Revenue Agency and don’t want more? Opt out in one step, or ask what data we hold about you or for it to be deleted.",
  alternates: { canonical: "/opt-out" },
  robots: { index: false, follow: true },
};

const steps = [
  {
    icon: MailX,
    title: "You ask once",
    text: "Enter the email address we contacted. No account, no reason needed.",
  },
  {
    icon: ShieldCheck,
    title: "You’re blocked everywhere",
    text: "The address goes on our permanent do-not-contact list for every client campaign, not just one.",
  },
  {
    icon: Clock,
    title: "Fast confirmation",
    text: "Opt-outs take effect within 2 business days. Data access or deletion requests are answered within 5 business days.",
  },
];

export default function OptOutPage() {
  return (
    <div className="bg-background">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Don’t want to hear from us? Opt out here.
        </h1>
        <p className="mt-4 text-[17px] leading-relaxed text-foreground/70">
          {legalConfig.entityName} sends business emails on behalf of B2B companies. If you received one of our
          emails and would rather not get more, this page stops them. You can also ask what personal data we hold
          about you, or ask us to delete it.
        </p>

        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl border border-border-light bg-paper p-5">
              <Icon className="h-6 w-6 text-accent" aria-hidden="true" />
              <p className="mt-3 font-semibold text-foreground">{title}</p>
              <p className="mt-1.5 text-[15px] leading-relaxed text-foreground/65">{text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 rounded-2xl border border-border-light bg-white p-6 shadow-sm sm:p-8">
          <OptOutForm />
        </div>

        <div className="mt-8 space-y-3 text-[15px] leading-relaxed text-foreground/65">
          <p>
            Prefer email? Write to{" "}
            <a href={`mailto:${legalConfig.contactEmail}`} className="text-accent underline">
              {legalConfig.contactEmail}
            </a>{" "}
            or simply reply “unsubscribe” to any of our messages.
          </p>
          <p>
            We keep only the details needed to make sure you are never contacted again. Read how we run outreach in
            our{" "}
            <a href="/acceptable-use-and-anti-spam" className="text-accent underline">
              anti-spam policy
            </a>{" "}
            and how we handle data in our{" "}
            <a href="/privacy-policy" className="text-accent underline">
              privacy policy
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
