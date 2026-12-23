import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GraduationCap, Linkedin, Mail, MapPin } from "lucide-react";
import { CtaBand, SectionHeading } from "@/components/sections/blocks";
import { founder, journey, rdxResponsibilities } from "@/lib/founder";
import { siteConfig } from "@/lib/siteConfig";
import { baseUrl } from "@/lib/seo";
import { pexels, photos } from "@/lib/photos";

export const metadata: Metadata = {
  title: `${founder.name} — Founder of RDX Revenue Agency`,
  description: `${founder.name} is the founder of RDX Revenue Agency, a research-first B2B lead generation agency for SaaS, IT and technology companies.`,
  alternates: { canonical: "/founder" },
};

const principles = [
  { title: "Data before opinions", body: "Decide who to target from patterns in real customers, not gut feeling." },
  { title: "Build systems, not one-offs", body: "Every campaign should leave the client with a process that keeps working." },
  { title: "Say it plainly", body: "Clear reports and honest advice — including when outbound is not the right fit." },
];

export default function FounderPage() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: founder.name,
    jobTitle: founder.title,
    worksFor: { "@type": "Organization", name: siteConfig.brandName, url: baseUrl },
    description: founder.headline,
    knowsAbout: founder.expertise,
    image: `${baseUrl}${founder.photoUrl}`,
    address: { "@type": "PostalAddress", addressLocality: founder.location.city, addressCountry: founder.location.country },
    sameAs: [founder.social.linkedin, founder.social.instagram],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      <header className="relative isolate overflow-hidden bg-ink text-white">
        <div aria-hidden="true" className="rdx-grid absolute inset-0 -z-10 opacity-25" />
        <div aria-hidden="true" className="absolute -right-40 top-0 -z-10 h-[40rem] w-[40rem] rounded-full bg-accent/30 blur-[140px]" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24 lg:px-8">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="mb-7 text-[14px] text-white/55">
              <Link href="/" className="hover:text-white">Home</Link> / <Link href="/about" className="hover:text-white">About</Link> / <span className="text-white/85">Founder</span>
            </nav>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[14px] font-semibold">Founder, {siteConfig.brandName}</p>
            <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-6xl">{founder.name}</h1>
            <p className="mt-6 max-w-xl text-xl leading-relaxed text-white/75">
              Building outbound the way software is built: with data, clear processes and results you can measure.
            </p>
            <ul className="mt-8 flex flex-wrap gap-3 text-[15px] text-white/80">
              <li className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2"><MapPin className="h-4 w-4" aria-hidden="true" /> {founder.location.city}, {founder.location.country}</li>
              <li className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2"><GraduationCap className="h-4 w-4" aria-hidden="true" /> {founder.education.degree}</li>
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={siteConfig.primaryCta.href} className="inline-flex h-13 items-center rounded-md bg-white px-7 text-[16px] font-semibold text-ink hover:bg-blue-tint">Book a call with {founder.name.split(" ")[0]}</Link>
              <a href={founder.social.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex h-13 items-center gap-2 rounded-md border border-white/30 px-6 text-[16px] font-semibold hover:border-white">
                <Linkedin className="h-5 w-5" aria-hidden="true" /> LinkedIn
              </a>
              <a href={`mailto:${founder.email}`} className="inline-flex h-13 items-center gap-2 rounded-md border border-white/30 px-6 text-[16px] font-semibold hover:border-white">
                <Mail className="h-5 w-5" aria-hidden="true" /> Email
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-[2rem] ring-1 ring-white/15">
              <Image src={founder.photoUrl} alt={`${founder.name}, founder of ${siteConfig.brandName}`} fill priority sizes="(min-width: 1024px) 35vw, 90vw" className="object-cover" />
            </div>
          </div>
        </div>
      </header>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <SectionHeading title="The story" />
            <div className="mt-8 rounded-3xl bg-blue-tint p-8">
              <p className="text-[14px] font-semibold text-accent-hover">Focus areas</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {founder.expertise.map((e) => (
                  <li key={e} className="rounded-full bg-white px-3 py-1.5 text-[14px] font-medium">{e}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="space-y-5 text-[18px] leading-relaxed text-foreground/75 lg:col-span-7">
            {founder.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="The road to RDX" lead="From selling online to building software — and then a lead generation agency." />
          <ol className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div aria-hidden="true" className="absolute left-0 right-0 top-6 hidden h-0.5 bg-gradient-to-r from-accent/30 via-accent to-verified lg:block" />
            {journey.map((j, i) => (
              <li key={j.title} className="relative">
                <span className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full font-display text-lg font-bold text-white ring-8 ring-paper ${i === journey.length - 1 ? "bg-verified" : "bg-accent"}`}>{i + 1}</span>
                <div className="mt-5 rounded-2xl border border-border-light bg-white p-6">
                  <h3 className="font-display text-xl font-bold">{j.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-foreground/70">{j.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] shadow-[0_40px_80px_-45px_rgb(8_11_17/0.5)]">
            <Image src={pexels(5439481)} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div>
            <SectionHeading title={`What ${founder.name.split(" ")[0]} leads at RDX`} />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {rdxResponsibilities.map((r) => (
                <li key={r} className="rounded-xl border border-border-light bg-paper px-4 py-3 text-[15px] font-medium text-foreground/80">{r}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="How RDX is run" light />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {principles.map((p) => (
              <li key={p.title} className="rounded-2xl border border-white/12 bg-white/[0.05] p-7">
                <span className="block h-1 w-10 rounded-full bg-[#8db4ff]" aria-hidden="true" />
                <h3 className="mt-5 font-display text-xl font-bold">{p.title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-white/70">{p.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-wrap items-center gap-6 rounded-2xl border border-white/12 p-7">
            <GraduationCap className="h-10 w-10 text-[#8db4ff]" aria-hidden="true" />
            <div>
              <p className="font-display text-xl font-bold">{founder.education.degree}</p>
              <p className="text-white/65">{founder.education.institution} · {founder.education.period}</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand title={`Talk to ${founder.name.split(" ")[0]} directly.`} lead="Every first call is with the founder. Bring your offer and your target market — leave with a plan." image={photos.dealHandshake} />
    </>
  );
}
