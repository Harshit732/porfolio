// Curated from the live Vercel account (harshit732's projects) and the
// Harshit732 GitHub account. Selection favors projects that are live,
// working, and demonstrate a distinct skill — a few thin/duplicate/broken
// repos were deliberately left out (see README for the full list).

export const projects = [
  {
    slug: "sigma-tutorials",
    title: "Sigma Tutorials — The CLAT Blueprint",
    tagline: "Full-stack ed-tech platform with real auth and an admin console",
    category: "Full-Stack Web",
    tech: ["Next.js", "React", "MongoDB", "Mongoose", "JWT Auth", "Resend"],
    liveUrl: "https://sigma-tutorials.vercel.app",
    githubUrl: "https://github.com/Harshit732/sigma-tutorials",
    year: "2026",
    featured: true,
    description:
      "A landing page and mentorship platform for a CLAT (law entrance) coaching brand, rebuilt as a full Next.js app instead of a static template. Visitors can register, log in, and manage their profile from a protected dashboard — all backed by a real database and session auth, not a mock.",
    highlights: [
      "Registration and login backed by MongoDB, with bcrypt password hashing and JWT sessions in an httpOnly cookie",
      "Protected dashboard where users manage their profile and submit feedback",
      "Companion admin console for reviewing approvals and feedback (separate app, see below)",
      "Contact form wired to Resend for real server-side email delivery",
    ],
    companion: {
      label: "sigma-tutorials-admin",
      githubUrl: "https://github.com/Harshit732/sigma-tutorials-admin",
      liveUrl: "https://sigma-tutorials-admin.vercel.app",
      note: "Separate admin console for the same platform — student directory, approvals and feedback moderation.",
    },
  },
  {
    slug: "hospital-care",
    title: "Health Care — Hospital Information Site",
    tagline: "Multi-department hospital site with doctor profiles and locations",
    category: "Full-Stack Web",
    tech: ["React", "Vite", "JavaScript", "CSS"],
    liveUrl: "https://hospital-rho-sand.vercel.app",
    githubUrl: "https://github.com/Harshit732/Hospital",
    year: "2024",
    featured: true,
    description:
      "An informational site for a multi-department hospital — service listings, a doctor directory, and multi-city locations, built to look and feel like a real healthcare provider's site rather than a single mock page.",
    highlights: [
      "Nine service departments, from cardiology to pediatrics, each with its own description",
      "Doctor directory with expandable bios, qualifications and specialties",
      "Multi-city location listing (Lucknow, Delhi, Mumbai, Gorakhpur) with appointment and contact CTAs",
    ],
  },
  {
    slug: "delishbites",
    title: "DelishBites — Restaurant & Ordering UI",
    tagline: "Restaurant landing page with a full menu, ratings and reviews",
    category: "Web",
    tech: ["React", "Vite", "JavaScript", "CSS"],
    liveUrl: "https://restaurant-webpage-six.vercel.app",
    githubUrl: "https://github.com/Harshit732/restaurant-webpage",
    year: "2024",
    featured: true,
    description:
      "A restaurant ordering site that grew from a simple single-page menu into a full landing page with cuisine filters, per-dish ratings, and a review carousel. The earlier, simpler build is still live as a snapshot of the first iteration.",
    highlights: [
      "14-item menu with per-dish ratings and pricing",
      "Cuisine filtering across Fast Food, Vegetarian, Non-Veg, Chinese and Indian",
      "Customer review carousel and newsletter signup",
      "Iterated on an earlier single-page build of the same concept",
    ],
  },
  {
    slug: "dynamic-calendar",
    title: "Dynamic Calendar",
    tagline: "A month-view scheduler built from scratch, no calendar library",
    category: "Interactive UI",
    tech: ["React", "Vite", "JavaScript", "CSS"],
    liveUrl: "https://dynamic-calendar-gamma.vercel.app",
    githubUrl: "https://github.com/Harshit732/Dynamic-Calendar",
    year: "2024",
    featured: true,
    description:
      "A from-scratch month-view calendar — the date grid, month navigation, and event creation are all hand-rolled state management rather than a wrapped calendar library. The same appetite for interaction-heavy UI shows up in this portfolio's own widgets.",
    highlights: [
      "Full month-grid date math handled without a calendar library",
      "Click-to-create events with labels, month navigation and a 'Today' jump",
      "Direct precursor to the interactive widgets used on this portfolio",
    ],
  },
  {
    slug: "telecom-analytics",
    title: "Telecom SLA & Roaming KPI Analytics",
    tagline: "Python automation and Power BI reporting on network KPIs",
    category: "Data & Automation",
    tech: ["Python", "SQL", "Power BI", "Jupyter"],
    liveUrl: null,
    githubUrl: "https://github.com/Harshit732/telecom-sla-report",
    secondaryGithubUrl: "https://github.com/Harshit732/Roaming-KPI",
    secondaryLabel: "Roaming-KPI",
    year: "2026",
    featured: true,
    description:
      "Two connected data projects out of a telecom/ECE background: an auto-generator that turns raw network data into SLA compliance reports, and a roaming KPI analysis pipeline that pulls data with SQL and visualizes it in Power BI.",
    highlights: [
      "Auto-generates SLA compliance reports from telecom network data with Python",
      "Roaming KPI analysis combining SQL extraction with Power BI dashboards",
      "Grounded in an electronics & communication engineering background, not just web dev",
    ],
  },
  {
    slug: "test-automation-framework",
    title: "Selenium Test Automation Framework",
    tagline: "Page-Object-Model UI test framework in Java",
    category: "Testing & Automation",
    tech: ["Java", "Selenium WebDriver", "Page Object Model", "Maven"],
    liveUrl: null,
    githubUrl: "https://github.com/Harshit732/Automation_Framework_setup",
    year: "2024",
    featured: true,
    description:
      "A reusable UI test framework built around the Page Object Model — each page's structure lives in its own class, separate from the test logic that exercises it, so tests stay readable as the app under test changes.",
    highlights: [
      "Page Object Model keeps test logic separate from page structure for easier maintenance",
      "Reusable base classes for browser setup and teardown across test suites",
      "Companion 'automation' repo with additional test scripts",
    ],
  },
];

export const moreProjects = [
  {
    title: "React Calculator",
    tech: "React",
    githubUrl: "https://github.com/Harshit732/ReactCalculator",
    liveUrl: "https://react-calculator-mu-three.vercel.app",
  },
  {
    title: "Gym Guide App",
    tech: "React + Tailwind CSS",
    githubUrl: "https://github.com/Harshit732/Gymapp",
    liveUrl: null,
  },
  {
    title: "Project Batch System",
    tech: "HTML/CSS UI build",
    githubUrl: "https://github.com/Harshit732/projectBatchSystem",
    liveUrl: "https://project-batch-system.vercel.app",
  },
  {
    title: "sigma-tutorials-admin",
    tech: "Next.js + MongoDB",
    githubUrl: "https://github.com/Harshit732/sigma-tutorials-admin",
    liveUrl: "https://sigma-tutorials-admin.vercel.app",
  },
];

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug) || null;
}

export function getAllSlugs() {
  return projects.map((p) => p.slug);
}
