# Performance quick wins: Portfolio

Scope (from todo.md Phase 2): static Vite + React site on Vercel with no backend, so only the lazy-loading items apply.
Status key: [ ] todo · [x] done with the after number · [-] not applicable · [!] needs you
Last run: 2026-12-06

## Baseline and results

Measured on the production build, served locally with gzip and the vercel.json headers. Lighthouse mobile (simulated slow 4G, DPR 1.75), median of three runs. Local scores run lower than production (HTTP/1.1, no CDN), so compare the columns with each other, not with the live site.

| Metric | Before | After 2.1 (lazy Contact + chunk fix) | After 2.2 (thumbnails) |
| --- | --- | --- | --- |
| Performance score | 76 | 86 | 86 |
| First Contentful Paint | 3.1 s | 2.1 s | 2.1 s |
| Largest Contentful Paint | 5.0 s | 3.9 s | 3.9 s |
| Total page weight | 679 KB | 530 KB | 496 KB |
| Unused JavaScript | 88 KiB | 25 KiB | 25 KiB |
| Oversized images | 35 KiB | 35 KiB | none flagged |
| CLS | 0 | 0 | 0 |
| JS on first load, desktop, no scroll (gzip) | 281 KB* | 157 KB | 157 KB |
| Images on first load, desktop, no scroll | 281 KB | 281 KB | 207 KB |

\* Measured after the lazy-loading change alone, before the chunk fix. The original build also fetched the Contact and gl chunks, so its true figure was higher.

Live site (https://mogamat-yaseen-kannemeyer.vercel.app/, still the pre-change build), Lighthouse mobile, 2 runs: Performance 90 / 81 (high variance), LCP 2.9 s / 4.5 s, page weight 675 KB, unused JS 82 KiB. Accessibility, Best Practices and SEO all 100.

## The checklist
- [-] 1. Fix N+1 queries — not applicable (no database)
- [-] 2. Add database indexes — not applicable (no database)
- [-] 3. Cache hot data — not applicable (no server reads; Vercel already serves hashed assets with `immutable` caching via vercel.json)
- [x] 4. Lazy-load images and heavy below-the-fold code
  - **Contact section (todo 2.1).** `React.lazy` alone still fetched the chunk right after first render. `ContactSlot` in src/App.jsx now waits until the visitor is within one viewport height of the section (IntersectionObserver). The placeholder keeps `id="contact"` and `min-h-screen`, so nav links land in the right place and CLS stays 0.
  - **Chunking bug found and fixed.** React core had been bundled into the TipTap `editor` chunk, because `manualChunks` pulls a group's dependencies into the group, and the entry imported React from there. So the whole 128 kB (gzip) editor downloaded on every visit, lazy section or not. vite.config.js now uses Rolldown `codeSplitting.groups` with `react-vendor` at the highest priority. Verified: the entry chunk imports only `react-vendor`, `motion` and the runtime, and `editor` contains no React.
  - **Deep links fixed (found while testing).** `/#contact`, `/#about` and the other section links never scrolled, because the browser jumps before React renders. App now scrolls to the URL's hash once the loader lifts. Verified: `/#contact` lands with the section at the top and the form loaded.
  - **Thumbnails (todo 2.2).** The project list now has 160w and 600w AVIF/WebP variants with `srcset` and `sizes`. `sizes` was measured: viewport minus 144 px on phones, capped near 350 px, and a 56 px square from 768 px up. Desktop picks `-160w` (≈3–5 KB each instead of 11–27 KB), Lighthouse's 412 px @1.75× device picks `-600w`, and 3× phones correctly get the full 1000w. The expanded card still uses the full-size image. Regenerate variants for new images with `scripts/make-thumbs.sh <name>`.
  - Verified the Contact section loads on demand both from the nav link and from a `/#contact` deep link, with exactly one `#contact` element, and the full contact-form suite (10 checks) still passes with the CSP enforced.
- [-] 5. Optimistic updates — not applicable (the only mutation is the contact form, whose result isn't predictable)

## Needs you
- [!] Fresh production Lighthouse (todo 2.3) once these changes are deployed: run `npm run lh` and compare with the live numbers above.
