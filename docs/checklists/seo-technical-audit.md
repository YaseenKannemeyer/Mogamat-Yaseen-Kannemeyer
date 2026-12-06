# SEO technical audit: Portfolio

Scope (from todo.md Phase 4): custom 404, llms.txt, placeholder leftovers in index.html. Lighthouse SEO already scores 100; everything else is out of scope for this pass.
Status key: [ ] todo · [x] done · [-] not applicable / out of scope · [!] needs you

## SEO technical audit: Portfolio (scoped run, 2026-12-06)
Done (3): 2 custom 404 with real 404 status; 4 placeholder comments removed; 14 llms.txt added
Not applicable (27): out of scope for this pass (Lighthouse SEO already 100)
Needs you (0)
Verification: production build served locally: 404 status on unknown paths, llms.txt 200 text/plain, llms.txt links 16/17 200 (LinkedIn blocks bots)

## A. Page source and rendering
- [-] 1. Real HTML in the page source — out of scope (client-rendered SPA; index.html already carries full metadata, JSON-LD and a noscript fallback)
- [x] 2. Custom 404 page — `public/404.html`: static (no JavaScript), styled like the site (background, Funnel Display font), `noindex`, links to home, Projects, About, Contact and the CV, all root-relative so the domain change needs no edit. Vercel serves `404.html` from the output root for unknown paths. Verified on the production build: `/some/missing/page` and `/projects` return status 404 with this page, `/` still returns 200; it renders correctly at 1280 px and 390 px with the CSP enforced.
- [-] 3. Browser tab title — out of scope (already a real title)
- [x] 4. No template leftovers — removed from index.html: the "Replace with the real path to your OG image" comment, the "Add your Twitter handle" comment, the commented-out `twitter:creator` `@yourhandle` tag, and a duplicated TWITTER / X CARD header. A leftover grep over index.html, public/ and src/ finds nothing else (the form's "fill in your name" message is real copy). No default favicons in public/.

## B. Metadata on every page
- [-] 5–11. Out of scope (single page; title, description, canonical, H1, social tags, favicon set and document basics already in place)

## C. Crawl files at the site root
- [-] 12. robots.txt — out of scope (exists, with Sitemap line)
- [-] 13. sitemap.xml — out of scope (exists; single URL)
- [x] 14. llms.txt — `public/llms.txt`: H1, a blockquote summary of the new positioning (full-stack, front-end focus, Cape Town, .NET/C#/GitHub Actions), then Site sections, all 6 projects (live and source links) and profiles. Served at `/llms.txt` as text/plain. All 17 links checked: 16 return 200; LinkedIn returns 999, its standard response to automated requests, and it's the same URL as in the JSON-LD. URLs are absolute (AI tools read the file on its own), so it's listed in todo 6.4 for the domain switch, and README "Adding a project" now says to add new projects here.
- [-] 15. Noindex — out of scope (no private pages; the new 404 page gets noindex as part of item 2)

## D. Links and structure
- [-] 16–19. Out of scope

## E. Images
- [-] 20–21. Out of scope (alt text checked in the audit; delivery done in performance Phase 2)

## F. Build hygiene
- [-] 22–26. Out of scope for this pass

## G. Verify
- [-] 27–30. Out of scope for this pass (Search Console is part of todo 6.5)
