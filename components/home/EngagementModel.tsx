import Link from "next/link";
import { Check, Handshake, Layers } from "lucide-react";
import { partnershipModels, pricingPackages } from "@/lib/pricing";
import { cn } from "@/lib/utils";

/**
 * Packages: three published plans (pilot, growth, scale) plus the two
 * partnership options — white-label for agencies and a commission-based
 * model. Full terms live on /pricing.
 */
const planLines: Partial<Record<string, string>> = {
  pilot: "Test outbound on your market for 30 days before any monthly commitment.",
  growth: "A steady monthly flow of verified prospects and booked conversations.",
  scale: "Higher volume across more segments, markets and decision-makers.",
};

export function EngagementModel() {
  const whiteLabel = partnershipModels.find((p) => p.id === "agency");
  const commission = partnershipModels.find((p) => p.id === "commission");

  return (
    <section aria-labelledby="pricing-heading" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2
              id="pricing-heading"
              className="font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-foreground sm:text-5xl"
            >
              Packages that grow with your pipeline.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-foreground/70 sm:text-xl">
              Start with a paid 30-day pilot, then move to a monthly plan — or
              partner with us to deliver outbound for your own clients. All
              prices in USD, no long-term contracts.
            </p>
          </div>
          <Link
            href="/pricing"
            className="shrink-0 text-[16px] font-semibold text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
          >
            Full pricing and terms
          </Link>
        </div>

        {/* Plans — Growth is the highlighted, recommended plan */}
        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3 lg:gap-0">
          {pricingPackages.map((pkg) => {
            const featured = pkg.recommended;
                        return (
              <div
                key={pkg.id}
                className={cn(
                  "relative flex flex-col rounded-3xl p-8 sm:p-9",
                  featured
                    ? "z-10 bg-ink text-white shadow-[0_50px_100px_-40px_rgb(11_95_255/0.7)] ring-2 ring-accent lg:-my-6 lg:py-14"
                    : "border border-border-light bg-paper lg:first:rounded-r-none lg:last:rounded-l-none"
                )}
              >
                {featured && (
                  <>
                    <div aria-hidden="true" className="rdx-grid absolute inset-0 rounded-3xl opacity-20" />
                    <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-accent px-5 py-1.5 text-[13px] font-bold text-white shadow-lg">
                      ★ Recommended
                    </span>
                  </>
                )}
                <div className="relative flex flex-1 flex-col">
                  <h3 className={cn("font-display text-2xl font-bold tracking-tight", featured ? "text-white" : "text-foreground")}>{pkg.name}</h3>
                  <p className={cn("mt-2 text-[16px] leading-relaxed", featured ? "text-white/70" : "text-foreground/65")}>{planLines[pkg.id] ?? pkg.shortLine}</p>
                  <p className="mt-7 flex items-baseline gap-2">
                    <span className={cn("font-display font-extrabold tracking-tight", featured ? "text-7xl text-white" : "text-6xl text-foreground")}>{pkg.price}</span>
                    <span className={cn("text-[16px]", featured ? "text-white/60" : "text-foreground/65")}>{pkg.isOneTime ? "one time" : "/ month"}</span>
                  </p>
                  <p className={cn("mt-2 text-[16px] font-medium", featured ? "text-white/85" : "text-foreground/75")}>
                    Up to {pkg.prospectVolume.toLocaleString("en-US")} researched prospects
                    {pkg.isOneTime ? "" : " every month"}
                  </p>
                  {featured && (
                    <p className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-verified/20 px-3 py-1.5 text-[14px] font-semibold text-emerald-300">
                      2× the prospects of the pilot, plus cold calling
                    </p>
                  )}

                  <ul className={cn("mt-7 flex-1 space-y-3.5 border-t pt-7", featured ? "border-white/15" : "border-border-light")}>
                    {pkg.features
                      .filter((f) => !/^Up to .*prospect/i.test(f))
                      .map((f) => (
                        <li key={f} className={cn("flex gap-3 text-[16px]", featured ? "text-white/90" : "text-foreground/80")}>
                          <Check className={cn("mt-0.5 h-5 w-5 shrink-0", featured ? "text-emerald-300" : "text-accent")} aria-hidden="true" />
                          <span className={cn(/cold calling/i.test(f) && featured && "font-semibold text-white")}>{f}</span>
                        </li>
                      ))}
                  </ul>

                  <Link
                    href={pkg.ctaHref}
                    className={cn(
                      "mt-9 inline-flex h-14 items-center justify-center rounded-xl text-[16px] font-semibold transition-colors",
                      featured ? "bg-accent text-white hover:bg-white hover:text-ink" : "border border-foreground/20 bg-white text-foreground hover:border-foreground/50"
                    )}
                  >
                    {pkg.ctaLabel}
                  </Link>
                  {featured && <p className="mt-3 text-center text-[13px] text-white/55">Monthly plan · no long-term contract</p>}
                </div>
              </div>
            );
          })}
        </div>

        {/* Partnerships */}
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {[
            {
              model: whiteLabel,
              icon: Layers,
              title: "White-label partnership",
              tag: "For agencies",
              tone: "dark" as const,
              who: "Marketing agencies, software houses, IT and consulting firms",
              how: [
                { k: "Your brand", v: "We work under your name — your clients never see RDX." },
                { k: "Your clients", v: "Client ownership and confidentiality are written into the agreement." },
                { k: "Your margin", v: "Custom pricing by client volume, so outbound becomes a profitable service line." },
              ],
            },
            {
              model: commission,
              icon: Handshake,
              title: "Commission partnership",
              tag: "Performance-based",
              tone: "light" as const,
              who: "B2B companies with a proven offer and a clear deal size",
              how: [
                { k: "Shared risk", v: "Our compensation is linked to results from the meetings we book." },
                { k: "Clear rules", v: "Attribution, payment triggers and schedule agreed in writing first." },
                { k: "Aligned goals", v: "We are paid more only when your pipeline turns into closed deals." },
              ],
            },
          ].map(({ model, icon: Icon, title, tag, tone, who, how }) =>
            model ? (
              <div
                key={model.id}
                className={cn(
                  "relative flex flex-col overflow-hidden rounded-3xl p-8 sm:p-10",
                  tone === "dark" ? "bg-ink text-white" : "border-2 border-accent/25 bg-blue-tint text-foreground"
                )}
              >
                {tone === "dark" && <div aria-hidden="true" className="rdx-grid absolute inset-0 opacity-25" />}
                <div className="relative flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <span className={cn("flex h-14 w-14 items-center justify-center rounded-2xl", tone === "dark" ? "bg-accent text-white" : "bg-accent text-white")}>
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <span className={cn("rounded-full px-3.5 py-1.5 text-[13px] font-semibold", tone === "dark" ? "bg-white/10 text-white/85" : "bg-white text-accent-hover")}>{tag}</span>
                  </div>
                  <h3 className="mt-6 font-display text-[1.9rem] font-extrabold leading-tight tracking-tight">{title}</h3>
                  <p className={cn("mt-2 text-[16px] font-medium", tone === "dark" ? "text-[#8db4ff]" : "text-accent-hover")}>{who}</p>

                  <dl className="mt-7 space-y-4">
                    {how.map(({ k, v }) => (
                      <div key={k} className={cn("rounded-2xl p-4", tone === "dark" ? "bg-white/[0.06]" : "bg-white")}>
                        <dt className="text-[16px] font-bold">{k}</dt>
                        <dd className={cn("mt-1 text-[15px] leading-relaxed", tone === "dark" ? "text-white/70" : "text-foreground/70")}>{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <p className={cn("mt-7 text-[14px] font-semibold", tone === "dark" ? "text-white/60" : "text-foreground/65")}>What you get</p>
                  <ul className="mt-3 flex flex-1 flex-wrap content-start gap-2">
                    {model.features.slice(0, 7).map((f) => (
                      <li
                        key={f}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[14px]",
                          tone === "dark" ? "bg-white/10 text-white/90" : "bg-white text-foreground/80"
                        )}
                      >
                        <Check className="h-3.5 w-3.5 text-verified" strokeWidth={3} aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className={cn("mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-6", tone === "dark" ? "border-white/15" : "border-accent/20")}>
                    <p className="text-[17px] font-bold">Custom pricing</p>
                    <Link
                      href={model.ctaHref}
                      className={cn(
                        "inline-flex h-12 items-center rounded-md px-6 text-[15px] font-semibold transition-colors",
                        tone === "dark" ? "bg-white text-ink hover:bg-blue-tint" : "bg-accent text-white hover:bg-accent-hover"
                      )}
                    >
                      {model.ctaLabel}
                    </Link>
                  </div>
                </div>
              </div>
            ) : null
          )}
        </div>
      </div>
    </section>
  );
}
