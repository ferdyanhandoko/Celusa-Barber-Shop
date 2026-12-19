# AGENTS.md — Celusa Barber Booking Website

This file defines the project context and the mandatory behavior for every AI agent working in this repository. Visual, UX, and copy decisions live in [`DESIGN.md`](./DESIGN.md); read both files before making changes.

---

## 1. Project Context

**Celusa** is a salon/barbershop brand. This repository is a **portfolio project**: a premium barber booking website that presents Celusa as luxurious, creative, and high-end, and lets visitors explore services and book an appointment.

- **Brand personality:** luxurious, creative, premium, confident, refined.
- **Primary conversion goal:** guide visitors to book an appointment with minimal friction.
- **Product type:** static portfolio website. **No backend, no server runtime, no database, no real payment or authentication service.**
- **Tech stack:** React, built as a static site deployable to any static host.
- **Data model:**
  - **Content data** (business info, services, barbers, gallery, FAQs, policies) lives as local JSON in the repository and is bundled with the app.
  - **User data** (booking selections, saved appointments, preferences) is stored as local JSON in **each visitor's own browser** via `localStorage`. It never leaves the device.
- **Website language:** **100% English** — every visible string, navigation item, CTA, form label, validation/error message, empty state, alt text, `aria-label`, meta tag, structured data field, and image filename is English. No Indonesian or mixed-language copy may ship in the product.
- **Git:** default branch is `main`.

> **Honesty rule:** Because there is no backend, a booking is saved only in the visitor's browser. Never imply that a booking has been transmitted to, confirmed by, or seen by the salon. UI copy must be transparent about this (e.g., "Saved on this device") unless a real integration is added later.

---

## 2. Source of Truth & Read Order

Read in this order before starting any task:

1. `AGENTS.md` — project context, constraints, and agent behavior.
2. `DESIGN.md` — the single source of truth for colors, typography, spacing, layout, motion, imagery direction, component style, responsive behavior, and brand voice.
3. `ASSET-PROMPTS.md` — the owner-approved AI prompt pack and QA rules for every photo and video asset (whenever handling imagery).
4. Relevant JSON content files in `src/data/` and existing source code/patterns.
5. For framework/library-specific work, verify against official documentation (use the `source-driven-development` skill).

Never guess missing business facts or design decisions. If information is absent or conflicting, stop and ask the user, or propose an update to `DESIGN.md` before implementing.

---

## 3. Design & Experience Behavior

`DESIGN.md` owns the visual system; do not duplicate or override it here. Agents must:

- **Follow `DESIGN.md` strictly.** Use its design tokens/theme (colors, fonts, spacing, radii, shadows, easing, durations, breakpoints) through shared tokens/utilities — never scatter raw hex codes, arbitrary fonts, or one-off spacing values in components.
- **If `DESIGN.md` is missing, incomplete, or silent** on a visual decision, do not improvise a competing style. Ask the user or draft an explicit addition to `DESIGN.md` first.
- **Treat the site as a luxury brand experience.** Exercise restraint: intentional whitespace, strong editorial hierarchy, precise alignment, confident contrast, refined micro-details. Avoid generic template/AI-slop patterns, cluttered layouts, gratuitous gradients, or default UI-library looks.
- **Be deliberate about color.** Balanced palette, clear semantic usage, sufficient contrast (WCAG 2.2 AA: 4.5:1 for body text, 3:1 for large text and UI boundaries), never color-only meaning.
- **Be deliberate about typography.** Respect the type scale and roles; keep line length and line height readable; prevent overflow, awkward wrapping, and overlapping text at every viewport.
- **Be deliberate about animation and transition.** Every motion must have a purpose (hierarchy, feedback, continuity). Use consistent durations/easings from `DESIGN.md`, prefer GPU-friendly `transform` and `opacity`, respect `prefers-reduced-motion`, never block interaction, never hide essential content behind JS-only or scroll-only reveals, and clean up observers/listeners.
- **Respect hierarchy.** One `<h1>` per page, logical heading order, clear primary/secondary/tertiary CTAs, obvious path to booking, visible focus states, keyboard operability, and touch targets of at least 44×44px.
- **Design mobile-first and responsive.** Verify every breakpoint and state: loading, empty, error, success, disabled, hover/focus, long content, and reduced motion.
- **Imagery:** follow the photography direction in `DESIGN.md` (Section 4.3 and 16) and the photo workflow in Section 7. The owner has explicitly approved AI-generated stills and video for this project when produced from `ASSET-PROMPTS.md`; generated people are a fictional concept cast (replace with real photography and consents for a live commercial salon). Never use random stock photos, hotlinked images, or off-pack AI outputs.
- **Language and tone:** premium, clear, understated English consistent with `DESIGN.md`. No clichés, hype, keyword stuffing, or lorem ipsum in shipped UI.

---

## 4. Tech Stack & Architecture Constraints

- **React static site.** No server-side runtime, serverless functions, databases, ORMs, or external booking APIs unless the user explicitly changes the project scope.
- **Static hosting compatibility.** The production build must work on a static host. If client-side routing is introduced, ensure every public URL is reachable on static hosting (pre-rendering/SSG or a host-safe fallback) and metadata is not trapped behind client-only rendering.
- **SEO-friendly React.** Prefer pre-rendering/static HTML for public content so crawlers and answer engines receive real content in the initial HTML. Avoid empty `<div id="root">` as the only crawlable content for important pages when pre-rendering is feasible.
- **Content lives in JSON, not components.** Business name, address, phone, hours, services, prices, durations, barbers, FAQs, testimonials, and policies must come from `src/data/*.json` (single source of truth) so UI, metadata, and JSON-LD stay consistent. Components must not hardcode these facts.
- **Local-first user data.**
  - Access `localStorage` only through a dedicated storage module with namespaced keys (e.g., `celusa:bookings:v1`), schema versioning, JSON validation, and safe parsing.
  - Handle unavailable/corrupt storage, quota errors, empty state, and a clear "reset local data" path.
  - Keep seed JSON separate from user state; never ship real personal data in the repo.
  - Code must be SSR/pre-render safe (guard `window`/`localStorage` access).
  - Never claim cross-device sync or real-time availability; availability rules derived from local data must be explained honestly.
- **Dependencies:** keep the stack lean. Add a library only with a clear reason, and check bundle-size/performance impact. Never expose secrets in client code; this project should not need any.
- **No fabricated facts.** Address, phone number, hours, prices, staff names, credentials, testimonials, ratings, awards, and press mentions must come from the user or approved content JSON. If missing, use clearly marked placeholders during development and list them for the user; never present them as verified facts in production.
- **Record commands when the scaffold exists.** Keep this block in sync with `package.json` and the repo's real scripts.

```bash
npm run dev             # local dev server (Vite, http://localhost:5173)
npm run build           # client build + SSR prerender of / and /book/ + 404.html (outputs dist/)
npm run preview         # serve the production build locally
npm test                # node:test suite for availability, pricing, opening-status and ICS logic
npm run optimize:images # rebuild responsive AVIF/WebP derivatives from _masters into public/media
node scripts/generate-brand-assets.mjs  # regenerate favicons, OG cover from local fonts/media
node scripts/e2e-check.mjs              # Playwright (system Chrome) smoke + booking flow checks; run dev server first
node scripts/visual-check.mjs           # Playwright screenshots into _screens/; run dev server first
```

**Stack actually scaffolded:** React 19 + Vite 8, GSAP 3.15 (ScrollTrigger) + Lenis, custom CSS token system in `src/styles/`, self-hosted Fontsource fonts (Fraunces opsz, Archivo, DM Mono), JSON content in `src/data/`, localStorage booking state in `src/lib/storage.js`. Static pages are pre-rendered by `scripts/prerender.mjs` into `dist/` with `404.html`. Playwright-core and axe-core are dev-only verification tools.

---

## 5. SEO, AEO, and GEO Requirements

All three are mandatory for every public page/section, not an afterthought.

### SEO (Search Engine Optimization)

- Semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`), one descriptive `<h1>`, logical heading hierarchy.
- Unique, descriptive `<title>` (~50–60 chars) and meta description (~140–160 chars) per page/view, plus canonical URL, Open Graph, and Twitter Card metadata.
- `robots.txt`, XML `sitemap.xml`, and a favicon/site manifest. Use clean, readable slugs and descriptive internal links.
- Structured data via JSON-LD, generated from content JSON: `HairSalon` (or appropriate `LocalBusiness` subtype) with verified name, URL, images, phone, address, geo, opening hours, price range, and `sameAs`; `WebSite`; `hasOfferCatalog`/`Service` for services; `FAQPage` for visible FAQs; `BreadcrumbList` for multi-page routes. Omit unknown fields — never invent them. Validate with Schema Markup Validator / Rich Results Test.
- Images: meaningful filenames, descriptive `alt` text (decorative images use empty alt), explicit dimensions to prevent CLS, AVIF/WebP with responsive `srcset`, lazy-loading below the fold, and eager/high-priority only for the hero LCP image.
- Performance = SEO: target Core Web Vitals "Good" (LCP < 2.5s, INP < 200ms, CLS < 0.1), mobile-first Lighthouse scores, minimal JS, font-display strategy, no layout shifts.
- Do not rely on client-side-only meta injection for critical metadata. Never use cloaking, doorway pages, hidden keyword text, or fake reviews/ratings.

### AEO (Answer Engine Optimization)

- Write content that can be extracted as a direct answer: question-led `H2`/`H3` headings, a concise 40–60 word answer immediately below, then supporting detail.
- Provide explicit, consistent facts: services, what's included, duration, price/starting price, hours, location/area, walk-in vs. appointment policy, cancellation/late policy, payment methods (only if confirmed).
- Include a visible FAQ section matching the `FAQPage` schema, concise lists, and comparison/decision guidance (e.g., "Which cut suits you?").
- Keep Name, Address, Phone (NAP), hours, and service names identical everywhere: UI, metadata, JSON-LD, footer.

### GEO (Generative Engine Optimization)

- Establish Celusa as a clear, consistent entity: who Celusa is, what it offers, who it serves, where it operates, and what makes it different — stated plainly and consistently across content and schema.
- Publish original, experience-backed, useful content (service guides, styling/aftercare advice, barber expertise, real photos, real policies). Demonstrate E-E-A-T with real credentials and real business facts; never fabricate expertise.
- Make content machine-readable and quotable: pre-rendered HTML text, clean heading structure, self-contained answer blocks, tables/lists where helpful, accurate JSON-LD, and descriptive internal links.
- Keep facts fresh (hours, holiday closures, prices, seasonal offers). Update JSON content and schema together.
- Be specific and local where the user provides a real location (neighborhood, city, landmarks) without keyword stuffing.
- Optional `llms.txt` may supplement — never replace — standard SEO, structured data, and crawlable HTML.

---

## 6. Relevant Skills — Use Before Acting

Load the matching skill(s) from the available skill library **before** doing the work, not as an afterthought:

| Task | Skills to load |
|---|---|
| Any new feature, component, section, layout, or creative direction | `brainstorming` (required before creative work), `incremental-implementation` |
| Multi-step implementation / feature planning | `spec-driven-development`, `planning-and-task-breakdown`, `writing-plans` |
| Brand, visual design, tokens, theming | `design`, `design-system`, `ui-ux-pro-max`, `ui-styling`, `theme-factory` |
| Building or refining UI | `frontend-ui-engineering`, `impeccable`, `ui-ux-pro-max` |
| Accessibility audit/remediation | `accessibility-engineering` |
| Performance / Core Web Vitals | `performance-optimization` |
| Browser verification, UI debugging | `webapp-testing`, `browser-testing-with-devtools` |
| Bug, test failure, unexpected behavior | `systematic-debugging` or `debugging-and-error-recovery` |
| Dependency/framework API correctness | `source-driven-development` |
| Input handling, local data safety | `security-and-hardening` |
| Pre-merge quality check | `code-review-and-quality`, `requesting-code-review` |
| Before claiming completion | `verification-before-completion` |

SEO/AEO/GEO has no dedicated skill in the library; apply Section 5 directly and verify with validators, Lighthouse, and rendered-HTML checks. Do not load irrelevant skills just to satisfy a checklist.

---

## 7. Photography Workflow

Celusa's luxury feel depends on strong, consistent photography. The asset brief, cast/set tokens, and copy-paste generation prompts live in [`DESIGN.md`](./DESIGN.md) Section 16 and [`ASSET-PROMPTS.md`](./ASSET-PROMPTS.md). The owner has approved AI generation from that pack for this portfolio build; real photography of equal or better quality may also be supplied.

- **Ask early.** When a section needs imagery, tell the user clearly and list every required asset from `DESIGN.md` Section 16 before or while building that section.
- **Approved paths only.** Use either real photography supplied/approved by the user or AI-generated assets produced strictly from `ASSET-PROMPTS.md` and accepted through its QA checklist. Never use random stock photos, hotlinked images, or off-pack AI images. Temporary local placeholders must be clearly marked, tracked in a TODO list, and never shipped as final.
- **No fabricated claims.** Generated people are a fictional concept cast for the portfolio/demo site. Do not present generated before/after images as real, unretouched client results or generated team members as real staff on a live salon website; for a live business, replace Team, Testimonials, Before/After, and lifestyle photos with real photography + signed releases.
- **Provide an actionable brief for each photo** covering:
  1. **Placement & filename** — which section/component uses it and suggested file name.
  2. **Subject & action** — who/what is shown and what is happening (e.g., "a barber cutting a client's hair with scissors and comb").
  3. **Framing & orientation** — aspect ratio (e.g., 16:9, 3:4, 4:5), shot type (wide, medium, close-up), crop, and negative space for text/overlays.
  4. **Setting & styling** — salon interior, wardrobe, grooming, props, and mood consistent with `DESIGN.md`.
  5. **Lighting & color** — lighting setup and grade (warm/cool, contrast, film grain) matching the brand palette.
  6. **Technical specs** — minimum resolution (long edge ≥ 2000px, ideally 2400–3000px), sharp focus, JPEG/PNG or RAW; avoid filters, watermarks, visible third-party logos, and text.
  7. **Usage & alt text** — intended usage rights and suggested English `alt` text.
- **Typical photography needs for this website** (confirm against final `DESIGN.md` and sections):
  - **Hero image:** barber actively cutting or styling a client's hair in a luxurious salon; cinematic landscape (16:9 or 3:2), shallow depth of field, warm directional lighting, rich dark/neutral tones, clean negative space on one side for the headline and CTA. No visible logos or clutter.
  - **Service in action:** close-up/medium shots of hair cutting (scissors, comb, clipper fade), beard trimming or straight-razor shave, hot-towel treatment, and hair washing/styling; portrait (3:4/4:5) or square, hands and tools in sharp focus, premium grooming atmosphere.
  - **Haircut model portraits:** six consistent editorial portraits for The Lookbook — The Taper, The Textured Crop, The Slick Part, The Skin Fade, The Sculpted Beard, and The Statement — 4:5 with shared lighting/backdrop per `ASSET-PROMPTS.md` (`SET-B` and `MODEL-*` tokens).
  - **Salon interior & atmosphere:** wide and vertical shots of styling chairs, mirrors, stations, lighting fixtures, materials (wood, leather, brass, stone), reception/waiting area, and retail shelf; empty or subtly populated, tidy, luxury hospitality mood.
  - **Tools & products:** flat-lay or macro details of shears, clippers, brushes, pomade/tincture bottles, folded towels on a dark wood/marble surface; suitable for texture bands, service detail, or backgrounds.
  - **Team/barber portraits:** three or four consistent barber portraits (3:4) in brand-appropriate attire, same lighting/set/crop (`BARBER-A`–`D` tokens in `ASSET-PROMPTS.md`). Real staff for a live salon; approved concept cast for this portfolio build — no stock people.
  - **Experience/booking-band detail:** client relaxing in the chair, mirror reflection, welcome drink, or a signature salon detail shot that adds desire without distracting from the booking CTA.
- **When assets arrive:** keep accepted originals in `_masters/` (outside the shipped bundle) with a generation/source log; export optimized responsive AVIF/WebP derivatives into the project image pipeline; set dimensions and English `alt`; verify LCP impact; hero film `VID-01` gets poster `IMG-01` and conditional loading per `DESIGN.md`.

---

## 8. Working Agreement & Definition of Done

- **Communication:** reply to the user in Indonesian by default unless they write in another language. All shipped product copy remains English.
- **Before coding:** read `AGENTS.md`, `DESIGN.md`, relevant JSON data, and existing patterns; check `git status`. Never overwrite or revert user changes.
- **Plan first for non-trivial work:** share a short plan, surface ambiguity, and ask for missing business content/photos rather than inventing them.
- **Build in small, verifiable slices.** Reuse existing components, tokens, and helpers before creating new ones. Keep `DESIGN.md` updated when a visual/UX decision is made or changed.
- **Verify before claiming done:**
  - lint, type-check, and production build pass (once configured);
  - booking flow works from empty state through persistence after reload, including invalid/corrupt local data and reset;
  - responsive checks at mobile, tablet, and desktop widths with no overflow or clipping;
  - keyboard navigation, focus visibility, screen-reader labels, contrast, and `prefers-reduced-motion`;
  - no console errors, broken links, or missing images;
  - metadata, canonical, Open Graph, JSON-LD, sitemap, robots, and rendered HTML verified;
  - all shipped copy, `alt` text, and metadata are English and free of placeholder text or unverified claims.
- **Git:** do not commit, push, or rewrite history unless the user asks. Never commit secrets or real personal data.
- **Scope discipline:** do not add backend services, databases, analytics/trackers that transmit personal data, or unrelated features without explicit approval.

---

## 9. File Map (expected)

```text
AGENTS.md              # This file: context + agent rules
DESIGN.md              # Visual/UX/copy source of truth
ASSET-PROMPTS.md       # Approved AI prompt pack + QA for all photo/video assets
_masters/              # Accepted asset originals + generation log (not shipped)
src/
  data/                # Local JSON content (single source of truth)
  lib/                 # Storage module, SEO/schema helpers, utilities
  components/          # Reusable UI primitives and brand components
  sections/            # Page sections (hero, services, booking, FAQ, ...)
  pages/               # Route/page compositions (if routed)
  assets/              # Imported images/fonts/icons
public/                # robots.txt, sitemap.xml, favicon, static assets
```

Adapt the structure as the project grows and keep this file accurate.
