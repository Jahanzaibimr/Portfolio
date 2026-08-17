export type Project = {
  slug: string;
  name: string;
  year: string;
  tagline: string;
  description: string;
  stack: string[];
  url?: string;
  accent: string;
  accentSoft: string;
  dark: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "nexora-ai",
    name: "Nexora AI",
    year: "2026",
    tagline: "AI-powered lead automation platform",
    description:
      "A full-stack SaaS platform that helps businesses stop losing leads to slow response times. Built a live pipeline dashboard, authenticated client portal, and a customizable business knowledge base, all backed by a real-time Supabase database.",
    stack: ["Next.js", "Supabase", "TypeScript", "Framer Motion"],
    url: "https://nexora-ai-ebon.vercel.app/",
    accent: "#7c5cfc",
    accentSoft: "#7c5cfc14",
    dark: "#0a0b0d",
  },
  {
    slug: "fanatic-gym",
    name: "Fanatic Gym",
    year: "2026",
    tagline: "Premium gym landing page & brand site",
    description:
      "A high-energy marketing site for a Karachi-based gym, built around custom motion design: an interactive cursor-reactive background, a halftone portrait effect, and smooth inertial scrolling for a premium, physical feel.",
    stack: ["Next.js", "Framer Motion", "Canvas"],
    url: "https://fanatic-gym-webapp.vercel.app/",
    accent: "#f5680f",
    accentSoft: "#f5680f14",
    dark: "#0a0a0a",
  },
];
