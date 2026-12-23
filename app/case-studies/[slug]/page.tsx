import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { caseStudies } from "@/lib/social-proof";
import { CtaButtons } from "@/components/ui/cta-buttons";
import { siteConfig } from "@/lib/siteConfig";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const published = () => caseStudies.filter((c) => c.approved && c.nameUseConsent);

export function generateStaticParams() {
  return published().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const cs = published().find((c) => c.slug === slug);
  if (!cs) return {};
  return {
    title: `Case Study: ${cs.industry} — ${cs.markets?.join(" & ") ?? "B2B"} Lead Generation`,
    description: cs.summary.slice(0, 158),
    alternates: { canonical: `/case-studies/${cs.slug}` },
    openGraph: { type: "article", title: cs.title, description: cs.summary },
  };
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const cs = published().find((c) => c.slug === slug);
  if (!cs) notFound();

  const url = `${siteConfig.siteUrl}/case-studies/${cs.slug}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: cs.title,
      description: cs.summary,
      about: cs.industry,
      url,
      author: { "@type": "Organization", name: siteConfig.brandName, url: siteConfig.siteUrl },
      publisher: {
        "@type": "Organization",
        name: siteConfig.brandName,
        logo: { "@type": "ImageObject", url: `${siteConfig.siteUrl}/logo-full.png` },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.siteUrl },
        { "@type": "ListItem", position: 2, name: "Case studies", item: `${siteConfig.siteUrl}/case-studies` },
        { "@type": "ListItem", position: 3, name: cs.title },
      ],
    },
  ];

  const facts = [
    { label: "Client", value: cs.client ?? cs.industry },
    { label: "Industry", value: cs.industry },
    { label: "Target markets", value: cs.markets?.join(" & ") ?? "—" },
    { label: "Engagement", value: `${cs.services?.length ?? cs.deliverables.length} services, ${cs.phases?.length ?? 4} phases` },
  ];

  return (
    <article className="bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Header */}
      <header className="relative isolate overflow-hidden bg-ink text-white">
        {cs.image && (
          <Image
            src={cs.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover object-right opacity-60"
          />
        )}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/30" />
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-[14px] text-white/55">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/case-studies" className="hover:text-white">Case studies</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white/80">{cs.industry}</li>
            </ol>
          </nav>
          <p className="mt-12 text-[15px] font-medium text-white/65">Case study · {cs.industry}</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-extrabold leading-[1.03] tracking-[-0.03em] sm:text-6xl">
            {cs.title.charAt(0).toUpperCase() + cs.title.slice(1)}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">{cs.summary}</p>

          <dl className="mt-12 grid max-w-5xl gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="bg-ink/85 p-5 backdrop-blur">
                <dt className="text-[13px] text-white/50">{f.label}</dt>
                <dd className="mt-1.5 font-semibold leading-snug">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {/* Challenge */}
      {cs.challenges && (
        <section aria-labelledby="challenge" className="py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-4">
              <h2 id="challenge" className="font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-foreground">
                The business challenge
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-foreground/65">{cs.challenge}</p>
            </div>
            <ul className="grid gap-px overflow-hidden rounded-xl border border-border-light bg-border-light sm:grid-cols-2 lg:col-span-8">
              {cs.challenges.map((c) => (
                <li key={c.title} className="bg-white p-7">
                  <h3 className="font-display text-xl font-bold tracking-tight text-foreground">{c.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-foreground/65">{c.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Strategy & execution — a real sequence, so it is numbered */}
      {cs.phases && (
        <section aria-labelledby="strategy" className="border-y border-border-light bg-paper py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 id="strategy" className="max-w-2xl font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-foreground">
              Our strategy and execution
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground/65">{cs.approach}</p>

            <ol className="mt-14 space-y-4">
              {cs.phases.map((p, i) => (
                <li key={p.title} className="grid gap-6 rounded-xl border border-border-light bg-white p-7 sm:p-9 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <p className="text-[14px] font-semibold text-accent">Phase {i + 1}</p>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground">{p.title}</h3>
                  </div>
                  <div className="lg:col-span-8">
                    <p className="text-[16px] leading-relaxed text-foreground/75">{p.body}</p>
                    {p.points && (
                      <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                        {p.points.map((pt) => (
                          <li key={pt} className="flex gap-2.5 text-[15px] text-foreground/80">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Deliverable figure: the database format (contact data masked) */}
      <section aria-labelledby="deliverable" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="deliverable" className="font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-foreground">
            What the client received
          </h2>
          <figure className="mt-10 overflow-hidden rounded-xl border border-border-light shadow-[0_30px_60px_-30px_rgb(8_11_17/0.3)]">
            <div className="flex items-center justify-between border-b border-border-light bg-paper px-5 py-3">
              <span className="font-mono text-[12px] text-foreground/60">prospect-database-usa-uk.xlsx</span>
              <span className="text-[12px] font-semibold text-verified">Decision-makers verified</span>
            </div>
            <div className="overflow-x-auto bg-white">
              <table className="w-full min-w-[760px] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-border-light text-foreground/55">
                    {["Company", "Industry", "Location", "Size", "Decision-maker", "Designation", "LinkedIn", "Business email"].map((h) => (
                      <th key={h} className="px-4 py-3 font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-light">
                  {[
                    ["Software company", "SaaS", "Austin, US", "45", "Founder & CEO"],
                    ["IT services firm", "IT services", "Manchester, UK", "80", "Managing Director"],
                    ["Product studio", "Software dev", "Denver, US", "22", "Co-Founder"],
                    ["Tech consultancy", "IT consulting", "London, UK", "60", "Head of Technology"],
                    ["Digital agency", "Web development", "Chicago, US", "35", "Business Development Manager"],
                  ].map((r, i) => (
                    <tr key={i}>
                      <td className="px-4 py-3 font-medium text-foreground">{r[0]}</td>
                      <td className="px-4 py-3 text-foreground/70">{r[1]}</td>
                      <td className="px-4 py-3 text-foreground/70">{r[2]}</td>
                      <td className="px-4 py-3 text-foreground/70">{r[3]}</td>
                      <td className="px-4 py-3"><span className="inline-block h-2.5 w-24 rounded-full bg-foreground/10" /></td>
                      <td className="px-4 py-3 text-foreground/80">{r[4]}</td>
                      <td className="px-4 py-3 text-accent">Profile</td>
                      <td className="px-4 py-3 font-mono text-foreground/60">•••••@•••••.com</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <figcaption className="border-t border-border-light bg-paper px-5 py-3 text-[13px] text-foreground/60">
              The database format delivered to the client. Rows shown are representative; company names, people and contact details are masked to protect the client and its prospects.
            </figcaption>
          </figure>

          {cs.services && (
            <div className="mt-14">
              <h3 className="text-[15px] font-semibold text-foreground" style={{ fontStretch: "100%" }}>Services delivered</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {cs.services.map((s) => (
                  <li key={s} className="rounded-full border border-border-light px-3.5 py-1.5 text-[14px] text-foreground/80">{s}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Outcomes */}
      {cs.outcomes && (
        <section aria-labelledby="outcomes" className="bg-ink py-20 text-white sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 id="outcomes" className="max-w-2xl font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em]">
              Project outcomes
            </h2>
            <ul className="mt-12 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
              {cs.outcomes.map((o) => (
                <li key={o.title} className="bg-ink p-7">
                  <Check className="h-5 w-5 text-verified" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-xl font-bold tracking-tight">{o.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-white/65">{o.body}</p>
                </li>
              ))}
              <li className="flex flex-col justify-between bg-accent p-7">
                <p className="font-display text-xl font-bold tracking-tight">Want the same workflow for your team?</p>
                <Link href="/contact" className="mt-6 inline-flex h-11 w-fit items-center rounded-md bg-white px-5 text-[15px] font-semibold text-ink">
                  Book a strategy call
                </Link>
              </li>
            </ul>
          </div>
        </section>
      )}

      {/* Impact + takeaway */}
      <section aria-labelledby="impact" className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <h2 id="impact" className="font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-foreground">
              Business impact
            </h2>
            <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-foreground/75">
              {(cs.impact ?? [cs.result]).map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
          {cs.takeaway && (
            <blockquote className="relative self-start border-l-4 border-accent pl-8 lg:col-span-5 lg:col-start-8">
              <p className="font-display text-2xl font-bold leading-snug tracking-tight text-foreground sm:text-3xl">
                {cs.takeaway}
              </p>
              <footer className="mt-5 text-[15px] text-foreground/55">Key takeaway</footer>
            </blockquote>
          )}
        </div>
      </section>

      <section className="border-t border-border-light bg-paper py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="max-w-2xl font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Looking to reach your next customers?
          </h2>
          <p className="mt-4 max-w-xl text-lg text-foreground/65">
            We identify the right prospects, connect you with decision-makers and build a stronger outbound pipeline.
          </p>
          <CtaButtons className="mt-8" align="left" />
        </div>
      </section>
    </article>
  );
}
