# Celusa — The Art of Arriving

A premium barber booking website and portfolio concept for **Celusa**, a fictional grooming atelier in Marylebone, London. Built as a fully static React site with pre-rendered pages, cinematic scroll motion, and a local-first four-act booking flow.

**Live:** https://celusa-barber-shop.vercel.app/ · **Booking:** https://celusa-barber-shop.vercel.app/book/ · **Showcase:** [docs/SHOWCASE.md](docs/SHOWCASE.md) · **Booking docs:** [docs/BOOKING.md](docs/BOOKING.md)

> **Concept notice:** Celusa, its team, services, prices, reviews and imagery are illustrative content for a portfolio/demo build. Sittings are stored in the visitor's browser via `localStorage` and are never transmitted anywhere — the UI, Terms and Privacy modal state this explicitly. For a real salon deployment, replace concept content and generated concept-cast imagery with real details, reviews, photography and signed releases (see `DESIGN.md` Section 16 and `AGENTS.md`).

## Stack

- **React 19 + Vite 8** — static multi-page build (`/` and `/book/`), pre-rendered to HTML by `scripts/prerender.mjs`.
- **GSAP 3 + ScrollTrigger + Lenis** — hero choreography, pinned Craft stage, pinned horizontal Lookbook, reveals, parallax.
- **Custom CSS design system** — tokens in `src/styles/tokens.css`, no CSS framework; typography self-hosted via Fontsource (Fraunces opsz, Archivo, DM Mono).
- **Local JSON content** — `src/data/*.json` is the single source of truth for business facts, services, barbers, looks, add-ons, reviews, FAQs and notes.
- **Local-first booking** — availability engine (`src/lib/availability.js`), storage module (`src/lib/storage.js`), `.ics` export (`src/lib/utils.js`).
- **No backend, no database, no analytics, no network requests carrying personal data.**

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # dist/ (index.html, book/index.html, 404.html, assets, media)
npm run preview   # serve dist/
npm test          # availability / pricing / hours / ICS tests
```

Optional scripts:
- `node scripts/generate-brand-assets.mjs` — regenerates PNG icons + `og-cover.jpg` (uses system Chrome + local fonts/media).
- `node scripts/optimize-images.mjs` — rebuilds AVIF/WebP derivatives in `public/media/` from `_masters/`.
- `node scripts/e2e-check.mjs` — end-to-end interactions + booking + localStorage + ICS checks (needs `npm run dev` running).
- `node scripts/visual-check.mjs` — captures local QA screenshots into `_screens/` (needs dev server).
- `node scripts/capture-docs.mjs` — rebuilds the curated documentation screenshots in `docs/screenshots/` (needs `npm run preview -- --port 4173` running).

## Showcase & documentation

- **[Visual Showcase](docs/SHOWCASE.md)** — curated production screenshots of every homepage chapter, mobile views and the booking flow.
- **[Booking Documentation](docs/BOOKING.md)** — complete `/book/` documentation: flow walkthrough with screenshots, availability rules, localStorage schema, ICS export, error/honesty states, accessibility and test coverage.

![Celusa homepage hero](docs/screenshots/home-hero.webp)

| The Service Ledger | The Craft — Act IV | Masters of the Chair |
|---|---|---|
| ![The Service Ledger](docs/screenshots/home-service-ledger.webp) | ![The Craft Act IV](docs/screenshots/home-the-craft-act-iv.webp) | ![Masters of the Chair](docs/screenshots/home-masters-of-the-chair.webp) |

| The Lookbook | The Turn (Before/After) | The Sitting CTA |
|---|---|---|
| ![The Lookbook](docs/screenshots/home-lookbook.webp) | ![The Turn](docs/screenshots/home-the-turn.webp) | ![The Sitting](docs/screenshots/home-the-sitting.webp) |

**Booking previews** (full walkthrough in [docs/BOOKING.md](docs/BOOKING.md)):

| Choose your ritual | Choose your hour | Your chair awaits |
|---|---|---|
| ![Booking step 1](docs/screenshots/booking-01-choose-ritual.webp) | ![Booking step 3](docs/screenshots/booking-03-choose-hour.webp) | ![Booking success](docs/screenshots/booking-06-success.webp) |

Mobile views and the Look detail modal are in [docs/SHOWCASE.md](docs/SHOWCASE.md).

## Pages & experience

### `/` — The long-scroll brand experience
1. **The Curtain + Hero** — cinematic hero film on desktop (poster + mobile still fallback), giant Fraunces headline, Celusa Ribbon, live open-status pill, computed next-available Quick-Book card, film pause/play.
2. **The Ticker** — Saffron and Ink marquee bands (static under reduced motion).
3. **The Invitation** — Porcelain editorial manifesto with drop cap, overlapping arch collage (interior detail + tools flat-lay), rotating Seal, house principles.
4. **The Service Ledger** — Ink chapter with four category tabs, accent color floods, expandable service rows, cursor-following arch preview (desktop), direct "Book this ritual" deep links.
5. **The Craft** — four-act scroll-pinned stage on desktop (`Oxblood → Emerald → Cobalt → Saffron`), stacked color acts on mobile/reduced motion.
6. **The Lookbook + The Turn** — pinned horizontal rail of editorial look cards (native snap carousel on mobile/reduced motion), accessible Look modal, draggable/keyboard Before/After comb slider.
7. **Masters of the Chair** — Emerald chapter with three concept barbers, arch portraits, specialties and prefilled booking links.
8. **The Voices** — Cobalt testimonial stage with manual controls, pause toggle and auto-advance (paused on hover/focus, disabled under reduced motion).
9. **The Sitting CTA** — Saffron chapter with layered ticket/arch/ribbon composition.
10. **The Grooming Edit** — three visible house notes.
11. **Good to know** — FAQ accordion (all answers in HTML for crawlers) + Cobalt contact card, matching `FAQPage` JSON-LD.
12. **Find the House** — address, stylized map, live hours with today highlighted, contact/socials, interactive color-fill wordmark, Privacy/Terms modals, mobile sticky booking bar.

### `/book/` — The Sitting
- Four acts: **Ritual → Artist → Hour → Details**; review + confirm; success state.
- Sticky live summary on desktop; collapsible summary bar on mobile.
- Ritual filtering by category, optional finishing touches/add-ons, eligible artist filtering, "First available" house option with computed next availability hints.
- Month calendar with available-day dots, month navigation inside the 60-day window, grouped time slots (Morning/Afternoon/Evening), next-available shortcut.
- Validation with inline errors/focus management; simulated save; `Sitting Card` ticket with `CLS-XXXXXX` reference.
- **My sittings** drawer: upcoming/earlier, release chair with inline confirm, clear all local data, empty state.
- **Add to calendar** downloads a real `.ics` generated client-side.
- All state persists under `celusa:bookings:v1`; schema validation, corrupt-data recovery, blocked-storage notice, multi-tab `storage` event sync and slot revalidation on confirm.
- Honest local-only notices on summary, success, drawer, Privacy and Terms.

### 404
`dist/404.html` — "This chair is empty." static page, noindex, with CTAs back home/booking.

## Project structure

```text
AGENTS.md               Agent context, constraints and workflow rules
DESIGN.md               Complete design system, motion, copy, assets manifest
ASSET-PROMPTS.md        Owner-approved AI prompt pack + QA rules used for imagery
README.md               This file
index.html              Homepage shell (prerender target)
book/index.html         Booking page shell (prerender target)
public/                 media/, favicon.svg, icons, og-cover.jpg, robots.txt, sitemap.xml, llms.txt, site.webmanifest
src/
  data/                 JSON content + siteData index (single source of truth)
  lib/                  utils (format/status/ICS), availability engine, storage module
  components/           Header, MenuOverlay, Modal, Cursor, Overture, Ribbon, Seal, Picture, Icon, SittingCard, MobileBookBar, ui
  sections/             Hero, Ticker, Invitation, ServiceLedger, Craft, Lookbook, Team, Voices, SittingCta, Notes, Faq, Footer
  styles/               tokens.css, base.css, home.css, booking.css
  HomePage.jsx          Homepage composition + GSAP/Lenis orchestration
  BookingPage.jsx       Booking flow state machine + UI
  entry-server.jsx      SSR entry + JSON-LD graph
  main-home.jsx / main-book.jsx  Client hydration entries
scripts/                optimize-images, generate-brand-assets, prerender, visual-check, e2e-check
tests/                  availability.test.mjs
docs/                   SHOWCASE.md, BOOKING.md and docs/screenshots/*.webp (curated documentation images)
_masters/               Original delivered assets + generation log (not shipped)
_screens/               Local QA screenshots (gitignored, not shipped)
```

## Editing content

All UI reads from `src/data/`:
- `business.json` — brand identity, address, contact, hours, booking rules, map links.
- `services.json` — categories + services (prices, durations, inclusions, eligible barbers, preview images).
- `addons.json`, `barbers.json`, `looks.json`, `testimonials.json`, `notes.json`, `faqs.json`.

After editing content, rerun `npm run build` so static HTML and JSON-LD regenerate. If prices, hours or policies change in a real deployment, update content JSON only; UI, schema and booking logic follow.

## Assets supplied (2026-12-19)

Source files and mapping are recorded in `_masters/generation-log.md`. Responsive AVIF/WebP derivatives live in `public/media/`.

**Delivered (18 stills + 1 film):**
- `IMG-01` hero wide, `IMG-01M` hero mobile still, `VID-01` hero film (10s, 24fps, audio stripped, H.264 MP4 + VP9 WebM).
- `IMG-03` interior detail still life.
- `IMG-04`–`IMG-07` Craft: consultation, cut, detail, finish.
- `IMG-09`–`IMG-13` Lookbook: textured crop, slick part, skin fade, sculpted beard, statement.
- `IMG-14`/`IMG-15` Transformation before/after.
- `IMG-17`–`IMG-19` Barber portraits: Amara (barber-02), Ren (barber-03), Sienna (barber-04).
- `IMG-20` tools flat-lay.

**Not delivered yet (3 assets — generate from `ASSET-PROMPTS.md`):**
1. `IMG-02 Interior Wide` — prompt in `ASSET-PROMPTS.md` § IMG-02 (`interior-wide`). Current design deliberately omits it; the Invitation collage uses `IMG-03` + `IMG-20` instead.
2. `IMG-08 The Taper` — prompt in `ASSET-PROMPTS.md` § IMG-08 (`look-taper`). The Lookbook currently renders the five delivered looks and derives its count copy dynamically. To add The Taper: save master to `_masters/look-taper.jpeg`, add widths for `look-taper` in `scripts/optimize-images.mjs` and `src/components/Picture.jsx` (`RATIOS` + `DEFAULT_WIDTHS`), run `npm run optimize:images`, and add a `look-taper` entry (image: `look-taper`, serviceId: `skin-fade` or `signature-cut`) to `src/data/looks.json`.
3. `IMG-16 Barber-01` — prompt in `ASSET-PROMPTS.md` § IMG-16 (`barber-01`). The barber in the hero/Craft imagery is treated as the anonymous house craftsman; the team chapter uses the three delivered barber portraits. Add the fourth barber to `src/data/barbers.json` + `public/media` if supplied.

## SEO / AEO / GEO

- `dist/index.html` and `dist/book/index.html` are pre-rendered with full content, title/description/canonical/Open Graph/Twitter tags and JSON-LD (`HairSalon`, `WebSite`, `FAQPage`, `BreadcrumbList`, services/offers, employees, opening hours).
- `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`, `public/site.webmanifest`, icons and `og-cover.jpg` (1200×630).
- FAQ visible copy matches FAQPage schema; Grooming Edit notes provide original answer-friendly content.
- **Live demo:** <https://celusa-barber-shop.vercel.app/> · **Booking:** <https://celusa-barber-shop.vercel.app/book/> · **Repository:** <https://github.com/ferdyanhandoko/Celusa-Barber-Shop>
- Canonical/OG/sitemap URLs currently point to `https://celusa-barber-shop.vercel.app/`; when a custom domain is attached, update `business.json` (`domain`), `index.html`, `book/index.html`, `robots.txt`, `sitemap.xml` and `llms.txt`.

## Accessibility & motion

- Skip link, semantic landmarks, single H1 per page, visible per-surface focus rings, focus-trapped modals/menu/drawer with Escape + focus restore.
- `prefers-reduced-motion`: Overture skipped, hero film not loaded, GSAP reveals/pins disabled, Lookbook becomes snap carousel, Craft becomes stacked acts, ticker static, carousel auto-advance off; custom cursor disabled.
- Before/After slider is a native range input (keyboard operable); FAQ uses `aria-expanded`/`aria-controls`; calendar has descriptive `aria-label`s and no past/closed days enabled; form fields have visible labels, inline errors with `aria-describedby`/`aria-invalid`.
- axe-core (WCAG 2.2 AA) audit passes with 0 violations on `/` and `/book/` at desktop.

## Deployment

- **Production:** https://celusa-barber-shop.vercel.app/ (Vercel project `celusa-barber-shop`, Vite preset, `dist/` output).
- **Redeploy from CLI:** `vercel --prod --yes` (project is linked locally via `.vercel/project.json`, which is gitignored).
- **Git auto-deploy:** the GitHub repo is pushed to <https://github.com/ferdyanhandoko/Celusa-Barber-Shop>. If Vercel Git integration is not yet connected, run `vercel git connect` or connect the repo from Vercel Dashboard → Project → Settings → Git. The CLI connect attempt fails until the Vercel GitHub App is authorised for the repository.

`npm run build` produces a static `dist/` folder. Deploy it to any static host:
- Serve `/` from `index.html`, `/book/` from `book/index.html`.
- Configure the host's 404 page to `404.html` (or SPA fallback to `index.html`).
- If the host serves `/book` without a trailing slash, enable clean URLs or add a redirect `/book` → `/book/`.

## Verification snapshot

- `npm test` — 10/10 tests passing (closed days, cut-off, eligibility, lead time, buffers/overlaps, add-ons, booking window, open status, ICS).
- `node scripts/e2e-check.mjs` — menu, ledger, look modal, FAQ, before/after slider, privacy modal, full 4-act booking flow, validation, localStorage persistence, ICS download, reload persistence, release/empty state, reduced-motion smoke — all passing, zero console/page errors.
- axe-core — 0 violations on `/` and `/book/` after fixes.
- `npm run build` — prerenders `/`, `/book/`, `404.html` with JSON-LD verification.
- `node scripts/capture-docs.mjs` — 25 production screenshots (1.6 MB total WebP) in `docs/screenshots/` with `manifest.json`.
- `vercel.json` — Vite framework preset, `npm run build`, output `dist/`, long-lived cache for `/assets` and `/media`, baseline security headers.

See `DESIGN.md` for the full design system, `ASSET-PROMPTS.md` for the asset production pack, and `AGENTS.md` for agent working rules.
