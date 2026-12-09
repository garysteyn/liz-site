# CLAUDE.md

## Project
Personal website for an illustrator/animator who teaches digital art to kids (ages ~6–14).
Two jobs:
1. **Portfolio**: show her work and let people get in touch (commissions, jobs, collaborations).
2. **Classes**: let parents understand the class offerings and book lessons.

Audience is mostly parents on phones, so mobile-first, fast, and clear calls to action ("Book a class").

## Stack
- **Astro 7** (static output, no UI framework). Requires **Node >= 22.23.4** (use nvm).
- **Tailwind CSS 4** via `@tailwindcss/vite`. No `tailwind.config.js`; theme lives in CSS.
- **Astro content collections** for artworks and classes (Markdown + Zod schemas).
- **Cal.com** inline embed for booking (`/book`).
- **Web3Forms** for the contact form (static, no backend). Key comes from the `PUBLIC_WEB3FORMS_KEY` env var
  (`.env` locally, host env vars in production; see `.env.example`). Falls back to `mailto:` when unset.
- Fonts: Fraunces (display) + DM Sans (body) from Google Fonts.

## Commands
```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static output → dist/
npm run preview
```

## Layout
```
src/
  site.config.ts        # name, tagline, email, location, socials, calLink, web3formsKey, nav
  content.config.ts     # collection schemas (artworks, classes)
  content/artworks/     # one .md per artwork; images in ./images/ (referenced relatively)
  content/classes/      # one .md per class offering
  styles/global.css     # @theme tokens (colours/fonts) + base + component classes
  layouts/Base.astro    # <head>, Header, Footer
  components/           # Header, Footer, ArtworkCard, ClassCard
  pages/                # index, portfolio/index, portfolio/[slug], classes, book, about, contact, 404
public/                 # favicon and static files served as-is
```
Artworks can also be managed with the separate local CMS in `../liz-cms` (add/rename/describe/delete + Publish,
which commits and pushes only `src/content/artworks`). It edits these same files, so keep the frontmatter format
compatible with it.

## Conventions
- **Personal details go in `src/site.config.ts`.** Don't hardcode name/email/links in pages.
- **Content is data.** New artworks/classes are new `.md` files, not page edits. File name = URL slug.
  - Artwork fields: `title, year?, category, medium?, image, alt, size?, fit?, featured, order`.
    `category` is an enum. Update the schema when adding a category.
    `size`: `standard` (4:5 card, default), `wide` (two columns, natural shape, image above text on its page),
    `full` (whole row as a cropped strip; its page scrolls the piece sideways, for banners).
    `fit: contain` (standard cards only) shows the whole piece instead of cropping it to 4:5.
  - Class fields: `title, ages, format, duration, price, summary, color (coral|sun|teal|lilac), order`.
- **Images** go through `astro:assets` `<Image>` (auto-optimised). Always provide meaningful `alt` text.
- **Design tokens:** `paper, ink, muted, coral, sun, teal, lilac` colours; `font-display`, `font-sans`.
  Use tokens, not raw hex values, in markup.
- Shared classes: `container-page`, `btn-primary`, `btn-ghost`, `field`.
- **Keep JS minimal.** Prefer HTML/CSS (e.g. `<details>` for the mobile menu and FAQ). Use small `<script>` tags per page only when needed.
- Accessibility: semantic HTML, visible focus styles, keyboard-usable controls, respect `prefers-reduced-motion` for any animation.

## Gotchas
- Tailwind v4: you **can't `@apply` a custom class** inside another class. Inline utilities, or define it with `@utility`.
- The content schemas are strict. A wrong frontmatter type fails the build (intentional).
- The Cal.com embed script only renders when `calLink` is set. Otherwise `/book` shows a placeholder.
- Artwork images are her real work (from WhatsApp exports). Titles are descriptive placeholders and years/mediums are unset until she confirms them.

## Status / roadmap
- **Phase 1 (done):** all pages, placeholder content, booking/contact wiring.
- **Phase 2 (next):** real content and a visual design shaped by her style. Possible scroll-driven hero scene
  (GSAP ScrollTrigger or Rive, scoped to one section, with a reduced-motion fallback).
- **Later:** deploy (Netlify/Vercel/Cloudflare Pages), custom domain, sitemap/SEO, possibly a hosted git-based CMS
  (Decap/TinaCMS) so she can edit content herself (a local one already exists in `../liz-cms`), payments for classes (confirm what works in South Africa).
