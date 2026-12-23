import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { RoiProjection } from "@/components/roi/RoiProjection";

export const metadata: Metadata = {
  title: "B2B Lead Generation ROI Calculator",
  description:
    "Estimate meetings, cost per meeting, pipeline value, revenue and ROI from an RDX outbound campaign over three years, based on your deal size, close rate and sales cycle.",
  alternates: { canonical: "/roi-calculator" },
};

const steps = [
  {
    title: "Meetings",
    body: "Researched prospects per month × a meeting rate based on your industry and the size of companies you target. The rate improves as each round of testing sharpens targeting and copy.",
  },
  {
    title: "Pipeline value",
    body: "Every meeting is valued at your average deal size, so you can see the opportunity each quarter creates.",
  },
  {
    title: "Revenue",
    body: "Meetings convert at your close rate, and revenue arrives only after your sales cycle — so early quarters show investment before return.",
  },
  {
    title: "Return on investment",
    body: "Revenue compared with the package price for each year. Longer campaigns cost less per meeting and return more.",
  },
];

export default function RoiCalculatorPage() {
  return (
    <div className="bg-paper">
      <PageHeader
        crumbs={[{ label: "ROI calculator" }]}
        title="What could outbound return for you?"
        lead="Estimate meetings, pipeline, revenue and ROI from an RDX campaign over three years — using your own deal size, close rate and sales cycle."
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <RoiProjection />
      </section>
      <section className="border-t border-border-light bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">How the estimate works</h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-border-light bg-paper p-7">
                <span className="font-display text-3xl font-extrabold text-accent">{i + 1}</span>
                <p className="mt-4 text-[18px] font-semibold text-foreground">{s.title}</p>
                <p className="mt-2 text-[16px] leading-relaxed text-foreground/65">{s.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-3xl text-[15px] leading-relaxed text-foreground/60">
            These are planning estimates, not guarantees. Real results depend on your market, offer and sales process —
            we review your numbers with you on the strategy call before recommending a package.
          </p>
        </div>
      </section>
    </div>
  );
}
