import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

const rows: { label: string; pilot: string | boolean; growth: string | boolean; scale: string | boolean }[] = [
  { label: "Researched prospects", pilot: "300 total", growth: "600 / month", scale: "1,000 / month" },
  { label: "Sending inboxes", pilot: "Up to 3", growth: "Up to 5", scale: "Up to 8" },
  { label: "Target segments", pilot: "1 market", growth: "2 segments", scale: "Multiple markets" },
  { label: "ICP & market research", pilot: true, growth: true, scale: true },
  { label: "Personalized cold email", pilot: true, growth: true, scale: true },
  { label: "LinkedIn outreach", pilot: true, growth: true, scale: true },
  { label: "Cold calling", pilot: false, growth: "Light calling", scale: "Dedicated SDR" },
  { label: "Appointment setting", pilot: true, growth: true, scale: true },
  { label: "Campaign optimization", pilot: false, growth: true, scale: true },
  { label: "Weekly reports", pilot: true, growth: true, scale: true },
  { label: "Strategy reviews", pilot: "End of pilot", growth: "Monthly", scale: "Ongoing" },
];

function Cell({ v, featured }: { v: string | boolean; featured?: boolean }) {
  if (v === true) return <Check className={cn("mx-auto h-5 w-5", featured ? "text-accent" : "text-verified")} strokeWidth={3} aria-label="Included" />;
  if (v === false) return <Minus className="mx-auto h-5 w-5 text-foreground/25" aria-label="Not included" />;
  return <span className={cn("text-[15px]", featured && "font-semibold")}>{v}</span>;
}

/** Side-by-side comparison of the three packages. */
export function PricingCompare() {
  return (
    <section className="bg-white pb-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Compare the packages</h2>
        <div className="mt-10 overflow-x-auto rounded-3xl border border-border-light">
          <table className="w-full min-w-[640px] text-center">
            <thead>
              <tr className="text-[15px]">
                <th className="bg-paper px-5 py-4 text-left font-semibold text-foreground/60">What’s included</th>
                <th className="bg-paper px-5 py-4 font-bold">Pilot · $500</th>
                <th className="bg-accent px-5 py-4 font-bold text-white">Growth · $900/mo</th>
                <th className="bg-paper px-5 py-4 font-bold">Scale · $1,500/mo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-light">
              {rows.map((r) => (
                <tr key={r.label}>
                  <td className="px-5 py-3.5 text-left text-[15px] font-medium">{r.label}</td>
                  <td className="px-5 py-3.5 text-foreground/75"><Cell v={r.pilot} /></td>
                  <td className="bg-blue-tint/60 px-5 py-3.5"><Cell v={r.growth} featured /></td>
                  <td className="px-5 py-3.5 text-foreground/75"><Cell v={r.scale} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
