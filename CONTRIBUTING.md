# Contributing to QuickProduct Website

First off, thank you for considering contributing to the QuickProduct website! This repository hosts the main platform landing page and the individual product landing pages.

---

## Code of Conduct

We expect all contributors to adhere to respect, inclusive terminology, and collaboration. Please be welcoming and supportive.

---

## Local Development Setup

This is an [Astro](https://astro.build) site.

1. Ensure you have **Node.js 20+** installed.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the dev server:
   ```bash
   npm run dev
   ```
4. Build the production site:
   ```bash
   npm run build
   ```

---

## Content Guidelines

- Keep product copy in structured content files, not hardcoded across components.
- Reuse shared sections (hero, cards, banners) as components rather than duplicating markup.
- Store product metadata (name, description, status badges) in one place only.
- Each product page should link back to the QuickProduct homepage, its docs, and its GitHub repository.

---

## Coding Guidelines

- Format all files using Prettier standards.
- Prefer Astro components and Tailwind utility classes consistent with the existing design system.
- Keep the production build green (`npm run build`).

---

## Submitting Pull Requests (PRs)

1. Fork the repository and create your branch from `main`.
2. Verify the site builds: `npm run build`.
3. Test responsive layout and that all links resolve.
4. Follow commit naming conventions:
   - `feat: ...` for new features
   - `fix: ...` for bug fixes
   - `docs: ...` for documentation changes
   - `chore: ...` for config or linter updates
5. Open your PR against the `main` branch.
