# Personal Portfolio

**Live Demo:** [https://www.trtieens.id.vn/](https://www.trtieens.id.vn/)

Personal engineering portfolio built with React 19, TypeScript, Vite, Tailwind CSS v4, React Router v7, and Framer Motion. Showcases fullstack products, applied AI/ML projects, and application security work alongside resume, skills, and verified contact workflows.

## Key Features

- **Home:** Introduction, career focus, quick links to projects, and direct CV download (`/CV.pdf`).
- **Resume:** Tabbed experience and education timeline with responsive layout.
- **Skills:** Categorized technical stack (AI & ML, Web Development, Cybersecurity), TOEIC certification, and languages.
- **Projects:** 9 curated projects across **Fullstack**, **AI & ML**, and **Security** with category filters, technology filters, keyword search, concrete engineering highlights, live demos, and public GitHub links (including **Agent Office** pixel-art telemetry studio).
- **Contact:** Accessible inline validation with Web3Forms integration and honest `mailto:` fallback when form delivery credentials are not configured.
- **Dark Mode:** Light and dark theme support.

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
- Contact form validation boundaries and encoded `mailto:` fallback generation.
