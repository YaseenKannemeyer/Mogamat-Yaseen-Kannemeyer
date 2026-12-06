# Mogamat Yaseen Kannemeyer: Portfolio

Personal portfolio site, live at https://mogamat-yaseen-kannemeyer.vercel.app/.

A single-page React app: hero, projects (searchable and filterable by tech), about, and a contact form that sends email through EmailJS.

## Stack

- React 19 and Vite 8 (Rolldown), with a mix of JavaScript and TypeScript
- Tailwind CSS 4
- Motion for animation, OGL (WebGL) for the contact-section galaxy
- TipTap rich-text editor and EmailJS for the contact form
- Vercel hosting, Vercel Analytics and Speed Insights (cookieless)

## Getting started

```bash
npm install
cp .env.example .env   # then fill in the three EmailJS values
npm run dev
```

The contact form needs the `VITE_EMAILJS_*` values from the EmailJS dashboard. They are compiled into the client bundle, so they are public by design. Protect the account with allowed origins in the EmailJS dashboard, not by keeping them secret.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally on port 4173 |
| `npm run lint` / `npm run lint:fix` | ESLint |
| `npm run typecheck` | TypeScript check, no output |
| `npm run analyze` | Build and open a bundle-size treemap |
| `npm run lh` | Lighthouse against the live site; `-- --local` for the preview server, `-- --desktop` for desktop. Reports go to `.lighthouse/` |

## Project layout

```
src/
  sections/     page sections in order: Navbar, Hero, Projects, About, Contact, Footer
  components/   section building blocks
  data/         projects.tsx: every project card (title, tags, images, links, write-up)
  lib/          small helpers, including the hero-icon to project-filter link
  hooks/        small shared hooks
public/
  assets/       images, icons, CV
  fonts/        self-hosted woff2 fonts
scripts/        Lighthouse runner, thumbnail generator
docs/checklists/  security and performance audit records
```

## Adding a project

1. Add the screenshot as `public/assets/projectimages/<name>.webp` and `<name>.avif`, about 1000 px wide.
2. Make the list thumbnails: `scripts/make-thumbs.sh <name>` (needs `brew install webp libavif`). This writes the `-160w` and `-600w` variants that the card list's `srcset` expects.
3. Add an entry to `projects` in `src/data/projects.tsx`. Reuse existing tag names so the filter groups projects correctly. To show a new tag as a filter pill, add it to `allTags` in `src/sections/Projects.jsx`.
4. Add the project to `public/llms.txt` (Projects list) and to the `ItemList` in the JSON-LD block of `index.html`, so search engines and AI tools see it too.
5. A hero tech icon becomes clickable by itself once a project uses its tag. Icons whose label differs from the tag ("Tailwind" → "Tailwind CSS") set `tag` in `src/components/TechStack.jsx`.

## Performance notes

- The Contact section, with the editor, EmailJS and WebGL (about 150 kB gzipped together), loads only when the visitor scrolls near it.
- `vite.config.js` splits vendors with Rolldown `codeSplitting.groups`. `react-vendor` must keep the highest priority, otherwise React gets pulled into the lazy editor chunk and the editor downloads on every visit.

## Security headers

`vercel.json` sets the security headers. The Content-Security-Policy currently ships as `Content-Security-Policy-Report-Only`. When the browser console on the live site shows no `[Report Only]` messages, rename it to `Content-Security-Policy` to enforce it. If you add a third-party script, image host or API, add its origin to the policy first.

## Deploying

Pushing to `main` deploys to Vercel.
