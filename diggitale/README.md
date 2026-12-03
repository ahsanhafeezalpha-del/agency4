# Diggitale — Software Agency Website

Premium marketing + portfolio website for **Diggitale**, built on the design token & design system
ported from **https://www.andrew.cards**.

## Design system

- Fonts (self-hosted): `Saans` (400 / Italic / 500 / 600), `Tobias` (400), `RoundhandWebRoundhandRegular` (400)
- Colors: `--c-black`, `--c-warm-black`, `--c-dark-blue`, `--c-beige-01..03`, `--c-white`, `--c-green`, `--c-bg-dark-card` + opacity modifiers
- Typography: `--t-display-xl`, `--t-display-lg`, `--t-title-md`, `--t-body`, `--t-body-lg`, `--t-eyebrow`, `--t-action`, `--t-meta`, `--t-hero-*`
- Responsive type scale via `--responsive-font-size-unit: min(calc(100vw / 393), calc(100svh / 747))`
- Desktop breakpoint: `@media screen and (min-width: 1025px)`

## Commands

```bash
npm run dev     # start dev server
npm run build   # production build
npm run start   # start production server
npm run lint    # lint
```

## Pages

- `/` — Home (hero, services, categories, featured work, CTA)
- `/services` — Services + process
- `/portfolio` — All projects + category index
- `/portfolio/[category]` — Case studies for a category (static: fitness, food-beverage, real-estate, portfolio, ecommerce, education, ai-chatbot, entertainment, healthcare, gaming)
- `/about` — Agency story
- `/contact` — Contact + project form
