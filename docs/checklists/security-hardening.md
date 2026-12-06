# Security hardening: Portfolio

Scope (from todo.md Phase 1): the EmailJS contact form, security headers in vercel.json, and the `.env` that sits in git history. Static Vite + React site on Vercel: no backend, auth, database, uploads or admin routes.
Status key: [ ] todo · [x] done and verified · [-] not applicable / out of scope · [!] needs you
Last run: 2026-12-06

## A. Secrets
- [x] 1. No secrets in code — secret-pattern grep over the repo (excluding node_modules, .git, dist) and over the built JS bundle: no hits.
- [x] 2. Environment variable hygiene — `.env` and `.env.*` gitignored (`git check-ignore .env` confirms), `.env.example` lists names only and explains that `VITE_` values are public. The three `VITE_EMAILJS_*` values are client identifiers EmailJS designs to be public; no secret is prefixed `VITE_`.
- [x] 3. Git history — no gitleaks or trufflehog installed, so `git log -p --all` was grepped for the item-1 patterns plus Resend keys. `.env` appears in commits 9374b73 and 1ac4950 (removed in 4beb543) and contains only the three public EmailJS identifiers, which already ship in every production bundle. Old Resend code read `process.env.RESEND_API_KEY`; no key literal is in history. Rotation and history rewrite are not needed.
- [-] 4. Server-side proxies — out of scope: no backend; EmailJS is built for direct browser calls with a public key.

## B. Authentication and access
- [-] 5. Authentication — out of scope (no auth, every page is public)
- [-] 6. Admin routes — out of scope (none exist)
- [-] 7. Authorization / IDOR — out of scope (no user data or object IDs)
- [-] 8. Database rules — out of scope (no database)

## C. Input
- [x] 9. Validate input at the boundary — `ContactForm.tsx`: name, email and subject are trimmed and required, with `maxLength` attributes (100/254/150) plus a JS check (programmatic values bypass `maxLength`); the message must be non-empty after trimming, ≤ 5,000 characters of text and ≤ 20,000 characters of HTML. Verified in headless Chrome: empty, whitespace-only, 101-character name and 5,001-character message all rejected with 0 EmailJS requests. There is no server of ours to validate on, so the EmailJS template (item 13) is the server side.
- [-] 10. SQL injection — out of scope (no database)
- [x] 11. XSS — `htmlToPlainText` now parses with `DOMParser` (an inert document) instead of `innerHTML` on a live element. Typing `<img src=x onerror=alert(1)>` arrives as escaped text (`&lt;img …&gt;`) and opens no dialog. CSP added in Report-Only mode (item 18). The template-escaping half is item 13.
- [-] 12. File uploads — out of scope (none)

## D. Abuse and cross-origin
- [x] 13. Rate limiting / abuse (client side) — off-screen honeypot input (`b_hp`, not tabbable, `aria-hidden`): when filled, the form reports success and sends nothing (verified: 0 requests). A 60-second cooldown is stored in localStorage (verified: a second send is blocked with "send another in 56s" and the request count stays at 1). Double-submit is guarded while a send is in flight.
- [!] 13b. Rate limiting / abuse (server side) — needs you in the EmailJS dashboard, see todo.md Blocked.
- [!] 14. Spend cap — needs you: confirm which EmailJS plan you are on. The free plan has a hard monthly quota (no surprise bill); a paid plan should have a usage alert.
- [-] 15. CSRF — out of scope (no cookies or sessions)
- [-] 16. CORS — out of scope (no API of our own)

## E. Transport, headers, cookies, configuration
- [x] 17. HTTPS only — `curl -sI` on production shows Vercel already sends `strict-transport-security: max-age=63072000; includeSubDomains; preload`. Not repeated in vercel.json, to avoid a duplicate header.
- [x] 18. Security headers — vercel.json now sends:
  - `Content-Security-Policy-Report-Only` on pages (not on /assets or /fonts): `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://flagcdn.com; font-src 'self'; connect-src 'self' https://api.emailjs.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'`
  - `X-Frame-Options: DENY` (was SAMEORIGIN), `Cross-Origin-Opener-Policy: same-origin` (new), and `Permissions-Policy` with `payment=(), usb=()` added and the deprecated `interest-cohort` swapped for `browsing-topics`.
  - Verified locally: the production build was served with these headers and the CSP **enforced**; a full page load, a scroll through every section and a contact-form send produced 0 `securitypolicyviolation` events. `style-src 'unsafe-inline'` is required by the inline `<style>` blocks in Loader, SpaceFooter and MagicBento and by motion's style attributes. Vercel Analytics and Speed Insights load from same-origin `/_vercel/*` paths, which `'self'` covers.
  - Deliberately not added: `Cross-Origin-Resource-Policy: same-site`, which would block other sites from embedding `og-image.jpg` in previews.
- [!] 18b. Enforce the CSP — after deploying, open the live site with DevTools open, scroll to the contact form, send a test message and look for `[Report Only]` console messages. If there are none, rename `Content-Security-Policy-Report-Only` to `Content-Security-Policy` in vercel.json (and optionally add `upgrade-insecure-requests`, which browsers ignore in report-only mode).
- [-] 19. Cookies — out of scope (the site sets none; Vercel Analytics is cookieless)
- [-] 20. Debug mode — out of scope for this pass
- [-] 21. Production settings review — out of scope for this pass
- [x] 22. Dependencies (found by item 24) — `npm audit` reported 32 high advisories, including a paste-handling XSS in prosemirror-view and ReDoS bugs in @tiptap/core, both shipped in the contact form. Ran `npm audit fix` (no `--force`), then bumped all six `@tiptap/*` packages together from 3.22.5 to 3.35.1 (minor, within `^3`), because a partial fix left an invalid tree. Result: `found 0 vulnerabilities`, no invalid packages, lint, typecheck and build pass, and the full form suite re-passed on the new versions.

## F. Verify like an attacker
- [x] 23. Manual pass (contact form, headless Chrome against the production build with enforced CSP, all EmailJS calls intercepted locally and built with dummy IDs so nothing was sent):
  - empty message → rejected, 0 requests
  - whitespace-only message → rejected, 0 requests
  - 101-character name (bypassing `maxLength`) → rejected, 0 requests
  - 5,001-character message → rejected, 0 requests
  - honeypot filled → shows "Sent!", 0 requests
  - valid message → exactly 1 POST to api.emailjs.com; padded fields arrive trimmed
  - `<img src=x onerror=alert(1)>` in the message → escaped in `message_html`, no dialog
  - second send within 60 s → blocked by the cooldown, still 1 request
  - Logged-out/admin, IDOR, SQL, upload and origin tests do not apply (no such surfaces).
- [x] 24. Automated pass — secret grep over the repo, bundle and history (item 3); `npm audit` → 0 vulnerabilities after item 22.
