# Legal and compliance: Portfolio

Scope (from todo.md Phase 5): a POPIA privacy notice for the contact form and visit statistics, plus a record of third-party licenses. Personal portfolio on Vercel, South Africa. No accounts, payments, marketing email, cookies or app store. This is a compliance pass, not legal advice.
Status key: [ ] todo · [x] done · [-] not applicable / out of scope · [!] needs you or a lawyer
Last run: 2026-12-06

## Legal and compliance: Portfolio
Fixed in product (1): 20/22: flag image self-hosted, so a visit no longer sends visitors' IP addresses to flagcdn.com (CSP tightened to match)
Documents drafted (2): public/privacy.html (visible "Draft for review" note); docs/licenses.md (+ licenses/*.md full texts)
Not applicable (27): out of scope or no such feature (see below)
Needs you or a lawyer (4): items 1, 34 (×2), 30

## What the site collects (scan, fresh browser profile, production build)
- Origins contacted on a visit, scrolling every section: only the site itself. Before the flag fix: also flagcdn.com.
- Cookies: none. sessionStorage: none. localStorage: only `contact:lastSentAt` (a timestamp), written after a message is sent.
- Contact form: name, email, subject, message → EmailJS (`api.emailjs.com`, called only on send) → the owner's inbox.
- Vercel Web Analytics and Speed Insights: first-party `/_vercel/*` scripts, cookieless.
- Vercel hosting logs: request data such as IP address and user agent.

## A. Documents and disclosures
- [!] 1. Privacy policy — `public/privacy.html`, linked beside the contact form's send button and from the footer. Covers the responsible party, what's collected and why, voluntary nature, recipients (EmailJS, Vercel, email provider), possible processing outside South Africa, retention, POPIA rights, and the Information Regulator. Verified: served with status 200, renders under the enforced CSP, and its external links (EmailJS and Vercel privacy policies, inforegulator.org.za) return 200. **Needs you:** (a) read it and remove the draft note; (b) retention currently says "as long as I need them to reply and follow up". Pick a concrete period if you want one (e.g. 12 months); (c) POPIA section 18 lists the responsible party's *address*; the notice says "Cape Town, South Africa". Whether that is enough for a personal site is a question for someone qualified.
- [-] 2. Terms of service — out of scope (no accounts, purchases or user content)
- [-] 3–6. Refunds, auto-renewal, fees, uptime — not applicable (nothing sold)
- [-] 7. Business contact details — not applicable (not a business); the owner's name, city and email appear in the notice
- [x] 8. Sub-processors list — folded into the notice's "Who receives it" section (EmailJS, Vercel, email provider)
- [-] 9. Data processing agreements — out of scope for a personal site
- [-] 10. DMCA agent — not applicable (no user uploads)

## B. Consent and acceptance
- [-] 11. Cookie consent banner — not needed: verified the site sets no cookies and loads no third-party trackers; the notice says so
- [-] 12. Block trackers until consent — not applicable: the only analytics are first-party and cookieless
- [-] 13–16. Terms checkbox, acceptance records, marketing consent, unsubscribe — not applicable (no accounts or marketing email)
- [-] 17. Parental consent — not applicable (no sign-up; contact form only)

## C. User data: rights and minimization
- [-] 18. Access and deletion — out of scope as a self-service feature (no accounts); requests go by email, as the notice explains
- [-] 19. Retention schedule — covered by item 1(b)
- [x] 20. Stop collecting unnecessary data — the flag image is now self-hosted (`public/assets/flags/`), so visitors' IP addresses no longer go to flagcdn.com; `flagcdn.com` removed from the CSP `img-src`. The form's four fields are all used to reply.
- [-] 21. AI training — not applicable (no AI providers)
- [x] 22. Third-party SDK audit — @emailjs/browser (on send only), @vercel/analytics, @vercel/speed-insights. Nothing else loads; all three are in the notice.

## D. Honesty and dark patterns
- [-] 23–29. Out of scope (no timers, reviews, certifications, subscriptions or AI content)

## E. Accessibility
- [-] 30. Color contrast — out of scope for this pass. Noted: the footer copyright (`.sf-copyright`, 9 px at 20% opacity) is very low contrast. The new Privacy link next to it uses 75% opacity at 11 px.
- [-] 31–32. Out of scope (alt text checked in the audit; form labels fixed in todo 3.2)

## F. Licenses and intellectual property
- [-] 33. Customer logos — not applicable (technology logos only, recorded under item 34)
- [!] 34. Image, font and code licenses — recorded in `docs/licenses.md`:
  - Fonts: all three are SIL OFL 1.1.
  - Copied components: React Bits (MagicBento, Galaxy), Magic UI (avatar-circles), shadcn/ui (input, label) and Aceternity UI (ExpandableCard, background-beams, FlipWords). The MIT-family components now carry their copyright notice in the file, with full texts in `licenses/`. Licence terms were read from the React Bits LICENSE.md and the Aceternity licence page on 2026-12-06.
  - Icons: Font Awesome Free and Codicons are CC BY 4.0, with attribution lines in docs/licenses.md; Simple Icons is CC0.
  - **Needs you:** (a) where do the parallax illustrations (`public/assets/parallax/*`, also the background of og-image.jpg) come from, and under what licence? (b) The GitHub repo is **public**. React Bits forbids redistributing "the components themselves", and Aceternity forbids re-distributing an item's "source files, regardless of modifications". A public repo containing that source could be read as redistribution. Options: make the repo private (Vercel deploys from private repos too), or accept that reading of the risk. This is your decision, not legal advice.
- [x] 35. Open-source obligations — 110 production packages: 97 MIT, plus ISC, BSD-3-Clause, Apache-2.0, Unlicense, 0BSD, and MPL-2.0 (lightningcss, a build tool that isn't shipped to visitors). No GPL, AGPL, SSPL or unknown licenses. Required notices are kept as above.
