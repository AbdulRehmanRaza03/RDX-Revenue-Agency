import { pexels } from "./photos";

/**
 * Industry pages: the problems each type of company faces with pipeline,
 * how RDX solves them, and what a campaign delivers.
 */

export interface IndustryDetail {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
  storyImage: string;
  /** Older field kept for listings. */
  challenges: string[];
  problems: { title: string; body: string }[];
  solution: { title: string; body: string }[];
  decisionMakers: string[];
  signals: string[];
  deliverables: string[];
  storyTitle: string;
  story: string[];
  /** Kept for listings. */
  approach: string[];
  faqs: { q: string; a: string }[];
}

export const industries: IndustryDetail[] = [
  {
    slug: "saas-companies",
    name: "SaaS Companies",
    shortName: "SaaS",
    tagline: "Recurring-revenue software businesses",
    headline: "More demos with the buyers who actually pay for software.",
    description:
      "SaaS teams live and die by pipeline. We find the companies that fit your product, the people who own the budget, and start conversations that turn into demos — so growth doesn’t depend on paid ads or referrals alone.",
    image: pexels(36706460),
    imageAlt: "A SaaS team reviewing growth charts in a modern office",
    storyImage: pexels(34804001),
    challenges: [
      "Defining a focused ICP across a crowded market",
      "Reaching the economic buyer, not just users",
      "Paid acquisition costs rising every quarter",
    ],
    problems: [
      { title: "Paid ads keep getting expensive", body: "Cost per lead on LinkedIn and Google rises every year, and many of those leads are students, competitors or tiny companies." },
      { title: "Users love it, buyers never hear about it", body: "Product-led growth brings sign-ups, but the VP who signs the annual contract is often never contacted." },
      { title: "The ICP is too broad", body: "“Any company with a sales team” produces generic messages that sound like every other SaaS email in the inbox." },
      { title: "Reps prospect instead of demoing", body: "Account executives spend hours building lists — time that should go to demos and closing." },
    ],
    solution: [
      { title: "Product-fit targeting", body: "We filter by the tools prospects already use, team size, funding and hiring — the signals that predict a good fit for your product." },
      { title: "Reach the buying committee", body: "Founders, VPs of Sales or Marketing, Heads of Growth and RevOps — the people who own budget and the people who influence them." },
      { title: "Messages built on their stack", body: "Outreach references the prospect’s current tools, a recent hire or a launch, and connects it to the result your product delivers." },
      { title: "Demos booked for your AEs", body: "Interested replies are qualified and booked into your team’s calendar with a short brief." },
    ],
    decisionMakers: ["Founders & CEOs", "VP of Sales", "VP of Marketing", "Head of Growth", "RevOps leaders", "CTOs"],
    signals: ["Recently raised a funding round", "Hiring SDRs or account executives", "Uses a competing or complementary tool", "Expanding into a new country", "New sales or marketing leader"],
    deliverables: ["ICP built on product-fit signals", "Researched accounts and buying committees", "Personalized email sequences per persona", "Demo booking and qualification", "Weekly report by segment"],
    storyTitle: "How a SaaS campaign comes together",
    story: [
      "We start with your best customers: what they had in common before they bought — size, tools, team structure, the trigger that made them look for a solution.",
      "Those patterns become filters. We pull matching companies in the US, UK, UAE or Asia and rank them, starting with those showing a buying signal right now.",
      "For each account we find the budget owner and one champion, write to both with a reason that is specific to them, and follow up over two to three weeks.",
      "When someone says yes, we qualify them and put the demo on your AE’s calendar — with notes on why they agreed to talk.",
    ],
    approach: ["Define ICP by company size, tech stack and pain point", "Research accounts using product-fit signals", "Identify champions and economic buyers", "Personalize outreach around the prospect's stack"],
    faqs: [
      { q: "Do you work with early-stage SaaS?", a: "Yes, as long as there is a clear offer and at least a few paying customers to learn from. Pre-product companies are usually better served by founder-led networking first." },
      { q: "Can you target users of a specific tool?", a: "Yes. Technographic data lets us find companies using a particular CRM, data tool or competitor." },
      { q: "Do you book demos or just send leads?", a: "Both are possible. Most SaaS clients ask us to qualify and book demos directly into their AEs’ calendars." },
    ],
  },
  {
    slug: "it-services",
    name: "IT & Software Services",
    shortName: "IT services",
    tagline: "Managed services, cloud and IT consulting",
    headline: "Win IT contracts without waiting for referrals.",
    description:
      "IT service companies sell trust, and trust usually comes through referrals. We build a steady second channel: research-led outreach to companies that need what you deliver right now — new offices, cloud moves, security reviews, growing teams.",
    image: pexels(7988745),
    imageAlt: "IT professionals working together at computers",
    storyImage: pexels(37730211),
    challenges: ["Long, multi-stakeholder sales cycles", "Differentiating commoditized IT services", "Pipeline that depends on referrals"],
    problems: [
      { title: "Referrals are unpredictable", body: "Some months bring three new clients, others bring none. It is hard to plan hiring or growth on that." },
      { title: "Every competitor sounds the same", body: "“24/7 support, certified engineers, proactive monitoring.” Prospects can’t tell IT providers apart from their emails." },
      { title: "Several people decide", body: "The CFO cares about cost, the IT manager about workload, the CEO about risk. One message can’t speak to all three." },
      { title: "Timing is everything", body: "Companies switch IT providers at specific moments — a contract ending, an office move, a security incident. Most outreach ignores timing." },
    ],
    solution: [
      { title: "Trigger-based targeting", body: "We look for moments that open the door: new offices, rapid hiring, compliance deadlines, new IT leadership, cloud migrations." },
      { title: "Messages by role", body: "Different angles for CEOs (risk and growth), CFOs (cost) and IT managers (workload and tools)." },
      { title: "Proof over promises", body: "We build outreach around your real strengths — certifications, specializations, response times — written in plain language." },
      { title: "Meetings with qualified buyers", body: "Only companies of the right size, location and need are booked." },
    ],
    decisionMakers: ["CEOs & Managing Directors", "CTOs", "IT Directors & Managers", "CFOs", "Operations Directors"],
    signals: ["Opening a new office or location", "Rapid headcount growth", "New CTO or IT leader", "Compliance requirements (SOC 2, ISO, GDPR)", "Job ads for IT roles they could outsource"],
    deliverables: ["Trigger-based account lists", "Role-specific messaging", "Verified contacts at each account", "Meeting booking and qualification", "Weekly reporting"],
    storyTitle: "How an IT services campaign comes together",
    story: [
      "We start by understanding where you win: the industries, company sizes and services where you are strongest.",
      "Then we look for companies at a decision moment — growing fast, moving offices, hiring IT staff or facing a compliance deadline.",
      "Outreach goes to the business owner and the technical lead, each with a message that speaks to their concerns.",
      "Interested prospects are qualified on size, location and need before the meeting lands on your calendar.",
    ],
    approach: ["Map technical and business decision-makers", "Find trigger events", "Personalize around business outcomes", "Book qualified meetings"],
    faqs: [
      { q: "Do you target local or international clients?", a: "Both. We can focus on a city or region for managed services, or target the US, UK and UAE for project work." },
      { q: "Can you reach companies without an IT team?", a: "Yes. Small and mid-sized companies without in-house IT are often the best fit for managed services — we target the CEO or operations lead." },
      { q: "Do you write technical content?", a: "We write in plain business language and check technical claims with you before launch." },
    ],
  },
  {
    slug: "software-development-agencies",
    name: "Software Development Agencies",
    shortName: "Software development",
    tagline: "Custom software, product and dev agencies",
    headline: "A steady flow of new projects for your development team.",
    description:
      "Development agencies need the next project before the current one ends. We find companies that are planning to build — new products, rebuilds, AI features, extra capacity — and connect you with the founders and CTOs making that decision.",
    image: pexels(6804068),
    imageAlt: "A software development team working on a project together",
    storyImage: pexels(6805161),
    challenges: ["Feast-or-famine project pipeline", "Competing with cheaper offshore rates", "Reaching founders and CTOs directly"],
    problems: [
      { title: "Feast or famine", body: "When the team is busy, nobody prospects. When the project ends, developers sit on the bench and costs keep running." },
      { title: "Marketplaces race to the bottom", body: "Upwork and Clutch push prices down and put you next to dozens of competitors on every brief." },
      { title: "Hard to stand out", body: "Every agency says “agile, experienced, on time”. Without specialization, buyers compare on price alone." },
      { title: "Timing of the need", body: "Companies decide to build at specific moments — after funding, a new CTO or a failed in-house attempt." },
    ],
    solution: [
      { title: "Find companies about to build", body: "Recently funded startups, companies hiring developers, businesses launching new digital products." },
      { title: "Lead with your specialty", body: "We position you around what you do best — an industry, a technology or a type of product — not generic “custom software”." },
      { title: "Reach the technical buyer", body: "Founders, CTOs and Heads of Product who decide whether to build in-house or hire an agency." },
      { title: "Projects, not just calls", body: "We qualify for budget range and timeline so your team spends time on real opportunities." },
    ],
    decisionMakers: ["Founders & CEOs", "CTOs", "VPs of Engineering", "Heads of Product", "Innovation leads"],
    signals: ["Raised seed or Series A funding", "Hiring several developers at once", "Launching a new product or app", "Recent CTO change", "Outdated website or app technology"],
    deliverables: ["Lists of companies likely to build soon", "Positioning around your specialty", "Personalized outreach to founders and CTOs", "Qualification on budget and timeline", "Weekly reporting"],
    storyTitle: "How a development agency campaign comes together",
    story: [
      "We look at your past projects to find the sweet spot: the industries, project sizes and technologies where you deliver best.",
      "Next we find companies showing signs they are about to build — fresh funding, a wave of developer job ads, a new product announcement.",
      "Founders and CTOs receive short, specific messages that show you understand what they are trying to build.",
      "Interested prospects are qualified on budget and timeline before the call, so your team only meets real projects.",
    ],
    approach: ["Identify funded and hiring companies", "Position your specialty", "Reach founders and CTOs", "Qualify budget and timeline"],
    faqs: [
      { q: "Can you help us compete with cheaper offshore agencies?", a: "We focus on buyers who value expertise and communication — and position you around a specialty, so price is not the only comparison." },
      { q: "We are an offshore agency. Can you help?", a: "Yes. Many of our clients are development agencies selling into the US and UK from other countries." },
      { q: "Do you target startups or enterprises?", a: "Mostly funded startups and mid-sized companies, where founders and CTOs decide quickly." },
    ],
  },
  {
    slug: "technology-companies",
    name: "Technology Companies",
    shortName: "Technology",
    tagline: "Hardware, data, AI and tech product companies",
    headline: "Get complex technology in front of the right buyers.",
    description:
      "Technology products often need explaining — and they have more than one buyer. We map the business and technical decision-makers in each target account and start conversations that make the value clear in a few lines.",
    image: pexels(37730212),
    imageAlt: "Data center servers with active equipment",
    storyImage: pexels(19895882),
    challenges: ["Complex products that are hard to explain", "Technical and business buyers in every deal", "Long evaluation cycles"],
    problems: [
      { title: "The product is hard to explain", body: "Detailed technical descriptions lose busy executives in the first sentence." },
      { title: "Two kinds of buyer", body: "Engineers judge how it works; executives judge what it changes for the business. Most outreach speaks to only one." },
      { title: "Long evaluation cycles", body: "Pilots, security reviews and procurement mean deals take months — so the pipeline must be filled early." },
      { title: "A small number of perfect accounts", body: "Many tech companies have only a few thousand ideal customers worldwide. Every account matters." },
    ],
    solution: [
      { title: "Account-based targeting", body: "A carefully researched list of the companies that fit best, worked one by one rather than blasted." },
      { title: "Plain-language messaging", body: "We turn technical capability into a clear business result in one or two sentences." },
      { title: "Multi-threaded outreach", body: "Business and technical decision-makers in the same account each get a message for their role." },
      { title: "Early pipeline", body: "Steady conversations months ahead, so long cycles don’t leave gaps in revenue." },
    ],
    decisionMakers: ["CEOs", "CTOs & CIOs", "VPs of Engineering", "Heads of Data", "Procurement and operations leads"],
    signals: ["Investment in data or AI initiatives", "Hiring engineers in a related area", "Moving infrastructure to the cloud", "Regulatory change in their industry", "Partnerships or acquisitions"],
    deliverables: ["Account-based target list", "Business and technical personas", "Plain-language messaging", "Multi-threaded outreach", "Meeting booking and weekly reporting"],
    storyTitle: "How a technology campaign comes together",
    story: [
      "We learn the product properly and agree on the one result that matters most to each type of buyer.",
      "Then we build a focused account list and map two to four people in each company — business and technical.",
      "Each person gets a message about their own concern, with follow-ups that build on each other.",
      "Interested accounts are passed to your team with notes on who is involved and what they care about.",
    ],
    approach: ["Account-based targeting", "Plain-language messaging", "Multi-threaded outreach", "Early pipeline building"],
    faqs: [
      { q: "Can you handle very technical products?", a: "Yes. We spend time with your team at the start and have technical claims reviewed before anything is sent." },
      { q: "Do you work on enterprise accounts?", a: "Yes, with an account-based approach. Very large enterprises usually need longer, multi-touch campaigns." },
      { q: "Which regions do you cover?", a: "The USA, UK, UAE and Asia." },
    ],
  },
  {
    slug: "b2b-service-providers",
    name: "B2B Service Providers",
    shortName: "B2B services",
    tagline: "Agencies, consultancies and professional services",
    headline: "Fill your calendar with businesses that need your services.",
    description:
      "Marketing agencies, consultancies, recruiters and other B2B service firms often grow through word of mouth — until it slows down. We build a predictable outbound channel that brings in qualified conversations every month.",
    image: pexels(7693692),
    imageAlt: "Business partners shaking hands in an office",
    storyImage: pexels(8112158),
    challenges: ["Growth limited by word of mouth", "Hard to show value before a call", "Founders too busy delivering to sell"],
    problems: [
      { title: "Growth stops when referrals stop", body: "Word of mouth is great but can’t be switched on when you need it." },
      { title: "The founder is the sales team", body: "Partners and founders deliver client work all day — prospecting gets done at night or not at all." },
      { title: "Services are hard to show", body: "Unlike a product, a service can’t be demoed. Prospects need a reason to trust you before a call." },
      { title: "Wrong-size clients", body: "Inbound often brings companies too small to afford you or not ready to buy." },
    ],
    solution: [
      { title: "Clear niche positioning", body: "We help define who you serve best, so messages speak to one type of client and their specific problem." },
      { title: "Trust in the first email", body: "Relevant observations about the prospect’s business, plus proof from similar clients you have served." },
      { title: "Right-size targeting", body: "Filters on company size, revenue and growth so only clients who can afford you are contacted." },
      { title: "Done for you", body: "We handle research, writing, sending and booking — you show up to the call." },
    ],
    decisionMakers: ["Founders & CEOs", "Marketing Directors", "Sales Directors", "HR & People leaders", "Operations Directors"],
    signals: ["Growing headcount", "New leadership in your buyer’s department", "Expanding to new markets", "Job ads for roles you could support", "Recent rebrand or product launch"],
    deliverables: ["Niche positioning and ICP", "Right-size target accounts", "Trust-building outreach", "Meeting booking", "Weekly reporting"],
    storyTitle: "How a B2B services campaign comes together",
    story: [
      "We start by narrowing your focus: the type of client you do your best work for and can charge properly.",
      "We find companies of the right size showing signs they need help — new hires, expansion, leadership changes.",
      "Messages lead with a relevant observation about their business, not a list of your services.",
      "Interested prospects are booked straight into your calendar with notes, so you can focus on delivery until the call.",
    ],
    approach: ["Niche positioning", "Right-size targeting", "Trust-building outreach", "Done-for-you booking"],
    faqs: [
      { q: "We are an agency. Can you white-label this for our clients?", a: "Yes. Our agency partnership lets you offer lead generation to your clients under your own brand." },
      { q: "Do you work with recruiters?", a: "Yes — business development outreach to hiring managers and HR leaders works well with this approach." },
      { q: "How quickly do meetings start?", a: "Sending domains need two to three weeks of warm-up, so most campaigns start producing replies in weeks three to five." },
    ],
  },
  {
    slug: "business-consulting",
    name: "Business Consulting Firms",
    shortName: "Consulting",
    tagline: "Management, strategy and operations consultants",
    headline: "Conversations with leaders who need outside expertise.",
    description:
      "Consulting is sold on credibility and timing. We find companies going through the changes you help with — growth, restructuring, new leadership, new markets — and open conversations with the executives responsible.",
    image: pexels(36765732),
    imageAlt: "Consultants discussing documents with a client team",
    storyImage: pexels(7642130),
    challenges: ["Reaching senior executives", "Selling expertise, not a product", "Timing outreach to business change"],
    problems: [
      { title: "Executives are hard to reach", body: "C-level inboxes are full. Generic messages are ignored or filtered by assistants." },
      { title: "Expertise is hard to prove", body: "Without a case study for their exact situation, prospects hesitate to take a call." },
      { title: "Need appears with change", body: "Companies hire consultants during growth, restructuring or leadership change — moments most outreach misses." },
      { title: "Partners don’t have time to prospect", body: "Billable work always wins over business development." },
    ],
    solution: [
      { title: "Change-based targeting", body: "We track signals like new executives, funding, mergers, rapid hiring or market entry." },
      { title: "Executive-level messaging", body: "Short, peer-level messages that show understanding of their situation." },
      { title: "Thought-led outreach", body: "Offer a useful insight or perspective, not a sales pitch." },
      { title: "Qualified executive meetings", body: "We confirm seniority, situation and timing before booking." },
    ],
    decisionMakers: ["CEOs & Founders", "COOs", "CFOs", "Managing Directors", "Board members"],
    signals: ["New CEO or COO appointed", "Merger or acquisition", "Rapid growth or restructuring", "Entering a new market", "Major funding round"],
    deliverables: ["Change-signal account lists", "Executive-level messaging", "Verified executive contacts", "Meeting booking", "Weekly reporting"],
    storyTitle: "How a consulting campaign comes together",
    story: [
      "We define the situations where your firm makes the biggest difference — and the type of leader who faces them.",
      "We then track companies going through those situations right now.",
      "Executives receive short, respectful messages that offer a relevant perspective.",
      "Interested leaders are booked into a call with your partners, with context on their situation.",
    ],
    approach: ["Change-based targeting", "Executive messaging", "Thought-led outreach", "Qualified meetings"],
    faqs: [
      { q: "Can you reach C-level executives?", a: "Yes, with short, relevant messages and good timing. Executive campaigns usually run at lower volume with more research per contact." },
      { q: "Do you help with positioning?", a: "Yes — positioning around specific situations is part of the ICP work at the start." },
      { q: "Which markets do you cover?", a: "The USA, UK, UAE and Asia." },
    ],
  },
];

/** Old URLs that should keep working. */
export const industryAliases: Record<string, string> = {
  "software-development": "software-development-agencies",
};
