import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, Check, Clock, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { photos } from "@/lib/photos";

const pilotIncludes = [
  "A defined ICP and target account list",
  "Up to 300 researched, verified prospects",
  "Personalized sequences from separate sending domains",
  "Weekly reports and an end-of-pilot review",
];

const callAgenda = [
  { icon: CalendarCheck, text: "Your ICP and the accounts worth targeting first" },
  { icon: ShieldCheck, text: "Domain and inbox setup, so nothing hurts your main domain" },
  { icon: Clock, text: "A realistic 30-day plan — or an honest no if outbound isn't right" },
];

/** Closing call to action: split card — photo on one side, the offer on the other. */
export function FinalCta() {
  return (
    <section aria-labelledby="final-cta-heading" className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-accent text-white shadow-[0_60px_120px_-60px_rgb(11_95_255/0.7)] lg:grid-cols-12">
        <div className="relative min-h-[300px] lg:col-span-5 lg:min-h-full">
          <Image
            src={photos.dealHandshake}
            alt="Two business partners shaking hands across a meeting table"
            fill
            quality={88}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-accent/30" />
          <div className="absolute inset-x-6 bottom-6 rounded-2xl bg-white p-6 text-foreground shadow-xl sm:inset-x-8 sm:bottom-8">
            <p className="font-display text-lg font-bold tracking-tight">The $500 pilot includes</p>
            <ul className="mt-4 space-y-2.5">
              {pilotIncludes.map((item) => (
                <li key={item} className="flex gap-2.5 text-[15px] leading-snug text-foreground/80">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-verified">
                    <Check className="h-3 w-3 text-white" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative px-7 py-14 sm:px-12 sm:py-16 lg:col-span-7 lg:px-14 lg:py-20">
          <div aria-hidden="true" className="rdx-grid absolute inset-0 -z-0 opacity-20" />
          <div className="relative">
            <h2
              id="final-cta-heading"
              className="font-display text-4xl font-extrabold leading-[1.03] tracking-[-0.03em] sm:text-[3.4rem]"
            >
              Your next 30 days of outbound, planned on one call.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">
              A free 30-minute strategy call with our founder. You leave with a
              plan you can use — whether or not you work with us.
            </p>

            <ul className="mt-9 space-y-4">
              {callAgenda.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="pt-2 text-[17px] leading-snug text-white/90">{text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href={siteConfig.primaryCta.href}
                className="inline-flex h-13 items-center justify-center rounded-md bg-white px-7 text-[16px] font-semibold text-ink transition-colors hover:bg-blue-tint"
              >
                {siteConfig.primaryCta.label}
              </Link>
              <Link
                href={siteConfig.secondaryCta.href}
                className="inline-flex h-13 items-center justify-center rounded-md border border-white/40 px-7 text-[16px] font-semibold text-white transition-colors hover:border-white"
              >
                {siteConfig.secondaryCta.label}
              </Link>
            </div>
            <p className="mt-6 text-[15px] text-white/70">
              Paid pilot, not a free trial. No long-term contract.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
