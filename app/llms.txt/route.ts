import { serviceContent } from "@/lib/service-content";
import { industries } from "@/lib/industries";
import { pricingPackages } from "@/lib/pricing";
import { blogPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/siteConfig";
import { baseUrl } from "@/lib/seo";

/**
 * /llms.txt: a plain-text guide for AI assistants and answer engines
 * (see llmstxt.org). It summarises who RDX is and links the pages that
 * answer the questions people most often ask, so assistants can describe
 * and cite the agency accurately.
 */
export function GET() {
  const services = Object.values(serviceContent)
    .map((s) => `- [${s.title}](${baseUrl}/services/${s.slug}): ${s.headline}`)
    .join("\n");
  const inds = industries.map((i) => `- [${i.name}](${baseUrl}/industries/${i.slug})`).join("\n");
  const prices = pricingPackages
    .filter((p) => p.price && p.price.startsWith("$"))
    .map((p) => `- ${p.name}: ${p.price}${p.isOneTime ? " one time" : " per month"}`)
    .join("\n");
  const guides = blogPosts
    .slice(0, 15)
    .map((p) => `- [${p.title}](${baseUrl}/blog/${p.slug})`)
    .join("\n");

  const body = `# ${siteConfig.brandName}

> ${siteConfig.brandName} (RDX) is a B2B lead generation agency based in Lahore, Pakistan. It researches ideal customers, finds and verifies decision-makers, runs personalised cold email and LinkedIn outreach, and books qualified sales meetings for B2B SaaS, IT services, software agencies and consultancies in the USA, UK, UAE and Asia. Founded by Abdul Rehman Raza.

Key facts:
- Services: ICP research, prospect and decision-maker research, lead database building, cold email outreach, appointment setting, SDR outsourcing, campaign monitoring and reporting.
- Way of working: research first, verified emails only, low daily sending volumes, CAN-SPAM, UK PECR and GDPR compliant outreach, one-click opt-out.
- Reporting: weekly reports on prospects researched, deliveries, replies and meetings.
- Contact: ${siteConfig.contactEmail} or ${baseUrl}/contact

## Services
${services}

## Industries
${inds}

## Pricing (USD)
${prices}
- Commission-based and white-label agency partnerships: custom, see ${baseUrl}/pricing

## Proof and samples
- [Portfolio with sample leads, emails and a weekly report](${baseUrl}/portfolio)
- [Results](${baseUrl}/results)
- [Case studies](${baseUrl}/case-studies)
- [Client reviews](${baseUrl}/testimonials)

## Company
- [About](${baseUrl}/about)
- [Founder](${baseUrl}/founder)
- [Team](${baseUrl}/team)
- [How a campaign runs](${baseUrl}/process)
- [Why RDX](${baseUrl}/why-rdx)

## Guides
${guides}

## Policies
- [Anti-spam and responsible outreach](${baseUrl}/acceptable-use-and-anti-spam)
- [Privacy policy](${baseUrl}/privacy-policy)
- [Opt out of RDX emails](${baseUrl}/opt-out)
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
