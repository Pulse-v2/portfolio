import type { Profile } from "@/types/profile";

/**
 * Single source of truth for personal information.
 * Update values here; no component hardcodes any of this.
 */
export const profile: Profile = {
  name: "Serhii Demianyk",
  initials: "SD",
  title: "Full-stack Engineer (React, TypeScript)",
  location: "Uzhhorod, Ukraine",
  experienceLabel: "6 years in web development (8+ in tech)",
  statement:
    "I ship products end to end: PostgreSQL data model, business logic, Next.js / React UI, CI and release.",
  supporting:
    "Full-stack engineer focused on React and TypeScript. I owned 3 production logistics apps used by 29,000+ drivers and built a retail CRM solo in 6 months.",
  summary:
    "Full-stack engineer (React, TypeScript) with 6 years in web development. Ships products end to end, from the PostgreSQL data model to the Next.js / React UI, CI and release.",
  heroTechnologies: [
    "React",
    "TypeScript",
    "Next.js",
    "PostgreSQL",
    "Supabase",
    "Vue 3",
    "Three.js",
  ],
  about: [
    "I'm a full-stack engineer with 6 years in web development and 8+ in tech, focused on React and TypeScript. I take products from the PostgreSQL data model and business logic to the Next.js / React UI, CI and release.",
    "At Digis I owned three production logistics apps for a French logistics company, used by 100+ operators and 29,000+ drivers across 14,000+ missions a month. For a clothing retailer I built a CRM on my own in six months, from architecture to release, replacing the spreadsheets 25+ staff used to run the business.",
    "I work directly with clients and often propose my own features or changes when a requested solution doesn't fit. I use AI coding agents (Claude Code, Cursor) daily and review everything they produce; I've shipped OpenAI-based text and photo moderation to real users.",
  ],

  // Hidden by default. Turn on only when the label is actually true.
  availability: {
    visible: true,
    label: "Available to start immediately",
  },

  email: "demianik.serhii@gmail.com",

  socials: {
    linkedin: "https://www.linkedin.com/in/serhii-demianyk",
    github: "https://github.com/Pulse-v2",
  },

  // The Download CV buttons appear only once this file exists in /public.
  cv: {
    path: "/files/cv/Serhii_Demianyk_CV.pdf",
    fileName: "Serhii_Demianyk_CV.pdf",
  },

  languages: [
    { name: "Ukrainian", level: "Native" },
    { name: "English", level: "Professional working proficiency" },
  ],

  education: [
    {
      title: "Master of Applied Physics",
      institution: "Uzhhorod National University",
      period: "September 2010 — June 2016",
    },
    {
      title: "Frontend Development Courses",
      institution: "IT Step Academy",
      period: "May 2021 — October 2021",
    },
  ],

  contactMessage:
    "Have an interesting project or opportunity? I'd be happy to connect.",
};
