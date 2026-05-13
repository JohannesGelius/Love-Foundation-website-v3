# Love Foundation — website v3

Next-generation public site for [Love Foundation e.V.](https://www.love-foundation.org/): editorial typography, motion-aware UI, and a Directus-first content layer. This repo is a **fresh redesign** inspired by the original [love-foundation/website](https://github.com/love-foundation/website) stack (SvelteKit + Directus), not a line-by-line port.

## Stack

- **SvelteKit 2** + **Svelte 5** + **TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/vite`) with **Typography**
- **`@sveltejs/adapter-static`** for fast static hosting
- **Directus** via `@directus/sdk` (events on the home feed; graceful fixture fallback)

## Local development

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env` and set `PUBLIC_DIRECTUS_URL` + `DIRECTUS_STATIC_TOKEN` when you want live CMS data. Without them, the site uses **`src/lib/content/fixtures.ts`**: a static snapshot of public programme data from [love-foundation.org](https://love-foundation.org/), [SoundCloud](https://soundcloud.com/love-foundation) (per-track URLs where verified), and public Directus asset URLs (`directus.love-foundation.org/assets/…`). Refresh that file whenever marketing copy on the live site changes.

## CMS features (2026-shaped)

- **Modular pages**: hero and editorial sections are designed to map 1:1 to Directus blocks (see home page + `data-directus` hooks for Visual Editor alignment).
- **Preview**: set `DIRECTUS_PREVIEW_SECRET` and send header `x-preview-secret` with the same value from your preview pipeline to allow draft-aware loaders later.
- **Assets**: event cards expect `poster` → Directus file; URLs use `?key=card` preset placeholder (define matching preset in Directus).

## Create your GitHub repository

This folder is a normal git project. After reviewing the code:

```bash
cd /path/to/love-foundation-website-v3
git add -A
git commit -m "Initial v3 site: SvelteKit, Tailwind v4, Directus integration"
gh repo create love-foundation-website-v3 --private --source=. --remote=origin --push
```

Replace visibility and name to match your org. If you do not use GitHub CLI, create an empty repo in the browser and `git remote add origin …` then `git push -u origin main`.

## Licence

Content and branding belong to Love Foundation. Code in this scaffold is provided for the foundation’s use; adjust the licence to match your legal requirements.
