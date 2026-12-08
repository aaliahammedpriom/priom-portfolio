# Priom Portfolio — Next.js

Static portfolio site for A Ali Ahammed Priom, built with Next.js (App Router), TypeScript, and Tailwind CSS. Content is currently mock/static, sourced from the GitHub profile README and CV, and lives entirely in `src/data/portfolio.ts` — edit that one file to update any text on the site.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

- `src/data/portfolio.ts` — all content (profile, skills, experience, projects, education). Edit this to change site copy.
- `src/components/` — one component per section (Hero, About, Skills, Experience, Projects, Education, Contact) plus shared pieces (`TerminalBar`, `SectionHeader`, `BrandIcons`).
- `src/app/` — root layout, global styles, and the single page that assembles the sections.

## Going dynamic later

- **Contact form**: currently a static mock (`src/components/Contact.tsx`) that just shows a success message on submit. Wire it to an API route (`src/app/api/contact/route.ts`) plus an email service (Resend, Nodemailer + SMTP, Formspree, etc.) when ready.
- **Projects/skills/experience**: move the arrays in `src/data/portfolio.ts` into a database or CMS (Prisma/Postgres, Sanity, etc.) and fetch them in the relevant server components — the component props/shapes already match, so this is mostly a data-source swap.
- **GitHub stats**: consider adding a live GitHub stats card (e.g. via the GitHub REST API) once you're fetching data dynamically.

## Notes

- Fonts (Inter, JetBrains Mono) load via a Google Fonts `<link>` tag in `src/app/layout.tsx` — requires internet access at runtime (works on any normal host/browser).
- Dark, terminal-inspired theme matches the visual language already used in your GitHub README (`>_whoami`, `>_ls ./skills`, etc.) — colors and fonts are defined as CSS variables in `src/app/globals.css`.
