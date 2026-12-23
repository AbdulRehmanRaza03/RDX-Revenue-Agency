import Link from "next/link";
import { Building2, Cloud, Code2, Cpu, Handshake, Lightbulb } from "lucide-react";

/** "Who we work with" strip under the hero — industries, highlighted. */
const businesses = [
  { label: "B2B SaaS", href: "/industries/saas-companies", icon: Cloud },
  { label: "IT & software services", href: "/industries/it-services", icon: Cpu },
  { label: "Software development agencies", href: "/industries/software-development-agencies", icon: Code2 },
  { label: "Technology companies", href: "/industries/technology-companies", icon: Building2 },
  { label: "B2B service providers", href: "/industries/b2b-service-providers", icon: Handshake },
  { label: "Consulting firms", href: "/industries/business-consulting", icon: Lightbulb },
];

export function IndustryTicker() {
  return (
    <section aria-labelledby="who-we-serve" className="border-b border-border-light bg-paper">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2
          id="who-we-serve"
          className="text-center font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
        >
          Built for teams selling to businesses
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {businesses.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <Link
                href={href}
                className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-border-light bg-white px-4 py-5 text-center transition-all hover:-translate-y-0.5 hover:border-accent hover:shadow-[0_16px_30px_-20px_rgb(11_95_255/0.6)]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-tint text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="text-[16px] font-semibold leading-snug text-foreground">{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
