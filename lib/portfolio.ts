/**
 * Sample deliverables for the /portfolio page.
 *
 * Every person, company, email and number below is FICTIONAL. Company domains
 * use the reserved ".example" top-level domain so they can never belong to a
 * real business. The page labels all of this clearly as sample data. The
 * purpose is to show the format, depth and quality of what clients receive,
 * not to present real prospects or real results.
 */

export type Market = "USA" | "UK" | "UAE";

export interface SampleLead {
  id: string;
  company: string;
  domain: string;
  industry: string;
  employees: string;
  location: string;
  market: Market;
  contact: string;
  title: string;
  email: string;
  emailStatus: "Verified" | "Verified (catch-all checked)";
  signal: string;
  fit: "A" | "B";
}

export const sampleLeads: SampleLead[] = [
  {
    id: "L-0142",
    company: "Northbeam Analytics",
    domain: "northbeam.example",
    industry: "B2B SaaS · Revenue analytics",
    employees: "51–200",
    location: "Austin, TX",
    market: "USA",
    contact: "Jordan Hale",
    title: "VP of Sales",
    email: "jordan.hale@northbeam.example",
    emailStatus: "Verified",
    signal: "Hiring 3 SDRs (job posts, last 14 days)",
    fit: "A",
  },
  {
    id: "L-0143",
    company: "Quayside Cloud",
    domain: "quaysidecloud.example",
    industry: "IT services · Managed cloud",
    employees: "201–500",
    location: "Manchester",
    market: "UK",
    contact: "Priya Raman",
    title: "Head of Growth",
    email: "p.raman@quaysidecloud.example",
    emailStatus: "Verified",
    signal: "Opened a new office in Leeds",
    fit: "A",
  },
  {
    id: "L-0144",
    company: "Ledgerline",
    domain: "ledgerline.example",
    industry: "Fintech SaaS · AP automation",
    employees: "11–50",
    location: "Denver, CO",
    market: "USA",
    contact: "Marcus Bell",
    title: "Co-founder & CEO",
    email: "marcus@ledgerline.example",
    emailStatus: "Verified",
    signal: "Announced seed funding round",
    fit: "A",
  },
  {
    id: "L-0145",
    company: "Brightforge Digital",
    domain: "brightforge.example",
    industry: "Software development agency",
    employees: "51–200",
    location: "Bristol",
    market: "UK",
    contact: "Hannah Ward",
    title: "Commercial Director",
    email: "hannah.ward@brightforge.example",
    emailStatus: "Verified (catch-all checked)",
    signal: "New case study page on fintech builds",
    fit: "B",
  },
  {
    id: "L-0146",
    company: "Falconpoint Systems",
    domain: "falconpoint.example",
    industry: "Cybersecurity services",
    employees: "51–200",
    location: "Dubai",
    market: "UAE",
    contact: "Omar Haddad",
    title: "Business Development Director",
    email: "omar.haddad@falconpoint.example",
    emailStatus: "Verified",
    signal: "Expanding to KSA (LinkedIn announcement)",
    fit: "A",
  },
  {
    id: "L-0147",
    company: "Stackwise HR",
    domain: "stackwise.example",
    industry: "HR tech SaaS",
    employees: "51–200",
    location: "Chicago, IL",
    market: "USA",
    contact: "Elena Ruiz",
    title: "Director of Revenue Operations",
    email: "e.ruiz@stackwise.example",
    emailStatus: "Verified",
    signal: "Switched CRM (job post mentions HubSpot migration)",
    fit: "B",
  },
  {
    id: "L-0148",
    company: "Meridian Data Partners",
    domain: "meridiandata.example",
    industry: "Data engineering consultancy",
    employees: "11–50",
    location: "London",
    market: "UK",
    contact: "Tom Ashby",
    title: "Founder",
    email: "tom@meridiandata.example",
    emailStatus: "Verified",
    signal: "Founder posting about outbound hiring",
    fit: "A",
  },
  {
    id: "L-0149",
    company: "Sandline Logistics Tech",
    domain: "sandline.example",
    industry: "Logistics SaaS",
    employees: "201–500",
    location: "Abu Dhabi",
    market: "UAE",
    contact: "Aisha Rahman",
    title: "Head of Partnerships",
    email: "aisha.r@sandline.example",
    emailStatus: "Verified (catch-all checked)",
    signal: "Launched partner programme",
    fit: "B",
  },
  {
    id: "L-0150",
    company: "Pinecrest IT",
    domain: "pinecrestit.example",
    industry: "IT managed services (MSP)",
    employees: "51–200",
    location: "Raleigh, NC",
    market: "USA",
    contact: "Derek Owens",
    title: "COO",
    email: "derek.owens@pinecrestit.example",
    emailStatus: "Verified",
    signal: "Acquired a smaller MSP",
    fit: "A",
  },
  {
    id: "L-0151",
    company: "Clearpath Learning",
    domain: "clearpath.example",
    industry: "EdTech SaaS · Corporate training",
    employees: "11–50",
    location: "Edinburgh",
    market: "UK",
    contact: "Fiona MacLeod",
    title: "Head of Sales",
    email: "fiona@clearpath.example",
    emailStatus: "Verified",
    signal: "Hiring first Account Executive",
    fit: "A",
  },
];

/** One lead shown in full, the way a client sees a record in their sheet. */
export const leadAnatomy = {
  lead: sampleLeads[0],
  fields: [
    { label: "Why this account fits", value: "B2B SaaS, 51–200 staff, US based, sells to mid-market finance teams: matches the ICP exactly." },
    { label: "Buying signal", value: "Three SDR job posts in the last 14 days. They are building outbound now, so pipeline is a priority this quarter." },
    { label: "Decision-maker check", value: "VP of Sales owns pipeline targets and the SDR hiring plan. Reports to the CEO." },
    { label: "Email check", value: "Verified mailbox, no catch-all risk, last checked 2 days before sending." },
    { label: "Personal first line", value: "“Saw Northbeam is hiring three SDRs this month. Building a team that size usually means the next quarter’s number is already set.”" },
    { label: "Suggested angle", value: "Shorten the ramp time of the new SDRs (the first 90 days)." },
  ],
};

/** Written for a fictional client, "Pipelane", that sells SDR onboarding and coaching. */
export const sampleClient = { name: "Pipelane", offer: "SDR onboarding and sales coaching for SaaS teams", sender: "Sara Lin" };

export const sampleSequence = [
  {
    step: "Email 1",
    day: "Day 1",
    subject: "3 new SDRs at Northbeam",
    body:
      "Hi Jordan,\n\nSaw Northbeam is hiring three SDRs this month. Building a team that size usually means next quarter’s number is already set.\n\nThe slow part is the first 60 to 90 days before new reps book steady meetings. Pipelane runs a four-week onboarding programme for SaaS SDR teams that shortens that ramp.\n\nWorth a short call to see if it fits your hiring plan?\n\nSara",
  },
  {
    step: "Email 2",
    day: "Day 4",
    subject: "Re: 3 new SDRs at Northbeam",
    body:
      "Hi Jordan,\n\nOne idea: we could start with the three new hires only, using your real ICP and call recordings, so they practise on the deals they will actually work.\n\nHappy to share the week-by-week plan.\n\nSara",
  },
  {
    step: "Email 3",
    day: "Day 9",
    subject: "Close the loop?",
    body:
      "Hi Jordan,\n\nI don’t want to fill your inbox. If onboarding support isn’t a priority right now, just say so and I won’t follow up.\n\nIf it is, I can send a one-page outline for Northbeam.\n\nSara",
  },
];

/** Illustrative weekly report numbers. Not a client result. */
export const sampleReport = {
  week: "Week 3 of a 30-day pilot (illustrative)",
  kpis: [
    { label: "New prospects researched", value: "250" },
    { label: "Emails delivered", value: "98%" },
    { label: "Replies", value: "21" },
    { label: "Positive replies", value: "7" },
    { label: "Meetings booked", value: "3" },
  ],
  notes: [
    "Subject lines that name the buying signal got the most replies.",
    "UK IT services replied faster than US SaaS this week, so next week shifts 20% of volume to the UK.",
    "Two prospects asked to talk next quarter: added to a follow-up list for March.",
  ],
};

export const icpExamples = [
  {
    title: "B2B SaaS (Series A to C)",
    rows: [
      ["Company size", "50–500 employees"],
      ["Markets", "USA, UK"],
      ["Decision-makers", "VP Sales, Head of Growth, CRO"],
      ["Buying signals", "SDR hiring, new funding, new product launch"],
      ["Exclude", "Existing clients, competitors, companies under 20 staff"],
    ],
  },
  {
    title: "IT services and MSPs",
    rows: [
      ["Company size", "20–300 employees"],
      ["Markets", "USA, UK, UAE"],
      ["Decision-makers", "Founder, COO, Business Development Director"],
      ["Buying signals", "New office, acquisition, new service line"],
      ["Exclude", "Resellers only, government-only suppliers"],
    ],
  },
  {
    title: "Software development agencies",
    rows: [
      ["Company size", "10–200 employees"],
      ["Markets", "UK, USA"],
      ["Decision-makers", "Founder, Commercial Director"],
      ["Buying signals", "New case studies, hiring sales, new tech partnership"],
      ["Exclude", "Freelancer marketplaces, agencies under 5 staff"],
    ],
  },
];
