import type { Metadata } from "next";
import { BarChart3, FileSpreadsheet, Mail, Target } from "lucide-react";
import { CtaBand, PhotoHero, SectionHeading } from "@/components/sections/blocks";
import { LeadTable } from "@/components/portfolio/LeadTable";
import { icpExamples, leadAnatomy, sampleClient, sampleLeads, sampleReport, sampleSequence } from "@/lib/portfolio";
import { pexels } from "@/lib/photos";
import { baseUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Portfolio: Sample Leads, Emails and Reports",
  description:
    "See exactly what RDX Revenue Agency delivers: a sample B2B lead list with verified emails and buying signals, a lead record, a personalised email sequence, an ICP sheet and a weekly report.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "RDX Portfolio: sample leads and deliverables",
    description: "Sample lead list, lead record, email sequence, ICP sheet and weekly report from an RDX campaign.",
    url: "/portfolio",
  },
};

const contents = [
  { href: "#lead-list", icon: FileSpreadsheet, label: "Sample lead list" },
  { href: "#lead-record", icon: Target, label: "One lead in detail" },
  { href: "#sequence", icon: Mail, label: "Email sequence" },
  { href: "#report", icon: BarChart3, label: "Weekly report" },
];

export default function PortfolioPage() {
  const lead = leadAnatomy.lead;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "RDX Revenue Agency portfolio: sample deliverables",
    url: `${baseUrl}/portfolio`,
    description: "Sample lead list, lead record, email sequence, ICP sheet and weekly report. All names in the samples are fictional.",
    isPartOf: { "@type": "WebSite", name: "RDX Revenue Agency", url: baseUrl },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PhotoHero
        crumbs={[{ label: "Portfolio" }]}
        eyebrow="Portfolio"
        title="See what you get before you sign anything."
        lead="These are samples of the work we hand over in every campaign: the lead list, the research behind each lead, the emails we write and the report you receive each week. The people and companies in them are fictional, but the format, depth and checks are exactly what clients get."
        image={pexels(7653571)}
        imageAlt="Team reviewing charts and lead data together in an office"
        chips={["Verified emails", "Buying signals", "Personal first lines", "Weekly reporting"]}
      />

      <nav aria-label="On this page" className="border-b border-border-light bg-white">
        <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          {contents.map(({ href, icon: Icon, label }) => (
            <li key={href}>
              <a href={href} className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-paper px-4 py-2 text-[15px] font-semibold text-foreground hover:bg-blue-tint">
                <Icon className="h-4 w-4 text-accent" aria-hidden="true" /> {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* 1. Lead list */}
      <section id="lead-list" className="scroll-mt-24 bg-paper px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="A sample lead list"
            lead="In a client list, every row is a decision-maker at a company that matches the agreed ideal customer profile, with a checked email and a reason to reach out now. The rows below are fictional examples of that format. Filter by market or download the sample CSV to see every column."
          />
          <div className="mt-10">
            <LeadTable leads={sampleLeads} />
          </div>
          <dl className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ["Fit A or B", "A matches every rule in your ICP. B matches most of them and is worth testing."],
              ["Buying signal", "A recent event, such as hiring, funding or expansion, that makes the message timely."],
              ["Email status", "Every address is verified before sending. Risky catch-all domains are checked separately."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl border border-border-light bg-white p-5">
                <dt className="font-semibold text-foreground">{t}</dt>
                <dd className="mt-1.5 text-[15px] leading-relaxed text-foreground/75">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2. Lead record */}
      <section id="lead-record" className="scroll-mt-24 bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              title="One lead, fully researched"
              lead="A name and an email are not enough. Before anyone is contacted, our team checks why the company fits, who owns the decision and what to say first. This is what sits behind every row."
            />
          </div>
          <article className="rounded-2xl border border-border-light bg-paper p-6 sm:p-8 lg:col-span-7" aria-label={`Sample lead record: ${lead.contact}`}>
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border-light pb-5">
              <div>
                <p className="text-[13px] font-semibold text-foreground/70">{lead.id} · Sample record</p>
                <h3 className="mt-1 text-[22px] font-bold text-foreground">
                  {lead.contact}, {lead.title}
                </h3>
                <p className="text-[15px] text-foreground/75">
                  {lead.company} · {lead.industry} · {lead.employees} staff · {lead.location}
                </p>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-[13px] font-bold text-emerald-800">Fit {lead.fit}</span>
            </div>
            <dl className="mt-5 space-y-4">
              {leadAnatomy.fields.map((f) => (
                <div key={f.label} className="grid gap-1 sm:grid-cols-3 sm:gap-4">
                  <dt className="text-[14px] font-semibold text-foreground">{f.label}</dt>
                  <dd className="text-[15px] leading-relaxed text-foreground/80 sm:col-span-2">{f.value}</dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
      </section>

      {/* 3. Sequence */}
      <section id="sequence" className="scroll-mt-24 bg-paper px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="The emails we write for that lead"
            lead={`A short, personal sequence written for a fictional client, ${sampleClient.name}, which offers ${sampleClient.offer}. Each email is short, mentions something real about the prospect and asks one easy question.`}
          />
          <ol className="mt-10 grid gap-6 lg:grid-cols-3">
            {sampleSequence.map((e) => (
              <li key={e.step} className="flex flex-col rounded-2xl border border-border-light bg-white p-6">
                <p className="flex items-center justify-between text-[13px] font-semibold text-foreground/70">
                  <span>{e.step}</span>
                  <span className="rounded-full bg-blue-tint px-2.5 py-0.5 text-accent">{e.day}</span>
                </p>
                <p className="mt-3 text-[15px]">
                  <span className="font-semibold text-foreground">Subject:</span> <span className="text-foreground/85">{e.subject}</span>
                </p>
                <p className="mt-3 flex-1 whitespace-pre-line border-t border-border-light pt-3 text-[15px] leading-relaxed text-foreground/80">{e.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. ICP */}
      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="The ICP sheet we agree on first"
            lead="Before any research starts, we write down exactly who to target and who to leave out. Here are three examples from the industries we work with most."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {icpExamples.map((icp) => (
              <div key={icp.title} className="rounded-2xl border border-border-light bg-paper p-6">
                <h3 className="text-[18px] font-bold text-foreground">{icp.title}</h3>
                <dl className="mt-4 space-y-3">
                  {icp.rows.map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-[13px] font-semibold text-foreground/70">{k}</dt>
                      <dd className="text-[15px] text-foreground/85">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Report */}
      <section id="report" className="scroll-mt-24 bg-ink px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            light
            title="The weekly report you receive"
            lead="Every week you see what was done, what came back and what changes next. The numbers below are illustrative, to show the format. They are not a client result."
          />
          <p className="mt-8 text-[14px] font-semibold text-white/75">{sampleReport.week}</p>
          <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-5">
            {sampleReport.kpis.map((k) => (
              <div key={k.label} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                <dt className="text-[13px] text-white/75">{k.label}</dt>
                <dd className="mt-1 font-display text-3xl font-extrabold">{k.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
            <h3 className="text-[16px] font-bold">What we learned and what changes next week</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-white/80">
              {sampleReport.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Want a sample built for your market?"
        lead="Tell us who you sell to. On a short call we will walk through how we would build your list, which signals we would use and what the first month would look like."
      />
    </>
  );
}
