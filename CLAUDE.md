# CLAUDE.md

Personal portfolio of Mezanur Maruf, live at maruf.b-it.co. Vue 3 + Vite, no router.

## Commands
- `npm install`, `npm run dev`, `npm run build`

## Layout
- `src/content/profile.js`: **every fact and every string, in English and Arabic.** Edit content here
- `src/components/`: one component per section; layout only
- `src/assets/styles.css`: all styles of the main page; colours are variables on `:root` and `html.dark`
- `src/play/`, `play.html`: games, served at `/play`, with their own older stylesheet
- `src/admin/`, `admin.html`: old chat conversations, served at `/admin` (Firebase)
- `public/`: favicon set, share image `og.jpg`, photo and screenshots in `img/`, CV PDF
- `cv/cv.html`: source of the public CV; print to `public/Mezanur-Maruf-CV.pdf` with headless Chrome

## SEO
`npm run build` also prerenders `/` (English) and `/ar` (Arabic) and writes `sitemap.xml` (`scripts/prerender.mjs`). Titles and descriptions are `seo` in `profile.js`. Code used by components must not touch `window` or `document` during render.

## Blog and case studies
Text is in `src/content/articles.js`; `scripts/pages.mjs` writes the pages at build time (not in `npm run dev`). Articles with `draft: true` stay off the site. The repository is public, so unpublished drafts belong in `src/content/drafts.local.json` (git ignores it). `DRAFTS=1 npm run build && npm run preview` shows them locally.

## Content rules
- Name own products only; describe client work without client names
- Never name SmartCordinator
- BI Technology figures: 110+ projects, 80+ clients, since 2025. No "N+ years", no satisfaction percentages
- Arabic text uses DIN Next (`public/fonts/`, subset)

## Deployment
Vercel. Pushing to `main` deploys to production; other branches get preview links.

## Life gallery
- Content in `src/content/life.js`, files in `public/life/`, page built by `scripts/pages.mjs`
- Show only the owner's team, events and journeys. No clients, partners, guests or women colleagues without their permission, and no screens with internal data
- Strip metadata from every photo and video before adding it (this repository is public)
