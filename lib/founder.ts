/**
 * Founder authority & portfolio data (Section 2 of master prompt).
 * Real, verified founder information only. No fabricated experience,
 * clients, revenue, certifications, or results.
 */

export const founder = {
  name: "Abdul Rehman Raza",
  role: "Founder",
  positioning:
    "Founder of RDX Revenue Agency | Software & AI Enthusiast | Entrepreneur | B2B Lead Generation",
  bio: [
    "Abdul Rehman Raza is a technology-focused entrepreneur interested in software development, AI-powered solutions, business automation, and digital business growth.",
    "He has worked on building software products and entrepreneurial projects, combining technical development with practical business execution.",
  ],
  email: "rdxrevenueagency@gmail.com",
  social: {
    linkedin: "https://www.linkedin.com/in/rdx-revenue-agency-b4a27a444/",
    twitter: "https://x.com/RDXAgency",
    instagram: "https://instagram.com/rdxrevenueagency",
  },
  // Photograph placeholder — no real image provided yet.
  photoUrl: null as string | null,
};

export interface Project {
  name: string;
  description: string;
  url?: string;
  github?: string;
  status: "live" | "in-development" | "past";
}

/**
 * Founder projects. Only real projects are listed. Features are described
 * accurately and without inventing capabilities.
 */
export const projects: Project[] = [
  {
    name: "RDX Revenue Agency",
    description:
      "B2B lead generation and prospect research agency. Focused on researching target companies, identifying decision-makers, building structured prospect databases, and running personalized outreach workflows.",
    status: "live",
  },
  {
    name: "PinForge AI",
    description:
      "AI-powered Pinterest marketing and automation SaaS focused on product promotion workflows, AI-assisted content, and Pinterest publishing automation.",
    status: "in-development",
  },
  {
    name: "PagePilot",
    description:
      "A software/product project in the founder's portfolio. Its specific functionality is documented in its own repository and documentation.",
    status: "in-development",
  },
  {
    name: "Facebook Automation Platform",
    description:
      "A software project focused on automating platform-related workflows. Its real capabilities are described in its own implementation and documentation.",
    status: "in-development",
  },
  {
    name: "Sendory / Email Automation",
    description:
      "An email automation project in the founder's portfolio. Described accurately based on available implementation; no production users or revenue are claimed.",
    status: "in-development",
  },
];
