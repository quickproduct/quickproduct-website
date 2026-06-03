# QuickProduct — Community Landing Site

The umbrella landing site for **QuickProduct**, a growing open-source product
ecosystem built and maintained solo by **Suraj Shetty**. It showcases all six
products, explains the quarterly-launch model, and lays out the roadmap.

Products featured: **QuickPrep** (Interview Planner), **QuickATS**, **QuickGPT**,
**QuickPulse**, **QuickSpin**, and **QuickHunt**.

## Tech stack

- [Astro 6](https://astro.build) — static, multi-page site (per-product pages)
- [Tailwind CSS v4](https://tailwindcss.com) via `@tailwindcss/vite`
- [DaisyUI v5](https://daisyui.com) — component layer (badges, etc.)
- [motion](https://motion.dev) — hero entrance + scroll-reveal animations

## Project structure

```
src/
├── components/
│   ├── products.ts      # single source of truth for all product data
│   ├── ProductCard.astro
│   ├── Nav.astro
│   └── Footer.astro
├── layouts/Layout.astro # shared <head>, fonts, view transitions, scroll-reveal
├── pages/
│   ├── index.astro      # landing page
│   └── products/[slug].astro  # per-product detail page (getStaticPaths)
└── styles/global.css    # brand tokens, gradient identity, reusable utilities
```

To add or edit a product, change `src/components/products.ts` — the landing grid,
footer, detail pages, and routes all derive from it.

## Commands

```bash
npm install      # install dependencies
npm run dev      # start the dev server
npm run build    # build the static site to ./dist
npm run preview  # preview the production build
```

## Notes

External links (GitHub repos, live demos) are intentional placeholders to be
wired up later.
