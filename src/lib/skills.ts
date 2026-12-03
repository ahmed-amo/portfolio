/** Tight skill set from CV — no kitchen-sink stack. */
export const skillsByCapability = {
  "AI & Data": [
    "PyTorch",
    "CNN / Computer Vision",
    "NLP",
    "Pandas · NumPy",
  ],
  Backend: ["Laravel", "NestJS", "Node.js", "FastAPI", "REST · JWT"],
  "Frontend & Mobile": ["React", "Next.js", "React Native", "Tailwind"],
  "Cloud & DevOps": [
    "GCP (Cloud Run · SQL · Storage)",
    "Docker",
    "GitHub Actions",
  ],
  Data: ["PostgreSQL", "MySQL", "Redis", "Prisma"],
} as const;

/** Curated icons only — what recruiters should remember. */
export const skillIcons = [
  {
    name: "TypeScript",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  {
    name: "Python",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  {
    name: "Laravel",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",
  },
  {
    name: "NestJS",
    src: "https://cdn.simpleicons.org/nestjs/ffffff",
  },
  {
    name: "Next.js",
    src: "https://cdn.simpleicons.org/nextdotjs/ffffff",
  },
  {
    name: "React",
    src: "https://cdn.simpleicons.org/react/ffffff",
  },
  {
    name: "PostgreSQL",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  {
    name: "GCP",
    src: "https://cdn.simpleicons.org/googlecloud/ffffff",
  },
  {
    name: "Docker",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  {
    name: "PyTorch",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",
  },
] as const;
