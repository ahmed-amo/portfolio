# Ahmed Amokrane — Portfolio

Portfolio for **Ahmed Amokrane**, AI Engineer & Full-Stack Engineer shipping production systems on GCP.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- EmailJS (contact form; env-based keys)
- Vercel Analytics

## Setup

```bash
npm install
cp .env.example .env.local   # add EmailJS keys
npm run dev
```

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |

## Structure

```
src/
  app/           # routes (home, work/[slug], 404)
  components/    # page sections
  lib/constants.ts
public/
  Ahmed_Amokrane_AI_Full_Stack_Engineer.pdf
  images/projects/
```

Featured work (exactly four): **Aayla**, **Alkama Cars**, **Weliox**, **AI project slot**.

## Author

**Ahmed Amokrane**

- GitHub: [ahmed-amo](https://github.com/ahmed-amo)
- Email: amokrane.ahmed10@gmail.com
- LinkedIn: [ahmed-amokrane](https://www.linkedin.com/in/ahmed-amokrane-95122334b/)
