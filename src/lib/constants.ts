/**
 * Single source of truth for public contact / identity links.
 * Do not duplicate these URLs in components.
 */
export const SITE = {
  name: "Ahmed Amokrane",
  role: "AI Engineer & Full-Stack Engineer",
  tagline: "shipping production systems on GCP",
  email: "amokrane.ahmed10@gmail.com",
  location: "Constantine, Algeria",
  github: "https://github.com/ahmed-amo",
  /** [ADD: canonical LinkedIn URL] — verify before publishing */
  linkedin: "[ADD: canonical LinkedIn URL]",
  resumePath: "/Ahmed_Amokrane_AI_Full_Stack_Engineer.pdf",
  proofLine:
    "Aayla: multi-tenant SaaS live across 20+ restaurants, 12,000+ orders.",
} as const;
