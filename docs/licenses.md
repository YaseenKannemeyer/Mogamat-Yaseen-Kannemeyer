# Third-party licenses and credits

What this site uses that it didn't create, and under which terms. Last reviewed 2026-12-06. This is a compliance record, not legal advice.

## Fonts (self-hosted, `public/fonts/`)

| Font | Source | License |
| --- | --- | --- |
| Funnel Display | Google Fonts | SIL Open Font License 1.1 |
| Outfit | Google Fonts | SIL Open Font License 1.1 |
| Orbitron | Google Fonts | SIL Open Font License 1.1 |

The OFL allows embedding and self-hosting, including subsetted woff2 files. The fonts are not sold on their own.

## Copied or adapted UI components

| File | Source | License | Notes |
| --- | --- | --- | --- |
| `src/components/MagicBento.tsx` | React Bits (Magic Bento) | MIT + Commons Clause v1.0, © 2026 David Haz | Copyright notice kept in the file; full text in `licenses/react-bits-LICENSE.md` |
| `src/components/GalaxyBackground.tsx` | React Bits (Galaxy) | MIT + Commons Clause v1.0, © 2026 David Haz | Same as above |
| `src/components/avatar-circles.tsx` | Magic UI (Avatar Circles) | MIT, © Magic UI | Full text in `licenses/magic-ui-LICENSE.md` |
| `src/components/ui/input.tsx`, `src/components/ui/label.tsx` | shadcn/ui | MIT, © 2023 shadcn | Full text in `licenses/shadcn-ui-LICENSE.md` |
| `src/components/ExpandableCard.tsx` | Aceternity UI (Expandable Card) | Aceternity UI licence (https://ui.aceternity.com/licence) | No attribution required |
| `src/components/ui/background-beams.tsx` | Aceternity UI (Background Beams) | Aceternity UI licence | No attribution required |
| `src/components/FlipWords.jsx` | Aceternity UI (Flip Words) | Aceternity UI licence | No attribution required |

Both React Bits and Aceternity allow using their components in a personal or commercial website. Both restrict redistributing the components themselves:
- React Bits: "so long as you do not sell, sublicense, or redistribute the components themselves"
- Aceternity: "You cannot re-distribute the Item as a stock image or its source files, regardless of modifications"

This repository is public on GitHub, so the copied source files can be downloaded from it. See the open question in `docs/checklists/legal-compliance.md` (item 34).

## Icons

| Library | Icons used | License |
| --- | --- | --- |
| react-icons (MIT) → Font Awesome Free (`react-icons/fa`) | React, Figma, GitHub, Git, Node.js, Java | Icons: CC BY 4.0. Attribution: "Icons by Font Awesome (https://fontawesome.com), CC BY 4.0" |
| react-icons → Simple Icons (`react-icons/si`) | Tailwind, TypeScript, Next.js, JavaScript, Laravel, PHP, PostgreSQL, Supabase, MySQL, OpenJDK | CC0 1.0 (public domain) |
| react-icons → VS Code Codicons (`react-icons/vsc`) | VS Code | CC BY 4.0. Attribution: "VS Code Codicons by Microsoft, CC BY 4.0" |
| lucide-react | Contact-form toolbar and status icons | ISC |

Technology logos (React, Java, GitHub and the rest) are trademarks of their owners. They're used only to show which tools the author works with.

## Images

| Asset | Source | License / status |
| --- | --- | --- |
| `public/assets/projectimages/*` | Screenshots of the author's own projects | Own work |
| `public/assets/profilepictures/*` | Photos of the author | Own work |
| `public/assets/flags/za-*.png` | flagcdn.com (Flagpedia), self-hosted since 2026-12-06 | National flag; public domain |
| `public/assets/parallax/*` (sky, mountains, planets) and the background of `og-image.jpg` | **Unknown** | Needs confirming: see `docs/checklists/legal-compliance.md` (item 34) |

## npm packages shipped to the browser or used at build time

`npm ls --omit=dev --all` lists 110 packages. Licenses:

| License | Count | Packages (non-MIT) |
| --- | --- | --- |
| MIT | 97 | |
| MPL-2.0 | 4 | lightningcss (build tool used by Tailwind; not shipped to visitors) |
| ISC | 3 | graceful-fs, lucide-react, picocolors |
| BSD-3-Clause | 2 | @emailjs/browser, source-map-js |
| Apache-2.0 | 2 | @vercel/speed-insights, detect-libc |
| Unlicense | 1 | ogl |
| 0BSD | 1 | tslib |

No GPL, AGPL, SSPL or unknown licenses. To regenerate this table, list installed paths with `npm ls --omit=dev --all --parseable` and read the `license` field of each package's `package.json`.
