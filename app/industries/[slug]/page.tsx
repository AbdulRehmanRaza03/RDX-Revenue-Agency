import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, CheckCircle2, Users } from "lucide-react";
import { industries } from "@/lib/industries";
import { Reveal } from "@/components/ui/reveal";
import { CtaButtons } from "@/components/ui/cta-buttons";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = industries.find((i) => i.slug === slug);
  if (!industry) return {};
  return {
    title: `${industry.name} Lead Generation`,
    description: `B2B lead generation for ${industry.name}. ${industry.tagline}. Tailored prospect research and personalized outreach.`,
    alternates: { canonical: `/industries/${industry.slug}` },
  };
}

export default async function IndustryDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const industry = industries.find((i) => i.slug === slug);
  if (!industry) notFound();

  return (
    <div className="bg-background">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-1 text-sm text-foreground/60">
            <li><Link href="/" className="hover:text-foreground">Home</Link></li>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <li><Link href="/industries" className="hover:text-foreground">Industries</Link></li>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <li aria-current="page" className="text-foreground">{industry.name}</li>
          </ol>
        </nav>

        {/* Hero image */}
        <Reveal>
          <div className="relative h-56 overflow-hidden rounded-xl border border-border-light dark:border-border-dark">
            <Image
              src={industry.image}
              alt={industry.name}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-primary-dark/70 to-transparent" />
            <div className="absolute bottom-0 p-6 text-white">
              <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {industry.name}
              </h1>
              <p className="mt-1 text-sm text-zinc-200">{industry.tagline}</p>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <p className="mt-6 text-lg leading-relaxed text-foreground/80">
            {industry.description}
          </p>
        </Reveal>

        {/* Challenges */}
        <Reveal>
          <h2 className="mt-12 font-display text-2xl font-bold text-foreground">
            Typical business challenges
          </h2>
          <ul className="mt-4 flex flex-col gap-2">
            {industry.challenges.map((c) => (
              <li key={c} className="flex items-start gap-3 rounded-lg border border-border-light bg-surface-light p-4 dark:border-border-dark dark:bg-surface-dark">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <span className="text-foreground/80">{c}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Decision makers */}
        <Reveal>
          <h2 className="mt-12 font-display text-2xl font-bold text-foreground">
            Decision-makers we target
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {industry.decisionMakers.map((dm) => (
              <span key={dm} className="inline-flex items-center gap-2 rounded-full border border-border-light bg-surface-light px-4 py-2 text-sm text-foreground/80 dark:border-border-dark dark:bg-surface-dark">
                <Users className="h-4 w-4 text-accent" aria-hidden="true" />
                {dm}
              </span>
            ))}
          </div>
        </Reveal>

        {/* RDX approach */}
        <Reveal>
          <h2 className="mt-12 font-display text-2xl font-bold text-foreground">
            How RDX approaches {industry.name.toLowerCase()} research
          </h2>
          <ul className="mt-4 flex flex-col gap-2">
            {industry.approach.map((a) => (
              <li key={a} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span className="text-foreground/80">{a}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12"><CtaButtons align="left" /></div>
        </Reveal>
      </div>
    </div>
  );
}
