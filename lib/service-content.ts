import { pexels } from "./photos";

/**
 * Full content for each service page: the problem it solves, how RDX runs it
 * step by step, what the client receives, and common questions.
 */

export type SampleKind = "sheet" | "email" | "report" | "calendar" | "icp" | "dns";

export interface ServiceContent {
  slug: string;
  title: string;
  headline: string;
  intro: string;
  image: string;
  imageAlt: string;
  problemTitle: string;
  problems: { title: string; body: string }[];
  steps: { title: string; body: string; output: string }[];
  deliverables: string[];
  sample: SampleKind;
  sampleTitle: string;
  sampleLead: string;
  bestFor: string[];
  video?: { src: string; caption: string };
  faqs: { q: string; a: string }[];
}

// Each service page uses its own professional business video (Pexels license).
const VIDEO_RESEARCH = "https://videos.pexels.com/video-files/3246669/3246669-hd_1920_1080_25fps.mp4";
const VIDEO_DATA_DESK = "https://videos.pexels.com/video-files/8061562/8061562-hd_1920_1080_25fps.mp4";
const VIDEO_OUTREACH = "https://videos.pexels.com/video-files/31867956/13575013_1920_1080_60fps.mp4";
const VIDEO_REPORTING = "https://videos.pexels.com/video-files/7693468/7693468-hd_1920_1080_25fps.mp4";
const VIDEO_SDR_TEAM = "https://videos.pexels.com/video-files/8865777/8865777-hd_1920_1080_25fps.mp4";

export const serviceContent: Record<string, ServiceContent> = {
  "b2b-lead-generation": {
    slug: "b2b-lead-generation",
    title: "ICP & Market Research",
    headline: "Know exactly who to sell to before a single email goes out.",
    intro:
      "Most outbound fails before it starts — because the target list is too wide. We define your ideal customer profile with data, map the market and rank the accounts most likely to buy, so every later step works on the right companies.",
    image: pexels(8204355),
    imageAlt: "A sales team mapping their target market on a whiteboard",
    problemTitle: "Why campaigns aimed at “everyone” book no one",
    problems: [
      { title: "The ICP is a guess", body: "“Tech companies in the US” describes tens of thousands of businesses. Without firmographic and technographic filters, messages stay generic and reply rates stay low." },
      { title: "No buying signals", body: "Companies that just raised money, are hiring sales reps or launched a product are far more likely to talk. Most lists ignore these signals completely." },
      { title: "The wrong person gets the email", body: "Messages land with people who can’t buy. The real decision-maker — and the people who influence them — never hear from you." },
    ],
    steps: [
      { title: "Discovery workshop", body: "A 45-minute call about your best current customers, deal sizes, sales cycle and the clients you never want again.", output: "Customer pattern notes" },
      { title: "ICP definition", body: "We turn those patterns into filters: industry, headcount, revenue band, location, tech stack and growth stage.", output: "Written ICP document" },
      { title: "Buying-signal mapping", body: "We pick the triggers that matter for your offer — funding, hiring, expansion, new leadership, technology changes.", output: "Signal checklist" },
      { title: "Market sizing", body: "We count how many companies match in each market (USA, UK, UAE, Asia) so you know the real size of the opportunity.", output: "Market map by region" },
      { title: "Account ranking", body: "Accounts are scored into tiers, so campaigns start with the companies most likely to buy now.", output: "Tiered account list" },
    ],
    deliverables: [
      "Written ideal customer profile with clear in/out rules",
      "Buyer personas for decision-makers and influencers",
      "Buying-signal checklist tailored to your offer",
      "Market map with account counts per region",
      "Tier 1 / Tier 2 / Tier 3 prioritized account list",
      "Messaging angles for each persona",
    ],
    sample: "icp",
    sampleTitle: "What your ICP document looks like",
    sampleLead: "A one-page summary your whole sales team can use — not a 40-slide deck.",
    bestFor: ["Teams starting outbound for the first time", "Companies entering a new country", "Founders whose referrals have slowed down"],
    video: { src: VIDEO_RESEARCH, caption: "Research first: every campaign starts with data, not guesses." },
    faqs: [
      { q: "How long does ICP research take?", a: "Usually 5–7 working days from the discovery call to the final ICP document and ranked account list." },
      { q: "Can you research more than one market?", a: "Yes. We regularly map the USA, UK, UAE and Asian markets in parallel and show account counts for each." },
      { q: "Do I need existing customers for this?", a: "It helps, but it is not required. Without customer data we start from your offer, pricing and the problems you solve, then test assumptions in the first campaign." },
      { q: "Is ICP research included in the packages?", a: "Yes. Every package — including the $500 pilot — starts with ICP definition. It can also be bought on its own." },
    ],
  },

  "b2b-prospect-research": {
    slug: "b2b-prospect-research",
    title: "B2B Prospect Research",
    headline: "Real research on every account — not a scraped list.",
    intro:
      "We research each target company by hand: what it does, what changed recently and who inside it makes the decision. Your outreach then starts with a real reason to write, and your sales team walks into calls already informed.",
    image: pexels(36733313),
    imageAlt: "A business team reviewing prospect research charts in a meeting",
    problemTitle: "What goes wrong with bought data",
    problems: [
      { title: "Lists go stale fast", body: "People change jobs and companies restructure all the time. A database export from last year is full of people who are no longer there." },
      { title: "No context to write from", body: "A name and an email are not enough to write a message that gets a reply. Without research, every email sounds like every other email." },
      { title: "Reps waste selling time", body: "When the list is weak, account executives end up doing the research themselves — hours a week that should go to calls." },
    ],
    steps: [
      { title: "Build the account list", body: "We pull companies that match your ICP from several data sources and remove duplicates and poor fits.", output: "Clean account list" },
      { title: "Research each account", body: "Website, LinkedIn, news, job posts and tech stack — we note what the company sells and what recently changed.", output: "Account notes" },
      { title: "Find the buying committee", body: "We identify the decision-maker plus the champions and influencers around them.", output: "Mapped contacts" },
      { title: "Capture a personal hook", body: "For each prospect we record one specific reason to reach out — a hire, a launch, a post, a new office.", output: "Personalization line" },
      { title: "Quality check", body: "A second researcher checks a sample of every batch before it is delivered.", output: "QA-approved sheet" },
    ],
    deliverables: [
      "Researched account list matched to your ICP",
      "Company notes: offer, size, location, recent changes",
      "Decision-maker and influencer for each account",
      "One personalization hook per prospect",
      "Buying signal recorded for every account",
      "CRM-ready spreadsheet (HubSpot, Pipedrive, Salesforce)",
    ],
    sample: "sheet",
    sampleTitle: "A preview of a research sheet",
    sampleLead: "Placeholder companies and masked emails — the real sheet has full details.",
    bestFor: ["Sales teams whose reps build their own lists", "Agencies that need research for client campaigns", "High-value deals where every account matters"],
    faqs: [
      { q: "How many prospects can you research per month?", a: "Packages cover 300 (pilot), 600 (Growth) or 1,000 (Scale) researched prospects per month. Larger volumes are available on request." },
      { q: "Where does the data come from?", a: "A mix of professional data tools, company websites, LinkedIn, public news and job boards — then checked by a person." },
      { q: "Can I use the research without your outreach?", a: "Yes. Many clients buy research only and run outreach with their own team." },
      { q: "In what format do I receive it?", a: "Google Sheets or CSV, formatted to import into your CRM." },
    ],
  },

  "lead-database-building": {
    slug: "lead-database-building",
    title: "Contact Discovery & Email Verification",
    headline: "Emails that reach real inboxes — and protect your domain.",
    intro:
      "We find the direct business email for every decision-maker and verify it in several steps before any outreach. Fewer bounces means better inbox placement, a safer domain and more replies from the same effort.",
    image: pexels(4405384),
    imageAlt: "A laptop showing a verified contact dashboard",
    problemTitle: "Why unverified emails are expensive",
    problems: [
      { title: "Bounces damage your domain", body: "Google and Microsoft watch bounce rates. A few bad lists can push all your email — even normal client emails — into spam." },
      { title: "Catch-all and spam-trap addresses", body: "Some addresses accept everything but never reach a person; others exist only to catch spammers. Both look valid in cheap tools." },
      { title: "Duplicates and wrong people", body: "The same person appears twice, or the email belongs to someone who left. Your team looks careless to the prospect." },
    ],
    steps: [
      { title: "Email discovery", body: "We find the likely business email for each contact using several finding tools and company patterns.", output: "Candidate emails" },
      { title: "Syntax & domain checks", body: "We check formatting and that the company domain can actually receive email (MX records).", output: "Valid domains only" },
      { title: "Mailbox verification", body: "A server-level check confirms the mailbox exists — without sending an email.", output: "Verified status" },
      { title: "Risk filtering", body: "Catch-all, role-based (info@, sales@) and known spam-trap addresses are flagged or removed.", output: "Risk labels" },
      { title: "Clean & deliver", body: "Duplicates removed, fields standardized and the list delivered ready for your CRM or sending tool.", output: "Send-ready database" },
    ],
    deliverables: [
      "Direct business emails for decision-makers",
      "Multi-step verification status for every email",
      "Catch-all and risky addresses flagged",
      "Phone numbers where publicly available",
      "Deduplicated, standardized fields",
      "CSV ready for your CRM or sending platform",
    ],
    sample: "sheet",
    sampleTitle: "Every contact carries a verification status",
    sampleLead: "Placeholder data shown. Risky addresses are labelled, not hidden.",
    bestFor: ["Teams with an existing list that needs cleaning", "Anyone who has had domain or spam problems", "Companies sending at higher volume"],
    video: { src: VIDEO_DATA_DESK, caption: "Verification runs before outreach — never after a bounce." },
    faqs: [
      { q: "What bounce rate should I expect?", a: "Our target is under 3% on verified lists, which keeps you inside the limits Google and Microsoft expect from bulk senders." },
      { q: "Can you clean my existing list?", a: "Yes. Send us the CSV and we verify, label and deduplicate it." },
      { q: "Do you provide phone numbers?", a: "Where a business number is publicly available or found through our data tools, yes. Emails are the primary deliverable." },
      { q: "Is this compliant with GDPR?", a: "We collect business contact data only, from legitimate sources, and every outreach includes an easy opt-out. See our anti-spam policy for details." },
    ],
  },

  "cold-email-outreach": {
    slug: "cold-email-outreach",
    title: "Personalized Cold Email Outreach",
    headline: "Cold email written for one person at a time.",
    intro:
      "We write and run cold email campaigns built on the research we did on each prospect — from separate sending domains, with proper warm-up and authentication. Messages read like they came from someone who knows the business, because they did.",
    image: pexels(4174742),
    imageAlt: "A person writing a personalized email on a laptop",
    problemTitle: "Why most cold email gets ignored",
    problems: [
      { title: "It sounds like a template", body: "“I hope this finds you well” and a list of features. Decision-makers delete these in seconds." },
      { title: "It never reaches the inbox", body: "No SPF, DKIM or DMARC, no warm-up, too many emails from one inbox — and the campaign quietly lands in spam." },
      { title: "One email, no follow-up", body: "Most replies come from the second to fourth message. Campaigns without a planned sequence leave meetings on the table." },
    ],
    steps: [
      { title: "Sending infrastructure", body: "We set up separate domains and inboxes, configure SPF, DKIM and DMARC, and warm them up for 2–3 weeks.", output: "Protected sending setup" },
      { title: "Messaging strategy", body: "Angles for each persona, built around the problems your offer solves — approved by you before launch.", output: "Approved copy" },
      { title: "Personalized first lines", body: "Every email opens with something true and specific about that prospect’s company.", output: "Personalized emails" },
      { title: "3–4 step sequence", body: "Follow-ups spaced over two to three weeks, each adding a new reason to reply.", output: "Live sequence" },
      { title: "Reply handling", body: "Replies are sorted daily. Interested prospects are handed to you or booked straight into your calendar.", output: "Routed replies" },
    ],
    deliverables: [
      "Separate sending domains and inboxes, warmed up",
      "SPF, DKIM and DMARC authentication",
      "Persona-based messaging approved by you",
      "Personalized first line for every prospect",
      "3–4 step follow-up sequences",
      "Daily reply sorting and hand-off",
    ],
    sample: "email",
    sampleTitle: "What a first email looks like",
    sampleLead: "An example structure. Real emails are written around each prospect’s research.",
    bestFor: ["B2B companies with a clear, valuable offer", "Teams that tried cold email and landed in spam", "Founders who want meetings without hiring SDRs"],
    video: { src: VIDEO_OUTREACH, caption: "Personal messages, sent at a pace that keeps your domain healthy." },
    faqs: [
      { q: "Do you send from my main domain?", a: "No. We use separate, similar domains so your main company domain is never put at risk." },
      { q: "How many emails are sent per day?", a: "We keep each inbox to a safe daily volume — typically 30–40 — and add inboxes rather than pushing volume." },
      { q: "Do I approve the messages?", a: "Yes. Nothing goes out until you have approved the messaging and the first emails." },
      { q: "Is cold email legal in the US and UK?", a: "B2B cold email is allowed in both when it follows CAN-SPAM (US) and PECR/UK GDPR rules: accurate sender details, relevant offer and a clear opt-out. Our blog has a full guide." },
    ],
  },

  "decision-maker-research": {
    slug: "decision-maker-research",
    title: "Decision-Maker Research",
    headline: "Reach the people who sign — and the people who influence them.",
    intro:
      "B2B deals are rarely decided by one person. We map the buying committee inside each target account — economic buyer, champion, technical evaluator — so your outreach reaches the right people with the right message.",
    image: pexels(8555673),
    imageAlt: "A decision-maker presenting to colleagues in a meeting room",
    problemTitle: "The gatekeeper problem",
    problems: [
      { title: "Messages land with juniors", body: "Without a clear map, outreach goes to whoever is easiest to find — often someone with no budget or authority." },
      { title: "Deals stall with one contact", body: "When your only contact leaves or goes quiet, the deal dies. Multi-threading needs several mapped people." },
      { title: "Titles mean different things", body: "A “Head of Growth” at a 20-person startup and at a 2,000-person company have very different power. Context matters." },
    ],
    steps: [
      { title: "Org chart mapping", body: "We map the relevant departments in each account: leadership, sales, marketing, IT or operations.", output: "Account org map" },
      { title: "Role classification", body: "Each person is tagged as economic buyer, champion, influencer or user.", output: "Buying-role tags" },
      { title: "Verify current position", body: "We confirm each person is still in the role — recent activity, profile updates, company pages.", output: "Verified titles" },
      { title: "Profile notes", body: "Short notes on each key person: background, focus areas, recent posts or talks.", output: "Contact dossiers" },
      { title: "Outreach order", body: "We recommend who to contact first and how to involve the others.", output: "Multi-thread plan" },
    ],
    deliverables: [
      "2–4 mapped contacts per target account",
      "Buying-role tag for each contact",
      "Verified current title and LinkedIn profile",
      "Short background notes on key people",
      "Recommended outreach order",
      "Verified business emails",
    ],
    sample: "sheet",
    sampleTitle: "A buying committee, mapped",
    sampleLead: "Placeholder data showing how roles are labelled inside one account.",
    bestFor: ["Mid-market and enterprise deals", "Long sales cycles with several approvers", "Account-based marketing programs"],
    faqs: [
      { q: "How many contacts per company do you map?", a: "Usually 2–4, depending on company size and how many people take part in the buying decision for your offer." },
      { q: "Which titles do you target?", a: "We agree on target roles during ICP research — typically founders, CEOs, CTOs, VPs and heads of sales, marketing or operations." },
      { q: "Can this be combined with outreach?", a: "Yes. Most clients use it as part of the Growth or Scale package so emails reach several people per account." },
      { q: "Do you research enterprise companies?", a: "Yes, though we mostly work with companies between 10 and 1,000 employees, where decision-makers are easier to reach." },
    ],
  },

  "monitoring-reporting": {
    slug: "monitoring-reporting",
    title: "Monitoring & Reporting",
    headline: "Know every week what worked, what didn’t and what’s next.",
    intro:
      "Every week you receive a clear report: what reached the inbox, who replied, what they said and which meetings came from it — plus what we will change next week. No vanity open rates, no hidden numbers.",
    image: pexels(5831342),
    imageAlt: "An analyst reviewing a campaign performance dashboard",
    problemTitle: "Flying blind with outbound",
    problems: [
      { title: "Agencies hide behind open rates", body: "Open tracking is unreliable since Apple’s privacy changes. Reports full of opens say very little about pipeline." },
      { title: "No link between effort and meetings", body: "You see activity, but not which segment, message or market actually produced conversations." },
      { title: "Nothing changes week to week", body: "Without a review rhythm, the same underperforming message keeps going out for months." },
    ],
    steps: [
      { title: "Daily monitoring", body: "Inbox health, bounces and spam signals are checked every day so problems are caught early.", output: "Healthy sending" },
      { title: "Reply classification", body: "Every reply is tagged: interested, not now, not a fit, wrong person, unsubscribe.", output: "Sorted replies" },
      { title: "Weekly report", body: "Delivered, replies, interested prospects and meetings — by segment and by message.", output: "Weekly email report" },
      { title: "Tests & changes", body: "We test new subject lines, first lines and angles, and say what we are changing and why.", output: "Next-week plan" },
      { title: "Monthly review", body: "A call to review results, adjust targeting and plan the next month.", output: "Strategy review" },
    ],
    deliverables: [
      "Daily inbox and deliverability monitoring",
      "Every reply classified and shared",
      "Weekly report by segment and message",
      "A/B tests with clear results",
      "Next-week action plan",
      "Monthly strategy review call",
    ],
    sample: "report",
    sampleTitle: "The weekly report in your inbox",
    sampleLead: "Example figures. Your report shows your campaign’s real numbers.",
    bestFor: ["Founders who want clear, honest numbers", "Sales leaders reporting to a CEO or board", "Teams running several segments at once"],
    video: { src: VIDEO_REPORTING, caption: "Numbers you can forward to your CEO — every week." },
    faqs: [
      { q: "Do you report open rates?", a: "We show them only as a rough signal. The report focuses on delivered emails, replies, interested prospects and meetings." },
      { q: "When do I receive the report?", a: "Every Monday by email, covering the previous week." },
      { q: "Can you report into our CRM?", a: "Yes. Interested prospects and meetings can be pushed to HubSpot, Pipedrive or Salesforce." },
      { q: "What happens if results are poor?", a: "The report says so plainly, explains why we think it happened and what we will change." },
    ],
  },

  "appointment-setting": {
    slug: "appointment-setting",
    title: "Appointment Setting",
    headline: "Qualified meetings, already on your calendar.",
    intro:
      "We handle the work between a positive reply and a confirmed meeting: qualifying the prospect, agreeing a time, sending the invite and reminders. Your team just shows up to talk to a decision-maker who wants the call.",
    image: pexels(7876662),
    imageAlt: "Business people shaking hands at the start of a meeting",
    problemTitle: "Where interested prospects get lost",
    problems: [
      { title: "Slow replies kill interest", body: "A prospect who says “sounds interesting” and waits two days for an answer often goes cold." },
      { title: "Unqualified meetings", body: "Calls with people who have no budget or need waste your senior team’s time." },
      { title: "No-shows", body: "Without confirmations and reminders, a large share of booked calls never happen." },
    ],
    steps: [
      { title: "Fast response", body: "Positive replies are answered quickly during business hours, so interest does not cool off.", output: "Warm conversation" },
      { title: "Qualification", body: "We confirm the agreed criteria: role, company fit, need and timing.", output: "Qualified prospect" },
      { title: "Scheduling", body: "We offer times from your calendar and handle time zones across the US, UK, UAE and Asia.", output: "Agreed time" },
      { title: "Briefing note", body: "You receive a short note: who they are, what they asked and why they agreed to talk.", output: "Pre-call brief" },
      { title: "Confirm & remind", body: "Calendar invite, a confirmation and a reminder before the call to reduce no-shows.", output: "Confirmed meeting" },
    ],
    deliverables: [
      "Fast handling of every positive reply",
      "Qualification against criteria you set",
      "Scheduling across time zones",
      "Calendar invite with meeting details",
      "Pre-call briefing note for your team",
      "Confirmations and reminders",
    ],
    sample: "calendar",
    sampleTitle: "What lands on your calendar",
    sampleLead: "An example meeting brief. Every booked call comes with one.",
    bestFor: ["Teams that get replies but struggle to book", "Founders who want to sell, not schedule", "Companies selling across time zones"],
    faqs: [
      { q: "What counts as a qualified meeting?", a: "We agree written criteria with you before launch — for example role, company size, market and confirmed interest." },
      { q: "Do you guarantee a number of meetings?", a: "No honest agency can. We commit to the work and report openly; meeting volume depends on your offer, market and targeting." },
      { q: "Which calendar tools do you use?", a: "Google Calendar, Outlook, Calendly or Cal.com — whatever your team already uses." },
      { q: "Can you also make calls?", a: "Yes. Cold calling is included in the Growth (light) and Scale (dedicated SDR) packages." },
    ],
  },

  "sdr-outsourcing": {
    slug: "sdr-outsourcing",
    title: "SDR Outsourcing",
    headline: "A trained outbound team, without hiring one.",
    intro:
      "Hiring an in-house SDR takes months and costs far more than a salary. With RDX you get researchers, copywriters, deliverability and a dedicated SDR for cold calls — working as an extension of your sales team from the first month.",
    image: pexels(8867628),
    imageAlt: "Sales development representatives on calls with headsets",
    problemTitle: "The real cost of an in-house SDR",
    problems: [
      { title: "Months before results", body: "Recruiting, onboarding and ramp-up usually take three to six months before a new SDR books steady meetings." },
      { title: "Tools and management on top", body: "Data tools, sending software, a dialer and a manager’s time add up quickly beyond the salary." },
      { title: "High turnover", body: "SDRs often move on within 18 months, taking the knowledge — and the ramp-up — with them." },
    ],
    steps: [
      { title: "Onboarding", body: "We learn your offer, ideal customers, objections and sales process in the first week.", output: "Playbook" },
      { title: "Research & data", body: "Our researchers build and verify the prospect list every month.", output: "Monthly prospect list" },
      { title: "Multichannel outreach", body: "Cold email, LinkedIn and cold calling, coordinated so each touch supports the others.", output: "Live campaigns" },
      { title: "Calling by a dedicated SDR", body: "Your SDR calls engaged prospects, handles objections and books meetings.", output: "Booked calls" },
      { title: "Hand-off & reporting", body: "Meetings go to your closers with notes; you get a weekly report and monthly review.", output: "Pipeline report" },
    ],
    deliverables: [
      "Dedicated SDR for cold calling",
      "Research and verified data every month",
      "Cold email and LinkedIn outreach",
      "Objection handling and qualification",
      "Meetings booked with notes for your closers",
      "Weekly reporting and monthly strategy call",
    ],
    sample: "calendar",
    sampleTitle: "How a booked call is handed over",
    sampleLead: "Example hand-off note. Your closers get one for every meeting.",
    bestFor: ["Companies that need pipeline now, not in six months", "Founders doing sales alone", "Teams testing a new market before hiring"],
    video: { src: VIDEO_SDR_TEAM, caption: "An outbound team that works as part of yours." },
    faqs: [
      { q: "Which package includes a dedicated SDR?", a: "The Scale package ($1,500/month) includes high-quality cold calling by a dedicated SDR. Growth includes light cold calling." },
      { q: "Does the SDR work in my time zone?", a: "Calls are made during your prospects’ business hours in the US, UK, UAE or Asia." },
      { q: "Can the SDR use our CRM?", a: "Yes. We can log activity and meetings directly in your CRM." },
      { q: "Is there a long contract?", a: "No. Monthly plans can be cancelled with notice as set out in the agreement." },
    ],
  },
};
