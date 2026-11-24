export type ProjectStatus =
  | "Production"
  | "Academic"
  | "Personal"
  | "Placeholder";

export type FeaturedProject = {
  id: string;
  number: string;
  title: string;
  tagline: string;
  stack: string[];
  status: ProjectStatus;
  href: string;
  image?: string;
  links?: { label: string; url: string }[];
};

export const featuredProjects: FeaturedProject[] = [
  {
    id: "aayla",
    number: "01",
    title: "Aayla",
    tagline:
      "Multi-tenant food delivery & ordering SaaS — live across 20+ restaurants, 12,000+ orders.",
    stack: ["Laravel", "Next.js", "React Native", "PostgreSQL", "GCP"],
    status: "Production",
    href: "/work/aayla",
    links: [],
  },
  {
    id: "alkama",
    number: "02",
    title: "Alkama Cars",
    tagline:
      "Fleet & showroom management — used across 10+ showrooms, 1,000+ clients.",
    stack: ["NestJS", "React", "PostgreSQL", "Railway", "CI/CD"],
    status: "Production",
    href: "/work/alkama",
    image: "/images/projects/Alkma-cars/laptop.png",
    links: [{ label: "Live", url: "https://alkma-cars-company.com/" }],
  },
  {
    id: "weliox",
    number: "03",
    title: "Weliox",
    tagline:
      "SaaS invoicing — quote-to-invoice, multi-company, real-time treasury, e-invoicing compliance.",
    stack: ["NestJS", "REST", "PostgreSQL"],
    status: "Production",
    href: "/work/weliox",
    links: [],
  },
  {
    id: "ai-slot",
    number: "04",
    title: "AI project",
    tagline:
      "Reserved slot for one evidence-based AI project with an honest Production / Academic / Personal label.",
    stack: ["[ADD: stack]"],
    status: "Placeholder",
    href: "/work/ai-slot",
    links: [],
  },
];

/** Real Aayla numbers only — no invented metrics */
export const aaylaLiveStats = [
  { key: "restaurants", label: "restaurants", value: "20+" },
  { key: "orders", label: "orders", value: "12,000+" },
  { key: "tenancy", label: "architecture", value: "multi-tenant" },
  { key: "cloud", label: "cloud", value: "GCP" },
  {
    key: "services",
    label: "gcp_services",
    value: "[ADD: Cloud Run / Cloud SQL / …]",
  },
] as const;
