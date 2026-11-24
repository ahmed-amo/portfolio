export const experience = [
  {
    period: "2025 – Present",
    company: "Alkama Cars Company",
    role: "Full-Stack Engineer",
    bullets: [
      "Shipped fleet and showroom management (NestJS, React, PostgreSQL) used across 10+ showrooms and 1,000+ clients.",
      "Deployed on Railway with automated CI/CD.",
      "[ADD: metric — e.g. deploy frequency, incident reduction, feature owned]",
    ],
  },
  {
    period: "2024",
    company: "Weliox",
    role: "Backend Engineer",
    bullets: [
      "Designed NestJS backend architecture and REST APIs for a live commercial SaaS invoicing product.",
      "Built quote-to-invoice, multi-company support, real-time treasury tracking, e-invoicing compliance, secure multi-user accounts, and Excel/PDF export.",
      "[ADD: metric — e.g. companies onboarded, invoices processed]",
    ],
  },
  {
    period: "2024",
    company: "Algeorithme",
    role: "Full-Stack Engineer",
    bullets: [
      "Shipped 10+ production web and mobile apps for external clients.",
      "CI/CD with GitHub Actions and Docker; deployed on Linux VPS and AWS S3 with Nginx.",
      "Worked directly with clients on requirements.",
    ],
  },
] as const;

export const education = [
  {
    period: "2024 – 2026",
    title: "Master's in AI & Data Science",
    org: "University of Constantine 2",
  },
  {
    period: "2020 – 2023",
    title: "Bachelor's in Software Engineering",
    org: "University of Constantine 2",
  },
] as const;

export const languages = [
  { name: "English", level: "C1" },
  { name: "French", level: "B2" },
  { name: "Arabic", level: "Native" },
] as const;
