export const experience = [
  {
    period: "2024 – Present",
    company: "Nova Systems",
    role: "Founder & Full Stack Engineer",
    live: true,
    bullets: [
      "Designed and delivered 20+ web, ERP, SaaS, and mobile apps for business clients.",
      "Full-stack delivery with Laravel, Next.js, NestJS, and PostgreSQL.",
      "Deployed on GCP (Cloud Run, Cloud SQL, Cloud Storage) with Docker + GitHub Actions CI/CD.",
      "Led projects Agile/Scrum — requirements through production release.",
    ],
  },
  {
    period: "2026",
    company: "Weliox",
    role: "Full Stack Engineer",
    live: true,
    bullets: [
      "Built invoicing SaaS (NestJS, PostgreSQL): quotes, invoices, multi-company, cash-flow tracking.",
      "Used by 10+ Algerian companies with secure REST APIs, access controls, and compliance-minded data protection.",
    ],
  },
  {
    period: "2026",
    company: "Alkama Cars Company",
    role: "Full Stack Developer",
    live: true,
    bullets: [
      "Built fleet & showroom ERP (NestJS, React, PostgreSQL) with CI/CD.",
      "Live in 10+ showrooms — sales, vehicles, employees, operations for 1,000+ customers.",
    ],
  },
] as const;

export const education = [
  {
    period: "2026",
    title: "Master's in Artificial Intelligence and Data Science",
    org: "Constantine 2 University",
  },
  {
    period: "2023",
    title: "Bachelor's in Software Engineering",
    org: "Constantine 2 University",
  },
] as const;

export const languages = [
  { name: "English", level: "C1" },
  { name: "French", level: "B2" },
  { name: "Arabic", level: "Native" },
  { name: "German", level: "A1" },
] as const;
