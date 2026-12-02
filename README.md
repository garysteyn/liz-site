# Art studio site (Phase 1)

Portfolio + kids' classes site built with **Astro 7** and **Tailwind CSS 4**.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs static site to dist/
npm run preview    # serve the built site
```

Needs Node 20+ (22 LTS recommended).

## Where things live

| What | Where |
|---|---|
| Name, email, location, socials, booking + form keys | `src/site.config.ts` |
| Colours & fonts | `src/styles/global.css` (`@theme` block) |
| Artworks | `src/content/artworks/*.md` + images in `src/content/artworks/images/` |
| Class offerings | `src/content/classes/*.md` |
| Pages | `src/pages/` (`index`, `portfolio`, `classes`, `book`, `about`, `contact`) |

### Add an artwork
1. Drop the image (JPG/PNG/WebP) into `src/content/artworks/images/`.
2. Copy any `.md` file in `src/content/artworks/`, rename it (the file name becomes the URL), and edit the frontmatter.
   Set `featured: true` to show it on the home page. Astro resizes and optimises the image automatically.

### Turn on booking (Cal.com)
1. Create a free account at cal.com, connect her Google/Outlook calendar, set availability.
2. Create an event type, e.g. "Free trial lesson" (30 min, Google Meet/Zoom location, a few intake questions like child's name & age).
3. Put `"username/event-slug"` into `calLink` in `src/site.config.ts`.

### Turn on the contact form (Web3Forms)
Get a free access key at web3forms.com (it's tied to her email) and put it in `web3formsKey`.
Until then, the form opens the visitor's email app instead.

## Deploying (later)
The build is plain static files, so any of Netlify, Vercel or Cloudflare Pages work on their free tiers:
connect the Git repo, build command `npm run build`, output folder `dist`.
