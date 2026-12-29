# DESIGN.md — Monochrome Architectural Monograph

## Visual World
Strictly monochrome (black, white, and calibrated neutral zinc grayscale) engineering monograph and archival contact sheet. Zero chromatic accents are used in CSS tokens, UI states, or custom SVG diagrams.

## Palette & Native Theming (`src/index.css`)
- Declares `<meta name="color-scheme" content="light dark">` with an inline synchronous FOUC-prevention script in `index.html`.
- Maps `<meta name="color-scheme">` overrides back to `:root` via `:has(> head > meta[name="color-scheme"][content="..."])`, paired with `light-dark()` and `@media (prefers-color-scheme: dark)` fallbacks.
- Light (Gallery Paper & Carbon Ink): ground `#f7f7f5`, card `#ffffff`, muted `#ececea`, ink `#09090b`, muted ink `#52525b`, border `#d4d4d8`, strong border `#18181b`.
- Dark (Obsidian & Bone): ground `#09090b`, card `#111113`, muted `#18181b`, ink `#fafafa`, muted ink `#a1a1aa`, border `#27272a`, strong border `#e4e4e7`.
- Primary action surfaces invert foreground and background (`--primary` / `--primary-foreground`). Error and success states stay monochrome using border weight, icon clarity, and surface inversion.

## Typography
- Self-hosted variable fonts via `@fontsource-variable/schibsted-grotesk` (`--font-sans`) and `@fontsource-variable/jetbrains-mono` (`--font-mono`).
- Display tracking stays within `-0.035em`; headlines use balanced wrapping (`text-wrap: balance`).
- Tabular numerals (`tabular-nums`) apply to counts, dates, GPA, and TOEIC score.
- Monospace is reserved for technical metadata, indices, dates, stack tokens, and metrics.

## Shape & Elevation
- Sharp architectural `0px` corners across all containers, media frames, buttons, inputs, and dialogs.
- Elevation is declared once via 1px hairline borders (`border-border` / `border-border-strong`) and tonal surface contrast (`bg-background`, `bg-card`, `bg-muted`, inverted `bg-foreground text-background`). Drop shadows are omitted.

## Interaction, Motion & Dialogs
- `Home`: interactive Selected Works contact sheet where hovering, focusing, or clicking an index row updates the sticky monochrome preview stage.
- `Projects`: full-width editorial lead feature (unfiltered) plus 2-column gallery grid, and a native `<dialog>` case-study inspector (`showModal()`, `closedby="any"` with pointer-bounds fallback, `overscroll-behavior: contain` on dialog and `::backdrop`, optional `Color preview` toggle for raster screenshots).
- `Header`: single-line 64px bar with scroll-linked hairline progress (`useScroll` + `useSpring`), Motion `layoutId` active indicator, and two-state system-aware light/dark override toggle (`src/utils/theme.ts`).
- Reduced motion is handled per component via `useReducedMotion()` without global `0.01ms` CSS overrides.
- Icons use `lucide-react` exclusively at `strokeWidth={1.6}`.

## Custom SVG Thumbnails
`public/projects/fl-iids.svg`, `public/projects/malicious-domain.svg`, and `public/projects/api-security.svg` are monochrome technical schematics matching `#09090b` obsidian canvas, crisp white/zinc geometry, corner registration marks, and monospace metrics.

## Verification Lock
`tests/portfolio.test.ts` enforces:
- Native `color-scheme: light dark` and `light-dark(` in `src/index.css` with zero violet tokens.
- Neutral grayscale RGB spread (`<= 8`) for every hex color in `public/projects/*.svg`.
- Zero chromatic Tailwind color utilities in `src/**/*.{ts,tsx}`.
