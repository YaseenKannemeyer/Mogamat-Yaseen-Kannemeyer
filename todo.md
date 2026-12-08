# Todo: Portfolio (mogamat-yaseen-kannemeyer.vercel.app)

Updated: 2026-12-06 · Source: project audit; phases 6–9 added from your request; run completed
Status key: [ ] todo · [~] in progress · [x] done · [-] skipped (reason) · [!] needs you
Run order: 1 (done) → 2 → 3 → 6 → 7 → 8 → 9 (when your design arrives) → 4 → 5. SEO and legal run last so they use the final domain and copy.

Audit baseline (2026-12-06): lint, typecheck and build pass. Last Lighthouse (mobile, 2026-09-12): Performance 86, Accessibility 100, Best Practices 100, SEO 100; LCP 3.6 s, editor chunk 68% unused.

## Phase 1: Contact form and header hardening — skill: security-hardening
Goal: the only input surface (EmailJS contact form) rejects junk and abuse, and the site sends modern security headers.
- [x] 1.1 Contact form refuses an empty message and caps field lengths (name, email, subject, message)
- [x] 1.2 Honeypot field and a client-side cooldown drop bot and repeat submissions before they reach EmailJS
- [x] 1.3 HTML-to-text conversion parses into an inert document (DOMParser), not innerHTML on a live element
- [x] 1.4 vercel.json sends a Content-Security-Policy (Report-Only first), DENY framing, COOP and a tighter Permissions-Policy; HSTS already sent by Vercel
- [!] 1.5 EmailJS dashboard locked down: allowed origins = production domain, template escapes `message_html` (see Blocked)
- [-] 1.6 `.env` in git history (commits 9374b73, 1ac4950) assessed — no rotation needed: it holds only the three public `VITE_EMAILJS_*` identifiers, which ship in every bundle anyway
- [x] 1.7 (found during phase) `npm audit` 32 high → 0: `npm audit fix` plus TipTap 3.22.5 → 3.35.1, which fixes a prosemirror-view paste XSS and TipTap ReDoS bugs
Done when: lint, typecheck and build pass; the form rejects an empty message, an over-long field and a filled honeypot; vercel.json parses and carries the new headers.
Detail: docs/checklists/security-hardening.md

## Phase 2: Initial load performance — skill: performance-quick-wins
Goal: below-the-fold weight stays out of the first load, so mobile LCP drops.
- [x] 2.1 Contact section (TipTap editor + EmailJS + WebGL galaxy) loads only when the visitor scrolls near it — plus the chunking fix that kept React out of the editor chunk, and /#section links now scroll. Local Lighthouse 76 → 86, LCP 5.0 → 3.9 s
- [x] 2.2 Project card thumbnails are served at roughly their rendered size — 160w/600w variants with measured `sizes`; desktop first-load images 281 → 207 KB, Lighthouse image audit now passes; `scripts/make-thumbs.sh` regenerates variants
- [!] 2.3 Fresh Lighthouse baseline after deploy — live pre-change numbers recorded (perf 81–90, 675 KB, 82 KiB unused JS); run `npm run lh` after deploying (see Blocked)
Done when: the build shows the editor chunk is not requested on initial load; thumbnails have a size-appropriate srcset.
Detail: docs/checklists/performance-quick-wins.md

## Phase 3: Code and docs cleanup — skill: none
Goal: the repo reads like a maintained project.
- [x] 3.1 `ContatcForm.tsx` renamed to `ContactForm.tsx` (git mv), import updated; no references remain
- [x] 3.2 Contact inputs have real `<label htmlFor>`, `name` and `autocomplete`; the editor has an accessible name (role textbox, aria-labelledby); toolbar buttons expose aria-pressed — verified in Chrome's accessibility tree
- [x] 3.3 README describes this portfolio: stack, setup, scripts, layout, how to add a project, performance and CSP notes, deploy
Done when: lint, typecheck and build pass; no reference to `ContatcForm` remains.

## Phase 4: Technical SEO gaps — skill: seo-technical-audit
Goal: close the few SEO items Lighthouse does not score.
- [x] 4.1 Custom 404 page instead of Vercel's default — public/404.html, static, noindex, real 404 status verified
- [x] 4.2 `llms.txt` at the site root summarising who Yaseen is (new positioning from Phase 7), linking sections, all projects, profiles and the CV; links checked
- [x] 4.3 Leftover placeholder comments removed from index.html (twitter:creator, OG-image and Twitter-handle notes, duplicate header)
Done when: build output contains 404.html and llms.txt; no placeholder tags in index.html.
Detail: docs/checklists/seo-technical-audit.md

## Phase 5: Privacy and licensing — skill: legal-compliance
Goal: the contact form meets POPIA's basic notice requirement and third-party assets are on record.
- [x] 5.1 Short privacy notice (what the form collects, EmailJS as processor, cookieless Vercel Analytics, how to ask for deletion), linked from the form — public/privacy.html, linked beside the send button and in the footer; carries a "Draft for review" note until you've read it (see Blocked)
- [x] 5.2 Font and third-party component licenses recorded — docs/licenses.md plus full texts in licenses/; copyright notices added to copied React Bits, Magic UI and shadcn files; 110 npm packages checked, no copyleft. Two open questions (see Blocked)
- [x] 5.3 (found during phase) Flag image self-hosted: a visit no longer sends visitors' IP addresses to flagcdn.com; CSP tightened
Done when: the notice is reachable from the contact form; licenses file exists.
Detail: docs/checklists/legal-compliance.md

## Phase 6: Custom domain (GitHub Student Pack) — skill: none
Goal: the site lives on its own domain, and the old vercel.app address forwards to it.
Status: paused 2026-12-06 at your request. No code has changed for this phase yet.
Domain wanted: .tech or .dev, or .com if a free first year is offered. The pack page doesn't name .com among Name.com's endings, so check their list when claiming.
Order: 6.1 → 6.5a (any time after 6.1) → 6.2 → tell me the domain → 6.3–6.4 → 6.7 → 6.5b–c, 6.6 → 6.8
- [!] 6.1 (you) Claim the domain at education.github.com/pack. The Namecheap .me offer is already used on another project, so pick one of:
  - Name.com: 25+ endings, including .dev and .app; check whether .com is one of them. The pack page says your Name.com account needs a unique address, or the request may be rejected as a duplicate.
  - .TECH: a free .tech for 1 year.
  Free for the first period only, then it renews at the normal price (.dev usually costs more than .com), so check the price and note the renewal date. Turn on WHOIS privacy.
- [!] 6.2 (you) Connect it: Vercel → Project → Settings → Domains → add the bare domain and `www`, with `www` redirecting to the bare domain. At the registrar (Name.com: My Domains → domain → Manage DNS Records), delete the default parking records on the bare domain and `www`, then add exactly the records Vercel shows. Wait for "Valid Configuration" and the HTTPS certificate.
- [!] 6.3 (me) The old `mogamat-yaseen-kannemeyer.vercel.app` address permanently redirects (308) to the same path on the new domain: a host-scoped `redirects` entry in vercel.json — waits on the domain name
- [!] 6.4 (me) Every hard-coded URL points at the new domain: index.html (26: canonical, Open Graph, Twitter, JSON-LD), public/llms.txt (9), public/robots.txt (2), public/sitemap.xml (1, plus `lastmod`), scripts/lighthouse.mjs (1), README (1). Then: build passes, JSON-LD parses, and `grep vercel.app` finds only the redirect source — waits on the domain name
- [!] 6.5 Google Search Console moved:
  - a. (you, any time after 6.1) Add property → Domain → the bare domain → add the TXT record Google gives you at the registrar (Host empty, or `@`) → Verify. Keep the old vercel.app property and its `google-site-verification` tag in index.html.
  - b. (you, once the redirect is live) Old vercel.app property → Settings → Change of address → pick the new property → Validate and update. If it refuses a vercel.app property, the 308 redirects and the new sitemap still move the site, just more slowly.
  - c. (you, once the redirect is live) New property → Sitemaps → submit `https://DOMAIN/sitemap.xml`; URL Inspection → homepage → Request indexing.
- [!] 6.6 (you) EmailJS allowed origins (see 1.5): add `https://DOMAIN`; remove the vercel.app origin once everything runs on the new domain
- [!] 6.7 Deploy: (you) decide one commit or one per phase. Pushing to main deploys everything not yet committed (phases 1–3, 5, and the copy and icon work in 7–9), so push only after 6.2 shows Valid Configuration. (me) After deploy: the new domain returns 200 with HSTS, the old domain returns 308 to the same path, `www` redirects to the bare domain. Then do 1.4b and 2.3 on the new domain.
- [!] 6.8 (you) Update links elsewhere: LinkedIn (profile and Featured), GitHub profile website and the repo's About link, CV
- The redirect stays forever, so old links keep working.
Done when: the new domain serves the site over HTTPS, the old URL redirects, Search Console shows the new property with the sitemap read, and `grep vercel.app` finds only the redirect source.

## Phase 7: New content: positioning, experience, this year's projects — skill: none
Goal: the site presents you as a full-stack developer focused on front-end, with your internship and this year's work.
- [x] 7.1 Hero intro rewritten: full-stack developer focused on front-end, naming .NET, C# and GitHub Actions CI/CD from the internship (src/components/HoverHeroText.jsx). Dropped the "final year of my diploma" and shadcn/ui lines; checked in screenshots at 1280 px and 390 px
- [!] 7.2 Work experience section added for the internship: role, company, dates (started about Aug 2026, 6 months, shown as "Present" until it ends), stack and what you worked on
- [x] 7.3 This year's projects added to the project list, each with title, description, tags, screenshot and live/GitHub links: GuiltFreeCookie, UniExchange, todo-skills (Claude Code plugin), Mlangeni, Couple Goals, Lena Marais (concept); llms.txt and JSON-LD updated
- [x] 7.4 Project filter tags cover the new projects, and tag names are consistent across cards — the existing 6 cards are already consistent; finish when 7.3's projects arrive
- [x] 7.5 Search and share text matches the new positioning: title, meta description (157 chars), Open Graph/Twitter, JSON-LD jobTitle/occupation/skills/knowsAbout (JSON still parses), noscript fallback, site.webmanifest
Done when: lint, typecheck and build pass; hero, experience and projects show the new content on desktop and mobile.

## Phase 8: Hero tech stack, trimmed and clickable — skill: none
Goal: fewer icons on the first screen, and each one leads to the projects that use it.
- [!] 8.1 Hero tech stack cut down to a focused core set, with .NET, C# and GitHub Actions added. The full list stays available elsewhere (e.g. in the About bento) so nothing is lost.
- [x] 8.2 Clicking a tech icon scrolls to the projects section with that tag selected in the existing filter. The icons are real buttons with labels like "Show React projects". Focus moves to the Projects heading, and reduced motion is respected. Verified by mouse and Enter key at 1280 px and 390 px
- [x] 8.3 Every clickable icon matches at least one project tag; icons with no matching project are not clickable. Derived automatically from `projectTags` in the new src/data/projects.tsx, so new projects light up their icons with no extra work. Today: 7 clickable, 9 static
- [!] 8.4 Share image (public/assets/og-image.jpg, 1200×630) re-shot from the new hero — waits on 8.1 so it shows the final icon set
Done when: clicking each hero icon lands on the project list filtered to that tech, by mouse and keyboard, on desktop and mobile.

## Phase 9: About section as a new bento grid — skill: none (built to your design)
Goal: replace the current About bento (MagicBento) with the layout you provide.
- [!] 9.1 Bento grid design received from you (layout, tiles, content per tile)
- [!] 9.2 About section rebuilt as the new bento grid: responsive on mobile, keyboard-accessible, respects reduced motion — waits on 9.1. Note: the current "My Vision" card clips its text at 1280 px (it did before these changes too)
- [x] 9.3 About copy rewritten for the full-stack/front-end positioning, including the internship stack — done on the current bento (intro, "Front-end First", "Currently Learning", "Let's Collaborate"), to carry into the new design. Education card unchanged: confirm whether you're still enrolled
Done when: the new About section matches your design at desktop and mobile widths; lint, typecheck and build pass.

## Blocked / needs you
- [!] 1.5 EmailJS dashboard (dashboard.emailjs.com): (a) Account → Security → set allowed origins to `https://mogamat-yaseen-kannemeyer.vercel.app` only; (b) Email Templates → open your template → if the body uses `{{{message_html}}}` (triple braces renders raw HTML), change it to `{{message_html}}` or use `{{message}}` (plain text). Anyone can call EmailJS with the public key, so raw HTML there lets them put phishing markup in your inbox; (c) check your plan: free has a hard monthly cap, a paid plan should have a usage alert. Optional: enable the template's CAPTCHA if spam gets through the honeypot.
- [!] 5.1 Read public/privacy.html, then remove its "Draft for review" note. Optionally set a concrete retention period. POPIA s18 lists the responsible party's address; the notice says "Cape Town, South Africa", so check whether that is enough
- [!] 5.2a Where do the parallax illustrations (public/assets/parallax/*, also og-image.jpg's background) come from, and under what licence?
- [!] 5.2b Your GitHub repo is public. React Bits and Aceternity both forbid redistributing their component source, and a public repo containing it could be read that way. Make the repo private (Vercel still deploys), or accept the risk. Details in docs/checklists/legal-compliance.md item 34
- [!] 2.3 After deploying, run `npm run lh` and compare with the live baseline in docs/checklists/performance-quick-wins.md
- [!] 6.1–6.2, 6.5a Domain (paused): claim a .tech or .dev (or .com if free) through the Student Pack, verify it in Search Console, connect it in Vercel. Then tell me the name and I'll do 6.3–6.4. Full steps in Phase 6.
- [!] 7.2 Internship details: company name (and whether you may name it publicly; check for an NDA), your role title, exact start and end dates, the stack, and 3–5 points on what you built or shipped
- [!] 7.3 This year's projects: for each, the title, a 1–2 sentence description, the tech used, a screenshot, and live and/or GitHub links
- [!] 8.1 Which tech icons to keep in the hero (suggest 8–10 core ones); the rest move into the About section
- [!] 9.1 Your bento grid design for the About section
- [!] 1.4b After the next deploy, open the live site with DevTools, scroll to the contact form, send a test message and look for `[Report Only]` CSP messages in the console. If there are none, rename `Content-Security-Policy-Report-Only` to `Content-Security-Policy` in vercel.json.

## Log
- 2026-12-06 Created from project audit; 5 phases, 17 tasks
- 2026-12-06 Phase 1 started: contact form and header hardening
- 2026-12-06 Phase 1 complete: form validation, honeypot and cooldown verified in headless Chrome (10/10 checks), CSP verified with 0 violations when enforced locally, npm audit 32 → 0; 2 items need you
- 2026-12-06 Phase 2 started: initial load performance
- 2026-12-06 Phase 2 halted at user request partway through 2.1; uncommitted 2.1 changes left in place pending your decision; run stopped (phases 3–5 not started)
- 2026-12-06 Added phases 6–9 (custom domain, new content and experience, clickable tech stack, About bento) from your request; no work started; 5 items wait on your input
- 2026-12-06 Phase 2 resumed at user request (keep 2.1 changes); continuing with 2.2, then phases 3, 6, 7, 8, 9, 4, 5
- 2026-12-06 Phase 2 complete: local Lighthouse 76 → 86, LCP 5.0 → 3.9 s, page weight 679 → 496 KB; React-in-editor-chunk bug and deep links fixed; 2.3 waits on a deploy
- 2026-12-06 Phase 3 started: code and docs cleanup
- 2026-12-06 Phase 3 complete: rename, form labels (verified via accessibility tree, form suite 10/10), README rewritten
- 2026-12-06 Phase 6 skipped for now: 6.1–6.2 need you, and 6.3–6.5 need the domain name
- 2026-12-06 Phase 7 started: 7.1, 7.4, 7.5 now; 7.2 and 7.3 wait on your details
- 2026-12-06 Phase 7 partly done: 7.1 and 7.5 complete; 7.2, 7.3 and 7.4 wait on your internship and project details
- 2026-12-06 Phase 8 partly done: 8.2 and 8.3 complete (6/6 browser checks); project data moved to src/data/projects.tsx; 8.1 and 8.4 wait on your icon choice
- 2026-12-06 Phase 9 started: 9.3 copy on the existing bento now; 9.1–9.2 wait on your design
- 2026-12-06 Phase 9 partly done: 9.3 copy updated on the existing bento (all fits at 1280 px and 390 px); 9.1–9.2 wait on your design
- 2026-12-06 Phase 4 started: technical SEO gaps
- 2026-12-06 Phase 4 complete: 404 page (real 404 status), llms.txt (links checked), placeholder comments removed
- 2026-12-06 Phase 5 started: privacy and licensing
- 2026-12-06 Phase 5 complete: privacy notice drafted and linked, licenses recorded, flagcdn third party removed; 3 items need you
- 2026-12-06 Run complete. Final check: lint and typecheck clean, npm audit 0, form suite 9/9 + 0 CSP violations, contact lazy-load 2/2, tech icons 6/6, modal 1/1; local Lighthouse Perf 86–87, A11y 100, BP 96 (only the local-only /_vercel script 404s), SEO 100. Nothing committed or pushed
- 2026-12-06 Phase 6 started at your request: steps for 6.1–6.2 given; 6.3–6.5 ready to apply once you tell me the domain
- 2026-12-06 Namecheap .me offer already used elsewhere; 6.1 now points at Name.com (.dev suggested) or .TECH
- 2026-12-06 Phase 6 paused at your request; remaining steps written out in Phase 6 (6.1–6.8), preference .tech/.dev, or .com if free
