# Personal Portfolio

**Live Demo:** [https://www.trtieens.id.vn/](https://www.trtieens.id.vn/)

Personal engineering portfolio built with React 19, TypeScript, Vite, Tailwind CSS v4, React Router v7, and Framer Motion. Showcases fullstack products, applied AI/ML projects, and application security work alongside resume, skills, and verified contact workflows.

## Key Features

- **Monochrome Architectural System:** Strictly black, white, and calibrated neutral zinc palette with native `color-scheme` / `light-dark()` Light & Dark theming, self-hosted `Schibsted Grotesk Variable` and `JetBrains Mono Variable` fonts, sharp `0px` geometry, and monochrome SVG technical schematics.
- **Home:** Asymmetric editorial hero, interactive Selected Works contact sheet with sticky preview stage, three-discipline engineering focus grid, and direct CV download (`/CV.pdf`).
- **Resume:** Print-style dossier with sticky personal details and filterable Experience/Education timeline (`All`, `Experience`, `Education`).
- **Skills:** 3-column hairline-divided technical stack matrix (AI & ML, Web Development, Cybersecurity), TOEIC `950 / 990` certification ledger, languages, and core practices.
- **Projects:** 9 curated projects across **Fullstack**, **AI & ML**, and **Security** with featured lead view, search, category and technology filters, native `<dialog>` case-study inspector (with optional color preview toggle for screenshots), live demos, and public GitHub links.
- **Contact:** Accessible monochrome inline validation with Web3Forms integration and honest `mailto:` fallback when form delivery credentials are not configured.
- **Dark Mode:** Two-state system-aware Light/Dark override (`src/utils/theme.ts`) persisted in `localStorage` with FOUC-prevention inline script.

## Local Setup & Verification

```bash
npm ci
npm run lint
npm test
npm run build
```

Run local dev server:

```bash
npm run dev
```

## Automated Tests

Vitest (`tests/portfolio.test.ts`) validates:

- Project ID uniqueness, valid categories, required highlights/technologies, HTTPS URL format, and existence of every thumbnail in `public/projects/`.
- Public GitHub repository coverage across Fullstack, AI & ML, and Security.
- Strict monochrome invariants: native `color-scheme` / `light-dark()` tokens with zero violet rules, neutral grayscale custom SVGs, and zero chromatic Tailwind utilities in `src/**/*.{ts,tsx}`.
- Contact form validation boundaries and encoded `mailto:` fallback generation.
