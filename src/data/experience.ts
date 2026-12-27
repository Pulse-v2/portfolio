import type { ExperienceEntry } from "@/types/experience";

/**
 * Work history, newest first. Dates are "YYYY-MM".
 * engagement / arrangement are set only where they are known; overlapping
 * engagements are detected from the dates automatically.
 */
export const experience: ExperienceEntry[] = [
  {
    id: "digis",
    company: "Digis",
    role: "Full-stack Developer",
    start: "2025-05",
    end: "2026-12",
    current: true,
    arrangement: "Remote",
    client: "French logistics company (project completed in November 2026)",
    summary:
      "Owned 3 production logistics apps (back-office admin panels and driver portals) end to end, from the PostgreSQL data model to UI and release, serving 100+ operators and 29,000+ drivers across 14,000+ missions a month.",
    contributions: [
      "Made the architecture decisions for all 3 apps: Supabase / PostgreSQL schema and business logic for 500,000+ operational records; grew from frontend-only to full-stack ownership within the first months.",
      "Moved the apps from platform hosting to our own servers via GitHub exports, for better event tracking and flexible releases.",
      "Automated 50+ operational workflows, including document processing, with n8n and external APIs, saving ~40 hours of manual work a week.",
      "Shipped 15 features in React and Next.js, including a standalone mission calendar page with multiple filters, driver profile and mission views and a mission map, embedded in the low-code platform via iframe.",
      "Built a Vue 3 component to upload, replace and preview driver photos and PDF documents, then reused it in a second product for mission insurance subscriptions.",
      "Wrote other custom Vue 3 and TypeScript components, such as date-range calendars for filters.",
      "Reviewed code for all 3 apps, covered critical mission flows with Vitest and Playwright, and ran releases through GitHub-based CI/CD.",
      "Built a shared accessible design system and developer handover docs.",
      "Worked directly with the client and often proposed my own features or changes when a requested solution didn't fit.",
    ],
    technologies: ["TypeScript", "Supabase", "PostgreSQL", "React", "Next.js", "Vue 3", "WeWeb", "n8n", "Vitest", "Playwright"],
  },
  {
    id: "merge-rocks",
    company: "Merge Rocks",
    role: "Full-stack Developer",
    start: "2025-10",
    end: "2026-04",
    engagement: "Contract",
    arrangement: "Remote",
    summary:
      "Sole engineer on a CRM for a clothing and accessories retailer: architecture, PostgreSQL data model, UI and release in 6 months.",
    contributions: [
      "Built customer, order, product and inventory modules with role-based access.",
      "Added supplier-debt and per-order profit reporting for 25+ staff.",
      "Replaced the spreadsheets the team used to run the business.",
    ],
    technologies: ["WeWeb", "Supabase", "PostgreSQL"],
  },
  {
    id: "nocode-rebels",
    company: "VamosWatu (formerly NoCode Rebels)",
    role: "Frontend Developer",
    start: "2024-05",
    end: "2025-05",
    engagement: "Contract",
    arrangement: "Hybrid",
    summary: "Built and improved several client products on no-code / low-code stacks.",
    projects: [
      {
        title: "Social media analytics dashboard",
        description: "Dynamic filters and real-time insights for 2,000+ users.",
      },
      {
        title: "Email and calendar web app",
        description: "A Superhuman-style email and calendar client across multiple connected accounts, on Nylas and Outseta.",
      },
      {
        title: "Tech nonprofit search",
        description: "Search over 10,000+ nonprofits by region, technology and issue area on Xano, with HubSpot sync via REST API.",
      },
      {
        title: "Web3 social network",
        description: "OpenAI API moderation of text and photos in posts on a Reddit-style Web3 crypto social network, where logged user actions determined earnings.",
      },
    ],
    contributions: [
      "Cut page load from 7.3 s to 2.2 s on existing projects.",
      "Built real-time chat, likes, comments, notifications, email and calendar updates over WebSocket (Xano).",
      "Mentored 5 junior developers through code review and pairing.",
    ],
    technologies: ["WeWeb", "Xano", "HubSpot", "Outseta", "Nylas", "OpenAI API", "REST APIs", "WebSocket", "JavaScript"],
  },
  {
    id: "bridgelt",
    company: "BridgeLT",
    role: "Frontend / WebAR Developer",
    start: "2023-03",
    end: "2024-04",
    engagement: "Freelance",
    arrangement: "Remote",
    summary:
      "Built interactive browser lessons with 3D models and augmented reality for an educational platform.",
    contributions: [
      "Built 60+ interactive browser lessons with Three.js / WebGL running at a steady 30 FPS on mid-range phones.",
      "Created reusable React components and custom hooks for 3D interactions, cutting new-lesson build time from ~7 to 2–3 days.",
      "Worked in an English-speaking team with designers, scriptwriters, and testers.",
    ],
    technologies: ["React", "TypeScript", "Three.js", "WebGL", "A-Frame"],
  },
  {
    id: "startup-project",
    company: "Freelance projects",
    role: "Full-stack Developer",
    start: "2022-03",
    end: "2023-07",
    engagement: "Freelance",
    arrangement: "Remote",
    summary: "Two separate products, worked on in parallel.",
    projects: [
      {
        title: "Retail CRM",
        description:
          "Angular + Supabase CRM handling 1,000+ orders a month, with multi-currency invoices, payouts and consolidated reports; live delivery status via the Nova Poshta API.",
        technologies: ["Angular", "Supabase", "PostgreSQL", "Nova Poshta API"],
      },
      {
        title: "Social PWA for pet owners",
        description:
          "Photo sharing, Zulip-based messaging, an events calendar and Firebase Auth.",
        technologies: ["React", "TypeScript", "Redux", "Recoil", "Firebase", "Zulip"],
      },
    ],
  },
  {
    id: "thinkmobiles",
    company: "ThinkMobiles",
    role: "Junior Frontend / PHP Developer",
    start: "2021-01",
    end: "2022-02",
    summary: "Worked on frontend development and WordPress-based projects.",
    contributions: [
      "Created interface components and customized forms.",
      "Implemented website functionality.",
      "Worked with WordPress themes and plugins.",
      "Integrated frontend layouts into WordPress.",
      "Worked with PHP and MySQL.",
    ],
    technologies: ["React", "PHP", "WordPress", "MySQL"],
  },
  {
    id: "isp-compot",
    company: "ISP Kompot",
    role: "Director & System Administrator",
    start: "2018-03",
    end: "2020-12",
    summary: "Ran a local internet service provider with a team of 5 and 3,000 subscribers.",
  },
];
