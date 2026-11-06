/**
 * Founder authority & portfolio data — source of truth is the
 * "Abdul Rehman Raza — Founder Information & SEO Dossier".
 *
 * STRICT ACCURACY RULES (from dossier):
 * - Never invent clients, revenue, awards, certifications, or results.
 * - Keep PinForge AI and Sendory statuses accurate.
 * - PagePilot and Facebook Automation remain UNPUBLISHED (insufficient data).
 * - Do not claim 1,000+ leads or 100+ delivered orders (unverified).
 * - Do not publish unverified CGPA or internship completion.
 */

export const founder = {
  name: "Abdul Rehman Raza",
  title: "Founder",
  company: "RDX Revenue Agency",
  headline:
    "Founder of RDX Revenue Agency | B2B Lead Generation | Software, AI and Automation",
  positioning:
    "Technology Entrepreneur · Software Development · B2B Lead Generation",

  location: {
    city: "Lahore",
    country: "Pakistan",
  },

  education: {
    degree: "BS Data Science",
    institution: "Superior University Lahore",
    department: "Software Engineering",
    campus: "Gold Campus",
    period: "2024–2028",
  },

  bio: [
    "Abdul Rehman Raza is a technology-oriented entrepreneur, software developer and the founder of RDX Revenue Agency, a B2B lead generation agency focused on helping technology and software businesses identify relevant prospects and develop structured outbound acquisition opportunities.",
    "His interests lie at the intersection of business development, software engineering, artificial intelligence and automation. Through an academic background in Data Science and practical software development projects, he has developed experience working with Python, backend technologies, databases, APIs and AI-powered applications.",
    "At RDX Revenue Agency, Abdul focuses on business strategy, agency development, prospect research, B2B market positioning, team coordination and technology-supported lead generation workflows.",
  ],

  email: "rdxrevenueagency@gmail.com",

  social: {
    linkedin: "https://linkedin.com/in/rdx-revenue-agency-b4a27a444/",
    instagram: "https://www.instagram.com/rdxrevenueagency/",
    github: "https://github.com/AbdulRehmanRaza03",
    portfolio: "https://abdulrehmanraza03.github.io/My-Portfolio/",
  },

  // Photograph placeholder — no real image provided yet.
  photoUrl: null as string | null,

  // Expertise (for Person schema `knowsAbout` + visible content)
  expertise: [
    "B2B Lead Generation",
    "Prospect Research",
    "Company Research",
    "Business Development",
    "Software Development",
    "Python Programming",
    "Backend Development",
    "AI Integration",
    "SaaS Development",
    "Workflow Automation",
    "Data Science",
    "Email Automation",
  ],
};

export interface Project {
  name: string;
  tagline: string;
  description: string;
  features: string[];
  technologies: string[];
  role: string;
  status: "Ready" | "In Development" | "Unverified";
  statusLabel: string;
  url?: string;
  published: boolean;
}

/**
 * Founder projects — only projects with sufficient verified information are
 * published. PagePilot and Facebook Automation remain unpublished.
 */
export const projects: Project[] = [
  {
    name: "PinForge AI",
    tagline: "AI-powered Pinterest marketing & affiliate automation platform",
    description:
      "An AI-powered Pinterest marketing platform that helps users convert affiliate products into marketing pins and manage publishing workflows — reducing the manual work involved in creating, organizing and publishing affiliate product pins.",
    features: [
      "Affiliate product pin workflows",
      "AI-assisted content generation",
      "Pinterest account connection (OAuth)",
      "Board retrieval and visibility",
      "Publishing queue and scheduling",
      "Affiliate link handling",
    ],
    technologies: [
      "Supabase",
      "DeepSeek API",
      "Pinterest API",
      "OAuth",
      "Cron Jobs",
    ],
    role: "Product development, backend integration, API configuration, authentication and troubleshooting",
    status: "Ready",
    statusLabel: "End-to-end functionality reported ready",
    url: "https://PinForgeAI.site",
    published: true,
  },
  {
    name: "Sendory",
    tagline: "Email automation platform (formerly ABD MailForge)",
    description:
      "An email automation platform designed to manage sender connections, recipients, campaigns and scheduled email delivery — reducing manual campaign management and repetitive email-sending tasks.",
    features: [
      "Gmail sender connections (OAuth)",
      "Campaign management",
      "CSV/Excel import & recipient deduplication",
      "Daily, weekly and monthly scheduling",
      "Background sending (Celery/Redis)",
      "Open/click tracking and queue controls",
    ],
    technologies: ["Python", "Gmail API", "OAuth", "Celery", "Redis"],
    role: "Product planning, architecture, backend development and integration",
    status: "In Development",
    statusLabel: "Developed; Stripe integration incomplete",
    published: true,
  },
  {
    name: "Developer Portfolio",
    tagline: "Personal developer portfolio",
    description:
      "A personal portfolio website presenting professional identity, technical work and the development portfolio.",
    features: ["Professional profile", "Project showcase"],
    technologies: ["GitHub Pages"],
    role: "Personal project",
    status: "Ready",
    statusLabel: "Public URL",
    url: "https://abdulrehmanraza03.github.io/My-Portfolio/",
    published: true,
  },
];

/**
 * Entrepreneurial journey timeline (historical, accurate).
 */
export const journey = [
  {
    title: "Early online business experiments",
    description:
      "Explored online product selling through Markaz and Facebook Marketplace, handling product selection, promotion and order management.",
  },
  {
    title: "E-commerce brand",
    description:
      "Developed ABD Wears, an online clothing and tracksuit business, gaining practical experience in digital selling and customer acquisition.",
  },
  {
    title: "Software & AI product development",
    description:
      "Moved into building software products — PinForge AI (Pinterest automation) and Sendory (email automation) — integrating APIs, backend workflows and automation.",
  },
  {
    title: "Founded RDX Revenue Agency",
    description:
      "Established RDX Revenue Agency, a B2B lead generation agency built around structured company research, decision-maker identification and personalized outreach.",
  },
];

/**
 * Technical skills — grouped (accurate, no fake proficiency levels).
 */
export const skills = {
  "Programming Languages": ["Python", "JavaScript", "C++", "SQL"],
  "Backend Development": ["FastAPI", "Flask", "Django", "REST APIs", "SQLAlchemy"],
  "Frontend Development": ["React", "Next.js", "HTML", "CSS", "Streamlit"],
  Databases: ["PostgreSQL", "MySQL", "MongoDB", "Supabase", "Redis"],
  "AI & Machine Learning": [
    "OpenAI API",
    "DeepSeek API",
    "Prompt Engineering",
    "TensorFlow",
    "XGBoost",
  ],
  "Automation & APIs": ["Celery", "OAuth", "Gmail API", "Pinterest API", "Cron Jobs"],
  "Developer Tools": ["Git", "GitHub", "VS Code", "GitHub Copilot", "Zed"],
  "Cloud & Deployment": ["Vercel", "Render", "Railway", "Supabase", "GitHub Pages"],
  "Business Tools": ["Apollo", "Instantly", "Smartlead", "Lemlist", "Namecheap"],
};

/**
 * RDX responsibilities (leadership & business experience).
 */
export const rdxResponsibilities = [
  "Business strategy and agency positioning",
  "Market research (US and UK B2B opportunities)",
  "ICP and target-company development",
  "Prospect and decision-maker research",
  "Lead database organization",
  "Cold email strategy",
  "Team coordination and role allocation",
  "Operational planning and workflow development",
  "Website and brand development",
  "Client acquisition process development",
];
