import Link from "next/link";
import { CalendarCheck, Crosshair, MailCheck, ShieldCheck, LineChart } from "lucide-react";
import { processSteps } from "@/lib/content";

const icons = [Crosshair, ShieldCheck, MailCheck, LineChart];
const handoffs = [
  "Hands over: ICP + target accounts",
  "Hands over: verified contact list",
  "Hands over: live, personalized sequences",
  "Hands over: weekly report + next actions",
];

/**
 * How a campaign runs, on a dark band: four stages connected by a line with
 * a travelling pulse, ending in the outcome — a meeting on your calendar.
 * The pulse is disabled for visitors who prefer reduced motion.
 */
export function Pipeline() {
  return (
    <section aria-labelledby="process-heading" className="relative isolate overflow-hidden bg-ink py-24 text-white sm:py-28">
      <div aria-hidden="true" className="rdx-grid absolute inset-0 -z-10 opacity-30" />
      <div aria-hidden="true" className="absolute -top-40 left-1/2 -z-10 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-accent/25 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2
              id="process-heading"
              className="font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] sm:text-5xl"
            >
              From a target market to a booked meeting.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/70 sm:text-xl">
              Every campaign runs the same four stages, in this order. Nothing
              moves forward until the stage before it is checked.
            </p>
          </div>
          <Link
            href="/process"
            className="inline-flex h-12 shrink-0 items-center rounded-md border border-white/30 px-6 text-[16px] font-semibold text-white transition-colors hover:border-white"
          >
            See the full process
          </Link>
        </div>

        <ol className="relative mt-16 grid gap-6 lg:grid-cols-4 lg:gap-5">
          <div aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-10 hidden h-1 overflow-hidden rounded-full bg-white/10 lg:block">
            <div className="pipeline-pulse h-full w-1/4 rounded-full bg-gradient-to-r from-transparent via-[#8db4ff] to-transparent" />
          </div>

          {processSteps.map((step, i) => {
            const Icon = icons[i] ?? Crosshair;
            return (
              <li key={step.title} className="relative flex flex-col items-start lg:items-center lg:text-center">
                <span className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-accent text-white shadow-[0_0_0_8px_rgb(11_95_255/0.18),0_20px_40px_-12px_rgb(11_95_255/0.8)]">
                  <Icon className="h-8 w-8" aria-hidden="true" />
                  <span className="absolute -right-1 -top-1 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[14px] font-bold text-ink">
                    {i + 1}
                  </span>
                </span>
                <div className="mt-6 flex w-full flex-1 flex-col rounded-2xl border border-white/12 bg-white/[0.05] p-7 backdrop-blur-sm">
                  <h3 className="font-display text-2xl font-bold tracking-tight">{step.title}</h3>
                  <p className="mt-3 text-[17px] leading-relaxed text-white/70">{step.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2 lg:justify-center">
                    {step.deliverables.map((d) => (
                      <li key={d} className="rounded-full bg-white/10 px-3 py-1 text-[14px] text-white/85">
                        {d}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-auto pt-6 text-[14px] font-semibold text-[#8db4ff]">{handoffs[i]}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl border border-verified/40 bg-verified/10 px-6 py-6 text-center sm:flex-row sm:justify-center sm:text-left">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-verified">
            <CalendarCheck className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="text-[18px] font-semibold">
            The outcome: a qualified decision-maker on your sales team&rsquo;s calendar.
          </p>
        </div>
      </div>
    </section>
  );
}
