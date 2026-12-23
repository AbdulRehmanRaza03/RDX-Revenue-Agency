import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, ArrowRight, Check, ChevronDown } from "lucide-react";
import { CtaButtons } from "@/components/ui/cta-buttons";
import { siteConfig } from "@/lib/siteConfig";
import { cn } from "@/lib/utils";

/* Shared building blocks for inner pages: services, industries, markets, company pages. */

type Crumb = { label: string; href?: string };

export function PhotoHero({
  crumbs,
  eyebrow,
  title,
  lead,
  image,
  imageAlt,
  chips,
  children,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: React.ReactNode;
  lead: React.ReactNode;
  image: string;
  imageAlt: string;
  chips?: string[];
  children?: React.ReactNode;
}) {
  const trail: Crumb[] = [{ label: "Home", href: "/" }, ...crumbs];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: `${siteConfig.siteUrl}${c.href === "/" ? "" : c.href}` } : {}),
    })),
  };
  return (
    <header className="relative isolate overflow-hidden border-b border-border-light bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:pb-20 lg:pt-14">
        <div className="lg:col-span-6">
          <nav aria-label="Breadcrumb" className="mb-7">
            <ol className="flex flex-wrap items-center gap-1.5 text-[14px] text-foreground/55">
              {trail.map((c, i) => (
                <li key={`${c.label}-${i}`} className="flex items-center gap-1.5">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {c.href && i < trail.length - 1 ? (
                    <Link href={c.href} className="hover:text-accent">{c.label}</Link>
                  ) : (
                    <span aria-current={i === trail.length - 1 ? "page" : undefined} className="text-foreground/80">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          {eyebrow && (
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-blue-tint px-4 py-1.5 text-[14px] font-semibold text-accent-hover">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              {eyebrow}
            </p>
          )}
          <h1 className="font-display text-[2.4rem] font-extrabold leading-[1.04] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.6rem]">
            {title}
          </h1>
          <div className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/70 sm:text-xl">{lead}</div>
          {chips && chips.length > 0 && (
            <ul className="mt-7 flex flex-wrap gap-2">
              {chips.map((c) => (
                <li key={c} className="rounded-full border border-border-light bg-paper px-3.5 py-1.5 text-[14px] font-medium text-foreground/75">{c}</li>
              ))}
            </ul>
          )}
          <div className="mt-9">{children ?? <CtaButtons align="left" size="lg" />}</div>
        </div>
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-paper shadow-[0_50px_100px_-50px_rgb(8_11_17/0.55)]">
            <Image src={image} alt={imageAlt} fill priority quality={88} sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" />
          </div>
        </div>
      </div>
    </header>
  );
}

export function SectionHeading({ title, lead, center, light }: { title: React.ReactNode; lead?: React.ReactNode; center?: boolean; light?: boolean }) {
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center")}>
      <h2 className={cn("font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] sm:text-[2.6rem]", light ? "text-white" : "text-foreground")}>{title}</h2>
      {lead && <p className={cn("mt-4 text-lg leading-relaxed", light ? "text-white/70" : "text-foreground/65")}>{lead}</p>}
    </div>
  );
}

export function ProblemBand({ title, lead, problems }: { title: string; lead?: string; problems: { title: string; body: string }[] }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-20 text-white sm:py-24">
      <div aria-hidden="true" className="rdx-grid absolute inset-0 -z-10 opacity-25" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title={title} lead={lead} light />
        <ul className={cn("mt-12 grid gap-5", problems.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3")}>
          {problems.map((p) => (
            <li key={p.title} className="rounded-2xl border border-white/12 bg-white/[0.05] p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-500/15 text-rose-300">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold tracking-tight">{p.title}</h3>
              <p className="mt-2.5 text-[16px] leading-relaxed text-white/70">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** A real sequence of steps, so numbered. Each step shows what it hands over. */
export function StepsTimeline({ title, lead, steps }: { title: string; lead?: string; steps: { title: string; body: string; output?: string }[] }) {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading title={title} lead={lead} />
          </div>
        </div>
        <ol className="relative lg:col-span-8">
          <div aria-hidden="true" className="absolute bottom-6 left-[1.45rem] top-6 w-0.5 bg-gradient-to-b from-accent via-accent/40 to-verified" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative flex gap-6 pb-8 last:pb-0">
              <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent font-display text-lg font-bold text-white ring-8 ring-white">
                {i + 1}
              </span>
              <div className="flex-1 rounded-2xl border border-border-light bg-paper p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-bold tracking-tight text-foreground">{s.title}</h3>
                  {s.output && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[13px] font-semibold text-verified ring-1 ring-verified/25">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                      {s.output}
                    </span>
                  )}
                </div>
                <p className="mt-2.5 text-[16px] leading-relaxed text-foreground/70">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function VideoBand({ src, caption, poster }: { src: string; caption: string; poster?: string }) {
  return (
    <section className="bg-white px-4 pb-20 sm:px-6 lg:px-8">
      <figure className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-ink">
        <video className="aspect-[21/9] w-full object-cover opacity-80" autoPlay muted loop playsInline preload="metadata" poster={poster} aria-hidden="true">
          <source src={src} type="video/mp4" />
        </video>
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent px-8 pb-8 pt-20 font-display text-2xl font-bold tracking-tight text-white sm:px-12 sm:text-3xl">
          {caption}
        </figcaption>
      </figure>
    </section>
  );
}

export function CheckList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("space-y-3.5", className)}>
      {items.map((d) => (
        <li key={d} className="flex gap-3 text-[16px] leading-snug text-foreground/80">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-verified">
            <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} aria-hidden="true" />
          </span>
          {d}
        </li>
      ))}
    </ul>
  );
}

export function FaqList({ faqs, title = "Common questions" }: { faqs: { q: string; a: string }[]; title?: string }) {
  if (faqs.length === 0) return null;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section className="border-t border-border-light bg-white py-20 sm:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <SectionHeading title={title} lead="Something else on your mind? Ask us on a free 30-minute call." />
        </div>
        <div className="divide-y divide-border-light border-y border-border-light lg:col-span-8">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[18px] font-semibold text-foreground">
                {f.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="mt-3 max-w-3xl text-[16px] leading-relaxed text-foreground/70">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBand({ title, lead, image }: { title: string; lead: string; image?: string }) {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-accent px-7 py-14 text-white sm:px-12 sm:py-16 lg:px-16">
        {image && <Image src={image} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-20 mix-blend-luminosity" />}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-accent via-accent/95 to-accent/70" />
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.025em] sm:text-5xl">{title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/85">{lead}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link href={siteConfig.primaryCta.href} className="inline-flex h-13 items-center justify-center rounded-md bg-white px-7 text-[16px] font-semibold text-ink hover:bg-blue-tint">
              {siteConfig.primaryCta.label}
            </Link>
            <Link href="/pricing" className="inline-flex h-13 items-center justify-center gap-2 rounded-md border border-white/40 px-7 text-[16px] font-semibold text-white hover:border-white">
              See pricing <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ImageSplit({ image, alt, title, children, reverse, tone = "paper" }: { image: string; alt: string; title: React.ReactNode; children: React.ReactNode; reverse?: boolean; tone?: "paper" | "white" }) {
  return (
    <section className={cn("py-20 sm:py-24", tone === "paper" ? "bg-paper" : "bg-white")}>
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className={cn("relative aspect-[4/3] overflow-hidden rounded-[1.75rem] shadow-[0_40px_80px_-45px_rgb(8_11_17/0.5)]", reverse && "lg:order-2")}>
          <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 45vw, 100vw" quality={85} className="object-cover" />
        </div>
        <div>
          <h2 className="font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-foreground sm:text-[2.5rem]">{title}</h2>
          <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-foreground/70">{children}</div>
        </div>
      </div>
    </section>
  );
}
