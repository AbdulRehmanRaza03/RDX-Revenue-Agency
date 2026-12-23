import { pexels } from "./photos";

/** Country pages: outbound for companies selling into the USA and the UK. */
export interface MarketContent {
  slug: "usa" | "uk";
  country: string;
  short: string;
  headline: string;
  intro: string;
  image: string;
  imageAlt: string;
  storyImage: string;
  facts: { label: string; value: string }[];
  problems: { title: string; body: string }[];
  howWeWork: { title: string; body: string; output: string }[];
  rules: { title: string; points: string[] };
  culture: string[];
  regions: string[];
  faqs: { q: string; a: string }[];
}

export const markets: Record<"usa" | "uk", MarketContent> = {
  usa: {
    slug: "usa",
    country: "United States",
    short: "US",
    headline: "Book meetings with US decision-makers — from anywhere.",
    intro:
      "The US is the largest B2B market in the world, and the most crowded inbox. We research US accounts, verify every contact and run outreach timed for American business hours, so your team talks to buyers who are ready to listen.",
    image: pexels(19342489),
    imageAlt: "A US business team discussing sales strategy in a meeting",
    storyImage: pexels(39853100),
    facts: [
      { label: "Time zones covered", value: "EST · CST · MST · PST" },
      { label: "Law we follow", value: "CAN-SPAM Act" },
      { label: "Typical buyers", value: "Founders, VPs, Heads of" },
      { label: "Start with", value: "$500 30-day pilot" },
    ],
    problems: [
      { title: "The most crowded inboxes", body: "US executives receive more cold outreach than anyone. Generic emails are deleted within seconds." },
      { title: "Time zones work against you", body: "Emails that arrive at 3 a.m. Pacific sink to the bottom of the inbox before anyone sees them." },
      { title: "A huge market, wrongly sliced", body: "“US companies” is millions of businesses. Without sharp targeting by state, size and signal, results stay thin." },
    ],
    howWeWork: [
      { title: "Map the US market", body: "We size your ICP by state and region and rank accounts by buying signals.", output: "Ranked US account list" },
      { title: "Verify US contacts", body: "Business emails for founders, VPs and heads of department, verified before sending.", output: "Verified contacts" },
      { title: "Write for American buyers", body: "Short, direct messages that get to the point in the first line — the way US buyers prefer.", output: "Approved copy" },
      { title: "Send in their business hours", body: "Emails land in the morning of the prospect’s own time zone, from East to West Coast.", output: "Time-zone sending" },
      { title: "Book across time zones", body: "Meetings are booked at a time that works for both sides and confirmed with reminders.", output: "Confirmed meetings" },
    ],
    rules: {
      title: "Compliant with CAN-SPAM",
      points: [
        "Accurate sender name and a real business address in every email",
        "Subject lines that honestly describe the message",
        "A clear, working opt-out in every email",
        "Opt-out requests honored promptly and permanently",
      ],
    },
    culture: [
      "Get to the point quickly — value in the first sentence",
      "Confident, friendly tone; short paragraphs",
      "Specific outcomes and numbers beat long explanations",
      "A clear, small next step (a 20-minute call)",
    ],
    regions: ["New York", "California", "Texas", "Florida", "Illinois", "Massachusetts", "Washington", "Colorado"],
    faqs: [
      { q: "Can a non-US company sell to US buyers with cold email?", a: "Yes. Many of our clients are based in Pakistan, the UK or the UAE and sell to US companies. We handle time zones, tone and compliance." },
      { q: "Is B2B cold email legal in the US?", a: "Yes. CAN-SPAM allows B2B cold email as long as you identify yourself honestly, use accurate subject lines, include a physical address and honor opt-outs." },
      { q: "Which US industries do you target?", a: "Mainly SaaS, IT services, software development, technology and B2B services — but we can research almost any B2B segment." },
      { q: "Do you also call US prospects?", a: "Yes. Cold calling is part of the Growth and Scale packages, during US business hours." },
    ],
  },
  uk: {
    slug: "uk",
    country: "United Kingdom",
    short: "UK",
    headline: "Outbound that works in the UK — polite, relevant and compliant.",
    intro:
      "UK buyers value relevance, restraint and respect for their time — and the data rules are strict. We run research-led outreach that follows UK GDPR and PECR, written in a tone that suits British business.",
    image: pexels(34833719),
    imageAlt: "A UK business meeting in a modern office",
    storyImage: pexels(8554068),
    facts: [
      { label: "Time zone", value: "GMT / BST" },
      { label: "Rules we follow", value: "UK GDPR · PECR" },
      { label: "Typical buyers", value: "Directors, MDs, founders" },
      { label: "Start with", value: "$500 30-day pilot" },
    ],
    problems: [
      { title: "Pushy messages backfire", body: "Hard-sell American-style emails often feel too much for UK buyers and damage your reputation." },
      { title: "Strict data rules", body: "UK GDPR and PECR set clear limits on how business contacts can be researched and contacted." },
      { title: "Relationship-driven buying", body: "UK companies prefer suppliers who understand their market. Generic global messages don’t build trust." },
    ],
    howWeWork: [
      { title: "Map the UK market", body: "We size your ICP across London, the regions and the devolved nations, and rank accounts by signal.", output: "Ranked UK account list" },
      { title: "Legitimate interest check", body: "We document why each contact is relevant to your offer — the basis UK GDPR expects for B2B outreach.", output: "Documented basis" },
      { title: "Write for British buyers", body: "Polite, understated and specific. Less hype, more relevance.", output: "Approved copy" },
      { title: "Send in UK hours", body: "Emails arrive in the working morning, GMT or BST.", output: "UK-time sending" },
      { title: "Book and confirm", body: "Meetings booked at times that suit both teams, with confirmations and reminders.", output: "Confirmed meetings" },
    ],
    rules: {
      title: "Compliant with UK GDPR and PECR",
      points: [
        "Outreach to corporate business contacts only",
        "A legitimate-interest basis documented for relevance",
        "Clear identification of who is writing and why",
        "An easy opt-out in every message, honored permanently",
      ],
    },
    culture: [
      "Polite opening, but get to the point",
      "Understated tone — no hype or exaggerated claims",
      "Show you understand their market and sector",
      "Respect their time; ask for a short call",
    ],
    regions: ["London", "Manchester", "Birmingham", "Leeds", "Edinburgh", "Bristol", "Cambridge", "Glasgow"],
    faqs: [
      { q: "Is cold email legal in the UK?", a: "Yes, for corporate business contacts under PECR, with a legitimate interest under UK GDPR, clear identification and an easy opt-out. Sole traders and some partnerships have stricter rules, which we respect." },
      { q: "Do you handle opt-outs and data requests?", a: "Yes. Opt-outs are honored permanently and data requests can be made through our opt-out page." },
      { q: "Can you reach UK public sector organisations?", a: "We focus on private companies. Public sector usually buys through formal procurement frameworks." },
      { q: "Which UK cities do you cover?", a: "The whole UK — London, the major regional cities and smaller business hubs." },
    ],
  },
};
