# DESIGN.md — Celusa: The Art of Arriving

> **Design source of truth for the Celusa Barber Booking Website.**  
> Companion to [`AGENTS.md`](./AGENTS.md). Read both before any design or build work.  
> This document defines the complete creative direction, design system, motion, structure, copy, and required assets. It contains **no website code**; implementation must follow this specification and `AGENTS.md`.

---

## 0. How to Use This Document

- `DESIGN.md` owns **how Celusa looks, feels, moves, sounds, and speaks**. `AGENTS.md` owns project constraints and agent behavior.
- Tokens in this document are the **only approved values**. Never introduce raw hex codes, arbitrary fonts, new easings, or off-system spacing in components.
- Every section is mandatory unless marked otherwise. **No placeholders** are allowed in the deliverable: no lorem ipsum, no gray image blocks, no "coming soon", no stock/AI stand-ins, no invented prices, reviews, staff, addresses, or policies.
- All user-facing content is **English**. The photography, copy, and business facts listed in **Section 16** must be supplied and approved before the corresponding section is built.

---

## 1. Creative Direction

### 1.1 The Concept — “A Jewel Box After Dark”

Celusa is imagined as a **grooming atelier at the hour when the city dims and the salon starts to glow**. The website is not a brochure; it is a sequence of richly lit rooms the visitor walks through:

1. A cinematic, lacquered **stage** — full-bleed craft, saturated jewel tones, theatrical type.
2. A precise, tactile **ledger** — service details, barber stories, booking, answers.

The tension between those two modes is the signature. The site must feel **opulent, creative, sensuous, and exact** — never flat, never minimal-for-safety, never like a template. It is **editorial maximalism with a reservation system at its heart**: every flourish builds desire, and every step makes booking easier.

**Positioning statement:**  
*Celusa is a grooming atelier for people who notice the details — old-world barbering precision staged inside a bold, jewel-toned world of modern luxury.*

**Tagline:** **The art of arriving.**  
**Brand seal text:** `CELUSA · GROOMING ATELIER · CUT · COLOUR · CHARACTER ·`  
**Signature line:** *Cut with intention. Finished like it’s opening night.*

### 1.2 Goals

- Win design attention (Awwwards-level craft: concept, art direction, typography, motion, interaction, finish) and still convert visitors into bookings within seconds.
- Make Celusa feel like a **real, desirable, premium place** — specific, confident, warm, never generic or cold.
- Deliver a **rich, chromatic, non-monotonous** visual experience where each chapter has its own color temperature while belonging to one world.
- Make motion feel **expensive**: choreographed, weighted, meaningful, smooth on mid-range phones, and fully respectful of `prefers-reduced-motion`.
- Give the booking flow a **luxury product experience** — the best four-step flow the visitor has ever used on a salon site — while being transparent that data is stored locally in the browser.
- Satisfy SEO, AEO, GEO, accessibility (WCAG 2.2 AA), and Core Web Vitals as part of the design, not as an audit afterthought.

### 1.3 Design Principles

1. **Stage and ledger.** Alternate cinematic moments with crisp, readable information. Never let atmosphere hide the service, price, time, or button.
2. **Jewel tones, not monochrome.** Oxblood, saffron, emerald, cobalt, coral, rose, ink, and porcelain share the stage in a deliberate chapter rhythm. Black-and-gold alone is forbidden.
3. **Type is architecture.** Oversized Fraunces serif headlines, italic accents, and tiny tracked DM Mono labels create scale drama. Typography carries most of the "wow" before motion does.
4. **One signature motif, many expressions.** The **Celusa Ribbon** — a lacquered, twisting ribbon in the brand palette, a barber-pole reimagined — threads through every chapter as line, divider, cursor accent, transition, and footer flourish.
5. **Rich but controlled.** Maximum two accent hues per viewport; color floods happen at chapter or interaction boundaries, never as random rainbow noise. Backgrounds alternate light/dark/saturated to keep rhythm.
6. **Craft in the details.** Comb-tick hairlines, letterpress-like ticket edges, numbered chapters, rotating seals, oversized cropped numerals, and image frames with colored backplates reward looking closer.
7. **Motion with weight.** Use curtains, masks, rolls, floods, and scrubs — not bouncy startup animations. Every entrance should feel like a reveal, every transition like a door opening.
8. **Book from anywhere.** The booking CTA is always one gesture away (header, chapter CTAs, service rows, lookbook, team cards, sticky mobile bar), and the booking flow remembers earlier choices.
9. **Approved imagery, honest claims.** Final visuals come from real photography or the owner-approved AI prompt pack in [`ASSET-PROMPTS.md`](./ASSET-PROMPTS.md) — never random stock or gray boxes. Business facts stay truthful: real (or clearly demo-labelled) reviews and policies, approved concept-staff details, and honest local-booking notices. Generated people are a fictional concept cast; replace them with real photography and consents for a live commercial salon.
10. **Everyone gets the good version.** Reduced-motion, keyboard, screen-reader, low-power, and slow-network visitors receive a complete, elegant experience.

### 1.4 Directions Considered

| Direction | Description | Why not chosen |
|---|---|---|
| **A. The Grand Hotel Barber** | Heritage oak paneling, engravings, muted gold foil, classic tailoring. | Expected in the category; risks looking like costume or an old men's club; not colorful or modern enough. |
| **B. Chrome Editorial** | Monochrome brutalist typography, industrial grids, stark black/white. | Cool and flat; violates the rich-color brief; feels like a design portfolio, not a place you want to enter. |
| **C. A Jewel Box After Dark — CHOSEN** | Lacquered oxblood, emerald, cobalt, saffron, coral and porcelain; editorial serif + mono precision; cinematic film, scroll choreography, interactive color floods; luxurious booking flow. | Highest creative ceiling, ownable, warm and memorable, and naturally supports both theatrical motion and clear conversion. |

### 1.5 Anti-Goals (What Would Make It Fail)

- Generic barbershop clichés: red/white/blue striped pole, vintage badge logos, distressed wood, skulls, crossed-razor emblems, "barber since…" stamps, beard-oil flat-lay hero.
- Default black + gold "luxury" with no other color; brown-on-cream "premium spa" look.
- Uniform rounded cards in a three-column grid; icon + title + text rows repeated forever.
- Flat, static sections with only fade-up on scroll; or the opposite — heavy scroll-jacking, cursor traps, 6-second preloaders, animation that delays reading or booking.
- Stock photography, off-brand/AI-slop people, fake reviews/stats/awards, placeholder copy, empty image boxes.
- Tiny low-contrast text, invisible focus states, hover-only information, disabled zoom, autoplaying audio.
- Over-decoration that hurts Core Web Vitals, low-end mobile, or accessibility.

---

## 2. Research & Reference Synthesis

Research was conducted before this document was written (Awwwards winners/nominees, award-winning barbershop and luxury hospitality sites, GSAP/experience case studies, and the local UI/UX Pro Max design intelligence database).

| Reference | What it proves | What Celusa borrows | What Celusa avoids |
|---|---|---|---|
| **PREMIUM BARBER SHOP** — Awwwards Nominee, Dec 2026 (MeizonSolutions) | Cinematic barbershop world: clipper intro, full-screen film, TV-wall gallery, dark immersion. | The confidence of opening with a cinematic barbershop craft moment; full-bleed hero film. | Pure black/dark monotony; intro that is longer than the content; video-only dependency. |
| **CRISP Barbershop** — Awwwards Honorable Mention, Aug 2026 (Casa Media) | Black + warm off-white editorial palette, strong typography, GSAP motion, mouse interaction, distinctive footer. | Editorial restraint inside kinetic sections; a footer that is a designed finale. | Limiting the palette to two colors. |
| **Hagi's Barbershop** (SOTD 2021) & **BAARD Tokyo** (Awwwards Mobile Excellence / HM, Nitta Studio) | Spatial atmosphere, craft-film texture, vertical navigation, page transitions. | Vertical chapter rail, transitions as doorways, sense of place. | Static one-note visual mood; video-first payloads. |
| **Eagle & Pig** — Olds, 2× MUSE Gold 2026 | Brand-specific custom details (razor-inspired name tags, custom map/marker, custom animations) built on original photography. | Bespoke object-driven details: comb rules, sitting ticket, custom map pin, the Celusa Ribbon. | Literal props or kitsch. |
| **Iron & Oak** — KERNEL Studio, 2026 | Oxblood + brass + aged-paper palette, tactile texture, large display type, barber-pole motif, 100% mobile-tuned. | Jewel-toned warmth, paper/lacquer texture, bold typographic hero. | Direct copy of its four-font vintage-Americana style or barber-pole stripes. |
| **Goldust Spa** — Awwwards HM Jun 2025; **Kalm Moments** — HM Feb 2025; **Ever Beauty in Every Detail** — HM Jul 2025 | Step booking form; horizontal gallery; hover-to-reveal services; scroll-to-reveal CTA. | Editorial service browser, horizontal lookbook, multi-step booking with live summary. | Soft pastel "spa" clichés and minimal sameness. |
| **Aristeia** — Arturs Radionovs, 2026 | Lenis + GSAP ScrollTrigger, full-screen menu, split-letter hover, custom cursor, reduced-motion, Lighthouse 100s. | Motion discipline, focus management, performance culture, "motion that never gets in the way." | Navy/cream/gold palette and restaurant-specific motifs. |
| **NERO & VELA** (Restaurant Design Guy, 2026), **Pier88 Coast** (MONARQ, 2026), **Henrietta Said** (2026) | Oversized editorial type, chapter-based color changes, scroll-driven color worlds, quieter sections that let key moments land. | Chapter color rhythm, scroll-driven color floods, contrast between loud and quiet moments. | Constant maximal intensity that exhausts the visitor; unpinnable scroll complexity. |
| **Best Barber Alive** — Saikou, 2025 | Treating barber work like fashion photography: cinematic hero, asymmetric magazine gallery, serif italic typography, custom cursor. | The Lookbook as a fashion editorial; workshop-as-runway confidence. | Aping Aimé Leon Dore's exact look. |
| **UI/UX Pro Max database** (`--design-system`, variance 9, motion 9, density 5) | Recommended "Scroll-Triggered Storytelling" pattern; dark premium palette with warm accent; strict reduced-motion and reading-order guidance. | Storytelling chapter structure, CTA at chapter ends + final climax, performance and motion guardrails. | Its flat "Brutalism" style suggestion and monochrome palette — rejected in favor of a richer, more sensual art direction. |

**Category gap Celusa exploits:** most barbershop sites are either black/white/vintage or generic dark-and-gold templates. Almost none combine **broad jewel-tone color, fashion-editorial typography, choreographed scroll storytelling, and a truly designed booking flow**. That is Celusa's award-winning territory.

---

## 3. Brand Identity, Voice & Lexicon

### 3.1 Identity

- **Name:** Celusa — always written “Celusa” in prose; “CELUSA” only in the wordmark, seals, and all-caps display treatments.
- **Category descriptor:** Grooming atelier / barbering & grooming house.
- **Location framing:** A neighborhood atelier with a private-club soul; city/neighborhood comes from verified business data.
- **Audience:** Style-conscious professionals, creatives, and self-made clients of all genders who value craft, atmosphere, and time; ages 22–55; local and destination visitors.
- **Personality:** Confident, warm, witty, exacting, quietly theatrical, never arrogant.
- **Emotional target:** *“I want to be in that room, in that chair, with those hands.”*

### 3.2 Voice & Tone

- **English only.** Editorial, rhythmic, sensory, confident. Short sentences with one luxurious image; never purple prose.
- **Warm, not cold.** Speak to one person (“your chair”, “you”). Use “we” for the house.
- **Specific, not hype.** Say what happens in the chair, not “unleash your best self.” Avoid “elevate”, “revolutionary”, “game-changing”, “indulge in luxury”, “ultimate experience”.
- **Theatrical where it earns it, plain where it matters.** Headlines can be poetic; cart labels, prices, policies, form help, and errors are crystal clear.
- **No exclamation marks.** No emoji in UI or copy. Use typographic symbols and custom SVG marks only.
- **Sentence case** for headings, buttons, labels in prose. **All caps + tracked mono** only for eyebrows, stamps, and navigation micro-labels.

### 3.3 Lexicon

| Use | Instead of |
|---|---|
| **The house** / **Celusa** | “our company”, “our store” |
| **The chair** / **the sitting** / **your ritual** | “appointment slot”, “booking item” |
| **The Service Ledger** | “services list”, “pricing” |
| **The Craft** | “our process”, “how it works” |
| **The Lookbook** | “gallery”, “portfolio” |
| **Masters of the Chair** | “our team”, “staff” |
| **The Sitting Card** | “booking confirmation”, “receipt” |
| **Reserve your chair** / **Book this ritual** | “submit”, “buy now” |
| **Grooming atelier** | “barber shop & salon” (use natural SEO terms in body copy/FAQ only) |

### 3.4 Wordmark, Monogram & Seal

- **Primary wordmark:** `CELUSA` in a custom-spaced Fraunces display cut, with a subtle bespoke ligature/swash on the `C` or `S` (or the official approved logo if supplied). Rendered as SVG. Variants: Porcelain (on dark), Ink (on light), Oxblood (on saffron/porcelain). Minimum clear space = height of the `C` on all sides; never stretch, outline, or add drop shadows.
- **Monogram:** an interlocking `C` inside an arch or circle, used for favicon, loading seal, and avatar fallbacks (for “First available” barber).
- **Seal:** circular rotating typographic stamp — outer ring `CELUSA · GROOMING ATELIER · CUT · COLOUR · CHARACTER ·`, inner monogram or `C`. Slow rotation (40s linear infinite; static under reduced motion). Appears in hero, Invitation, Team, Voices, booking summary, and footer.
- **Favicon:** Saffron `C` monogram on Oxblood roundel; must read at 16px.
- **No placeholder logos.** If the owner has an official logo, it replaces the typographic wordmark; otherwise the typographic wordmark + monogram defined here is the official mark and must be approved before build.

### 3.5 Signature Brand Motifs

1. **The Celusa Ribbon.** A lacquered, twisting ribbon whose gradient shifts through Oxblood → Coral → Saffron → Emerald → Cobalt. It reads as a barber pole reimagined as haute couture silk. It weaves through the hero, loops around the Craft stage, threads the footer wordmark, curls into the booking confirmation, and acts as the draw-line for scroll progress. Implemented as layered SVG paths with gradient/sheen strokes and GSAP/CSS transforms (plus light Canvas 2D sparkle if needed); no heavy WebGL.
2. **The Arch.** A rounded-top arch (doorway / salon mirror / niche) used as the signature mask for showcase imagery (Craft acts, barber portraits, Lookbook cards), with colored backplates peeking behind.
3. **The Comb Rule.** A 1px hairline with evenly spaced perpendicular ticks (like a comb or measuring ruler). Used for dividers, step progress, chapter markers, slider tracks, and the calendar header. Draws left-to-right on reveal.
4. **The Seal.** Circular rotating stamp described above; stamps the success state onto the Sitting Card.
5. **The Sitting Card.** A letterpress-style appointment ticket with notched corners, colored bands, serif service name, mono details, and booking reference. Used in review, confirmation, and “My sittings”.
6. **Chapter Color Floods.** On key transitions, the incoming chapter's ground color sweeps in behind an arch/ribbon edge, changing the room's temperature in one confident gesture.

---

## 4. Art Direction

### 4.1 Visual Language — “Lacquered Editorial Maximalism”

- **Core contrast:** *glossy jewel-box surfaces* against *matte warm paper*. Dark chapters have lacquer glows, soft vignettes, colored shadows, and film grain; light chapters use grainy porcelain paper, bold ink typography, and saturated color blocks.
- **Photography is full-color and cinematic.** Deep berry-black shadows, amber skin highlights, oxblood/emerald/cobalt environmental color. Retouching keeps real skin texture, hair detail, and character. No Instagram filters, no heavy teal-orange, no black-and-white photography.
- **Color blocks are compositional, not decorative.** Large fields of Oxblood, Emerald, Cobalt, Saffron, Coral, and Porcelain behave like cut paper/print blocks behind images and type.
- **Composition:** asymmetric editorial grids, overlapping image frames, cropped giant words, numbered annotations, margin notes in DM Mono, and generous negative space within saturated rooms. Every chapter has one clear “poster moment” that would look good as a standalone frame.
- **Dimension:** layered backplates, colored offset shadows, embossed hairlines, arched frames, and subtle grain give physical depth. Avoid glassmorphism cards, generic soft shadows, and flat Bootstrap surfaces.
- **No stock “barber” iconography** (striped pole, skulls, crossed razors, badges, moustache silhouettes, hexagon photos, distressed wood).

### 4.2 Chapter Color Rhythm

Each chapter has a **ground color**, **ink color**, **primary accent**, and **secondary accent**. This rhythm is compulsory — it prevents both monotony and chaos.

| Chapter | Ground | Text | Accent 1 | Accent 2 | Mood |
|---|---|---|---|---|---|
| 00 Hero / The Curtain | Ink `#0C0811` + Oxblood `#7A1426` gradient | Porcelain | Saffron | Coral | Cinematic, after-dark |
| The Ticker | Saffron `#E9A93B` | Ink | Oxblood | Cobalt | Burst of daylight energy |
| 01 The Invitation | Porcelain `#F4EBDD` | Ink / Oxblood | Emerald | Cobalt + Saffron | Editorial, warm, tactile |
| 02 The Service Ledger | Ink `#0C0811` | Porcelain | Saffron | Category accents: Oxblood / Emerald / Cobalt / Saffron | Precise, jewel-box dark |
| 03 The Craft | Act I Oxblood → Act II Emerald → Act III Cobalt → Act IV Saffron | Porcelain → Ink on Saffron | Saffron | Coral / Rose | Theatrical journey |
| 04 The Lookbook | Porcelain | Ink / Oxblood | Cobalt | Coral / Emerald / Saffron | Fashion editorial |
| 04½ The Turn | Ink | Porcelain | Coral | Saffron | Intimate reveal |
| 05 Masters of the Chair | Emerald `#0B4438` | Porcelain | Saffron | Cobalt + Coral | Private-club warmth |
| 06 The Voices | Cobalt `#223CA3` | Porcelain | Saffron | Coral + Rose | Confident, human |
| 07 The Sitting (CTA) | Saffron | Ink | Oxblood | Emerald + Cobalt | Golden invitation |
| 08 The Grooming Edit | Porcelain | Ink / Oxblood | Cobalt / Emerald / Coral | Saffron | Helpful, editorial |
| 09 Good to Know (FAQ) | Porcelain-50 with Porcelain ground | Ink / Oxblood | Cobalt | Saffron / Emerald | Calm, clear, reassuring |
| 10 Find the House (Footer) | Ink | Porcelain | Saffron | Oxblood + Cobalt + Emerald | Closing flourish |
| `/book` | Split: Ink/Oxblood summary + Porcelain steps | Porcelain / Ink | Step accent: Oxblood → Emerald → Cobalt → Saffron | Coral | Focused, calm, luxurious |

**Rules:** No more than two accent hues compete inside one component. Saturated grounds never touch each other without either a Porcelain/Ink breathing band or a deliberate "color flood" transition. Coral is mainly a surface/ornament accent with Ink text (5.57:1) — never small Cream text on Coral.

### 4.3 Photography & Film Direction

- **Overall:** cinematic, editorial, warm, tactile, photorealistic. Think a fashion story shot inside a members-only atelier, not a catalog. Rich contrast, visible texture in skin, hair, leather, brass, stone, and glass. For this portfolio build, the owner has approved AI-generated concept photography and film produced from [`ASSET-PROMPTS.md`](./ASSET-PROMPTS.md); real photography of equal or better quality may replace it at any time.
- **Color grade:** deep Ink/berry shadows, warm amber highlights, true skin tones, environment hints of Oxblood, Emerald, Cobalt, and Saffron. Subtle 35mm-style grain allowed in-camera or light post; no heavy digital filters.
- **Wardrobe:** dark aprons (Ink/Oxblood/Emerald) for barbers over cream/charcoal shirts; clients in premium everyday wardrobe — knitwear, overshirts, tailoring, silk scarves; no visible logos, slogans, or busy prints.
- **Environment:** lacquered oxblood/emerald walls, arched mirrors, brass/amber lighting, leather chairs, marble or dark stone counters, amber glass bottles, folded cream towels. Uncluttered, intentional, lived-in but immaculate.
- **Casting:** diverse people across ethnicity, age, hair texture, gender expression, and style — real models/barbers, or the approved AI concept cast defined in `ASSET-PROMPTS.md` (BARBER-A–D, CLIENT-A, MODEL tokens). Confident, calm expressions; natural skin texture; no heavy makeup on any gender; no visible tattoos with brand names/logos.
- **Consistency:** Lookbook and Team sets must look shot in the same house on the same day: same lens character, backdrop approach, lighting, and grade. Use the SET-A, SET-B, and cast tokens from `ASSET-PROMPTS.md`; BARBER-A is the same person in the hero, Craft series, and barber-01 portrait.
- **Frame hygiene:** no watermarks, timestamps, borders, captions, or readable third-party brand labels; hands and tools must be anatomically correct (two-ring shears, straight comb teeth, five fingers). Faces and hands (where the action is) must be tack-sharp.
- **Film:** slow, deliberate, sensory — real-time/slow-motion craft, steam, falling hair, a subtle mirror smile. No fast cuts, no whoosh-y transitions, no stock footage feel. `VID-01` is generated via image-to-video from the approved `IMG-01` using the prompt in `ASSET-PROMPTS.md`.
- **AI concept-cast honesty:** generated people are fictional brand imagery for a portfolio/demo site. Never present them as real client results or real staff on a live salon site; for a real commercial deployment, replace Team, Testimonials, Before/After and lifestyle photos with real photography and signed releases. Copy and alt text must never claim “real, unretouched client results” for generated Before/After images.

### 4.4 Texture, Depth & Ornament

- **Film grain overlay:** inline SVG `feTurbulence` noise, 4–6% opacity, `mix-blend-mode: soft-light`, fixed, pointer-events none; static (no flicker animation).
- **Paper grain** on Porcelain: 3–4% noise plus a faint radial warm vignette.
- **Lacquer glow:** layered radial gradients inside Oxblood/Emerald/Cobalt fields (e.g., a soft Saffron/Coral light source bleeding from one corner), always subtle enough to keep text contrast.
- **Hairlines:** 1px rgba borders, champagne-gold `rgba(233,169,59,.42)` rules on dark; `rgba(12,8,17,.16)` on light.
- **Colored backplates:** every major image has an offset solid color block (Saffron/Cobalt/Coral/etc.) or arch silhouette behind it, shifting 8–16px on hover/scroll.
- **Embossed details:** seal, ticket notches, subtle letterpress text-shadow on Porcelain (`0 1px 0 rgba(255,253,248,.6)`).
- **Noise-free gradients:** all CSS gradients use 3+ stops in brand colors with soft easing, never harsh two-stop "web gradient" defaults.

### 4.5 Icons & Illustration

- **Custom SVG line icons only:** scissors, comb, straight razor, clipper, hot towel, bottle/tonic, clock, calendar, pin, arrow, plus/minus, close, menu/comb, check, chevron, Instagram/TikTok/WhatsApp glyphs. 1.5px rounded strokes, 24×24 grid, `currentColor`. No emoji, no generic Font Awesome/Lucide defaults.
- **Illustration:** only the Celusa Ribbon, seal, comb rules, and simple abstract shapes (arch, circle, star/asterisk sparkle `✦` drawn as SVG, not emoji). No cartoon mascots or stock illustrations.
- **Custom cursor & markers** are part of the ornament system (see Section 8).

---

## 5. Color System

### 5.1 Primitive Palette

| Token | Hex | Name | Role |
|---|---|---|---|
| `--ink-950` | `#0C0811` | Nocturne | Primary dark ground, text on light |
| `--ink-900` | `#130C1A` | Cellar | Raised dark surface |
| `--ink-800` | `#1E1327` | Aubergine Ink | Cards/modals on dark |
| `--ink-700` | `#2C1D36` | Plum Smoke | Hover surfaces on dark |
| `--oxblood-800` | `#5C0E1C` | Lacquer | Deep gradients, pressed states |
| `--oxblood-700` | `#7A1426` | Oxblood | Primary red ground, headline accent |
| `--oxblood-500` | `#A62238` | Carmine | Illustration, hover accent on dark |
| `--emerald-900` | `#07342B` | Forest Night | Deep gradients |
| `--emerald-800` | `#0B4438` | Emerald | Green ground |
| `--emerald-600` | `#146656` | Verdigris | Hover/border accents |
| `--emerald-400` | `#43B39A` | Jade Lite | Small accent text on Ink |
| `--cobalt-800` | `#1B2E82` | Midnight Blue | Deep gradients |
| `--cobalt-700` | `#223CA3` | Cobalt | Blue ground |
| `--cobalt-300` | `#8FA8FF` | Periwinkle | Small accent text on Ink |
| `--saffron-500` | `#E9A93B` | Saffron | Primary CTA, energy, gold-light |
| `--saffron-400` | `#F2BC5A` | Honey | Hover, highlights |
| `--saffron-200` | `#F8DFAE` | Champagne | Soft tints, tickets |
| `--coral-500` | `#E65A3F` | Coral Vermilion | Surface accent, ornament, hover heat |
| `--rose-300` | `#D9A58F` | Rosewood | Soft human accent, monograms |
| `--porcelain-50` | `#FBF6EC` | Milk | Lightest card surface |
| `--porcelain-100` | `#F4EBDD` | Porcelain | Primary light ground, text on dark |
| `--porcelain-200` | `#E8DAC6` | Sand | Borders/tints on light |
| `--porcelain-300` | `#D8C7AF` | Linen | Disabled surfaces/dividers |
| `--white` | `#FFFDF8` | Warm White | Focus highlights/high-contrast text |

### 5.2 Semantic Tokens

```css
/* Surfaces */
--surface-ink: var(--ink-950);
--surface-oxblood: var(--oxblood-700);
--surface-emerald: var(--emerald-800);
--surface-cobalt: var(--cobalt-700);
--surface-saffron: var(--saffron-500);
--surface-porcelain: var(--porcelain-100);
--surface-card-dark: var(--ink-800);
--surface-card-light: var(--porcelain-50);

/* Text */
--text-on-dark: var(--porcelain-100);
--text-on-dark-muted: rgba(244, 235, 221, 0.74);
--text-on-light: var(--ink-950);
--text-on-light-muted: rgba(12, 8, 17, 0.72);
--text-on-saffron: var(--ink-950);
--text-accent-dark: var(--saffron-500);
--text-accent-light: var(--oxblood-700);

/* Lines & focus */
--border-dark: rgba(244, 235, 221, 0.18);
--border-light: rgba(12, 8, 17, 0.16);
--border-gold: rgba(233, 169, 59, 0.45);
--focus-ring-dark: var(--saffron-500);     /* on Ink/Oxblood/Emerald/Cobalt */
--focus-ring-light: var(--cobalt-700);     /* on Porcelain/Saffron */
--focus-ring-width: 3px;
--focus-ring-offset: 3px;

/* Selection */
--selection-bg: var(--saffron-500);
--selection-fg: var(--ink-950);

/* States */
--state-success: var(--emerald-600);
--state-warning: var(--saffron-500);
--state-danger: var(--coral-500);
--state-disabled-bg: var(--porcelain-300);
--state-disabled-fg: rgba(12, 8, 17, 0.55);
```

### 5.3 Contrast & Approved Pairings (Verified WCAG 2.2)

| Foreground | Background | Ratio | Allowed use |
|---|---|---|---|
| Ink `#0C0811` | Porcelain `#F4EBDD` | **16.79:1** | Body, headings, UI |
| Porcelain `#F4EBDD` | Ink `#0C0811` | **16.79:1** | Body, headings, UI |
| Porcelain | Oxblood `#7A1426` | **9.09:1** | Body, headings, buttons |
| Porcelain | Emerald `#0B4438` | **9.36:1** | Body, headings |
| Porcelain | Cobalt `#223CA3` | **7.92:1** | Body, headings |
| Ink | Saffron `#E9A93B` | **9.64:1** | Body, headings, primary buttons |
| Ink | Coral `#E65A3F` | **5.57:1** | Large text and bold labels only (≥18.7px bold / 24px regular) |
| Ink | Porcelain-200 `#E8DAC6` | **14.43:1** | Body on sand surfaces |
| Saffron | Ink | **9.64:1** | Accent text/labels on dark |
| Saffron | Oxblood-700 | **5.22:1** | Accent text ≥ normal size on oxblood |
| Saffron | Emerald-800 | **5.38:1** | Accent text on emerald |
| Saffron-400 `#F2BC5A` | Cobalt-700 | **5.40:1** | Accent text on cobalt |
| Ink | Rose-300 `#D9A58F` | **9.19:1** | Tags/monograms on rose |
| Jade Lite `#43B39A` | Ink | **7.70:1** | Small positive/live accents on ink |
| Periwinkle `#8FA8FF` | Ink | **8.70:1** | Small cool accents on ink |
| Coral `#E65A3F` | Ink | **5.57:1** | Accent text/ornaments on Ink |
| Porcelain | Coral | 3.01:1 | ❌ Never for normal text; large decorative text only if approved by lead |
| Ink | Emerald-600 `#146656` | 2.89:1 | ❌ Never body text; decorative shapes only |

Muted text is always rendered as Porcelain/Ink at ≥72% opacity over its paired ground, never as a separate gray token. Re-verify contrast whenever a new pairing is introduced.

### 5.4 Color Usage Rules

- **Primary CTA:** Saffron fill + Ink text + Ink arrow coin (or Oxblood fill + Porcelain text on Saffron chapters). Hover: fills shift one step (Saffron-400 / Oxblood-800) and arrow coin rotates/slides; never rely on color alone — underline/arrow movement confirms interactivity.
- **Links & accent text:** Saffron on dark; Oxblood-700 on Porcelain; Ink underline with Saffron marker highlight on Saffron surfaces.
- **Section grounds:** follow the Chapter Color Rhythm table in 4.2 exactly. Do not add an unlisted full-bleed background color without updating this document.
- **Color blocks:** flat saturated blocks with crisp edges and hairlines — Oxblood, Emerald, Cobalt, Saffron, Coral, Rose. They cast colored soft shadows onto adjacent surfaces only over dark lacquer scenes.
- **Forbidden:** pure `#000`/`#FFF` page grounds (use Ink/Porcelain/Warm White), gray-only UI, rainbow gradients with no hierarchy, neon glows, low-contrast accent-on-accent text.

### 5.5 Gradients, Glows & Floods

- **Lacquer Hero vignette:** `radial-gradient(120% 90% at 78% 22%, rgba(233,169,59,.22) 0%, rgba(122,20,38,.28) 38%, rgba(12,8,17,0) 70%)`, plus left-to-right Ink gradient for text legibility.
- **Chapter glows:** one soft accent radial per dark chapter (Saffron on Oxblood, Coral on Emerald, Saffron on Cobalt, Emerald/Coral on Ink) at ≤22% opacity.
- **Ribbon gradient:** linear multi-stop `#7A1426 → #E65A3F → #E9A93B → #E9A93B → #0B4438 → #223CA3` with a moving sheen highlight (subtle).
- **Color flood transition:** incoming ground color sweeps via `clip-path: inset()` or an SVG ribbon edge over 640–800ms; reduced motion uses an instant background swap.

---

## 6. Typography

### 6.1 Families (Self-Hosted, OFL)

| Role | Family | Axes / Weights | Why |
|---|---|---|---|
| **Display & Editorial Voice** | **Fraunces** (roman + italic) | Variable: `opsz 9–144`, `wght 300–800`, `SOFT 0–100`, `WONK 0–1` | Expressive, sculptural, warm high-contrast serif; gives couture character and memorable italics without feeling like default Playfair luxury. |
| **Interface, Body & Navigation** | **Archivo** | Variable: `wght 400–700`, `wdth 87–110` | Sturdy grotesque with editorial width flexibility; highly legible at small sizes; balances Fraunces’ softness with precision. |
| **Micro-labels, Numbers & Data** | **DM Mono** | 400, 500 | Technical, ledger-like detail for chapter numbers, prices, durations, eyebrows, timestamps, form hints. |

Self-host WOFF2 files with `font-display: swap`, preload only the hero display font (roman + italic), subset to Latin + needed punctuation/symbols (`→`, `·`, `✦`, `—`, `’`, `“”`), include OFL license files. Fallback stacks: `Fraunces → "Iowan Old Style", "Palatino Linotype", Georgia, serif`; `Archivo → "Helvetica Neue", Arial, sans-serif`; `DM Mono → "Courier New", monospace`. Use `size-adjust` fallback metrics to minimize CLS.

### 6.2 Type Scale Tokens

| Token | Family / settings | Size (fluid) | Line-height | Tracking | Use |
|---|---|---|---|---|---|
| `--type-hero` | Fraunces, `wght 560`, `opsz 144`, `SOFT 60`, `WONK 1` | `clamp(3.9rem, 12.6vw, 13.5rem)` | 0.82 | -0.045em | Hero “The art of / arriving.” |
| `--type-mega` | Fraunces, `wght 600`, `opsz 144` | `clamp(4.5rem, 21vw, 23rem)` | 0.78 | -0.05em | Footer wordmark, giant chapter numerals |
| `--type-display` | Fraunces, `wght 560`, `opsz 120`, `SOFT 70`, `WONK 1` | `clamp(3rem, 7.6vw, 8.5rem)` | 0.90 | -0.035em | Chapter H2s |
| `--type-h3` | Fraunces, `wght 540`, `opsz 72` | `clamp(2rem, 4.2vw, 4.25rem)` | 0.96 | -0.025em | Section subheads, act titles, card titles |
| `--type-h4` | Fraunces, `wght 540`, `opsz 48` | `clamp(1.5rem, 2.4vw, 2.5rem)` | 1.05 | -0.015em | Service names, FAQ questions, look titles |
| `--type-quote` | Fraunces Italic, `wght 450`, `opsz 100`, `SOFT 90`, `WONK 1` | `clamp(1.75rem, 3.8vw, 4rem)` | 1.10 | -0.015em | Testimonials, pull quotes, emphasis lines |
| `--type-lead` | Archivo, `wght 420` | `clamp(1.125rem, 1.55vw, 1.5rem)` | 1.50 | -0.005em | Hero subcopy, section intros |
| `--type-body` | Archivo, `wght 400` | `clamp(1rem, 1.05vw, 1.125rem)` | 1.65 | 0 | Paragraphs, descriptions, answers |
| `--type-small` | Archivo, `wght 400/500` | `0.875rem` | 1.55 | 0 | Captions, helper text, legal |
| `--type-label` | DM Mono, `wght 500`, uppercase | `0.75rem` (12px), never below 11px | 1.25 | 0.14em | Eyebrows, chapter labels, tags, table heads |
| `--type-data` | DM Mono, `wght 400/500` | `0.875rem–1rem` | 1.4 | 0.04em | Prices, durations, dates, counters |
| `--type-button` | Archivo, `wght 600` | `0.9375rem` | 1 | 0.01em | Buttons and tabs |
| `--type-menu` | Fraunces, `wght 520`, `opsz 120` | `clamp(2.5rem, 5.8vw, 6.25rem)` | 0.95 | -0.03em | Full-screen menu links |

### 6.3 Typesetting Rules

- Display styles always apply `font-optical-sizing: auto` and `font-variation-settings` as specified; italic emphasis uses the true Fraunces Italic with `WONK 1` and is colored with the chapter accent.
- Headlines use `text-wrap: balance`, max 12–14 characters per line for hero display, max 2–3 lines on desktop.
- Body copy max-width `64ch` (lead max `46ch`); never center long paragraphs. On mobile, body ≥16px, line-height ≥1.6.
- Use a drop cap (Fraunces, 4.2em, 3-line span, accent color) once in the Invitation body on desktop only; omit on mobile.
- Overlapping type over photography is allowed only on Ink-gradient-protected areas with contrast ≥4.5:1; test on actual images.
- Avoid widows in headlines; use manual `<br>` breaks at defined breakpoints (desktop/tablet/mobile).
- Numerals in editorial displays use Fraunces (proportional/old-style optional); numbers in data contexts (prices, times, refs) use DM Mono tabular.
- Never use all-caps on long headings or body; never letter-space lowercase body copy.
- `::selection`: Saffron background, Ink text.

---

## 7. Layout, Grid & Spatial System

### 7.1 Grid & Containers

- **Desktop (≥1200px):** 12-column editorial grid, max content width `1680px`, inner reading width `1440px`, column gap `clamp(16px, 1.8vw, 28px)`, outer side padding `clamp(24px, 4.5vw, 72px)`. Full-bleed sections/media allowed; text stays aligned to grid.
- **Tablet (768–1199px):** 8 columns, gutters 20px, side padding 32px.
- **Mobile (<768px):** 4 columns, gutters 16px, side padding 20px (18px at 360px).
- **Asymmetry:** prefer 7/5, 5/7, 8/4, 4/8 splits and overlapping columns over centered symmetric stacks. Every chapter should include at least one element that breaks the grid (cropped word, seal straddling, image overlapping a color block).
- **Z-layers:** `--z-base: 0`, `--z-overlap: 10`, `--z-sticky: 30`, `--z-cursor: 60`, `--z-nav: 80`, `--z-menu: 90`, `--z-modal: 100`, `--z-grain: 110` (pointer-events none), `--z-toast: 120`, `--z-intro: 130`.
- Use CSS Grid/Subgrid where supported; container queries for cards and booking summary.

### 7.2 Breakpoints

| Token | Min width | Layout behavior |
|---|---|---|
| `xs` | 360px | Minimum supported width; 4 cols, compact type, sticky mobile booking bar |
| `sm` | 480px | Larger phone; 2-up small stats/tags |
| `md` | 768px | 8-col tablet; hybrid layouts begin |
| `lg` | 1024px | Desktop pinning, horizontal lookbook, custom cursor activate (also requires fine pointer) |
| `xl` | 1280px | Full 12-col expression, overlapping compositions |
| `2xl` | 1600px | Content capped at 1680px; enlarge side fields/color blocks, not text beyond tokens |

Test at 360, 390, 430, 768, 1024, 1280, 1440, 1920, and 2560px widths. No horizontal overflow at any width.

### 7.3 Spacing Scale

4px base: `--space-1: 4px`, `2: 8px`, `3: 12px`, `4: 16px`, `5: 20px`, `6: 24px`, `8: 32px`, `10: 40px`, `12: 48px`, `16: 64px`, `20: 80px`, `24: 96px`, `32: 128px`, `40: 160px`, `48: 192px`, `60: 240px`. Section padding-block: `clamp(80px, 10vw, 176px)`; chapter intro spacing: 48–96px; component internal padding: 16/24/32/48px. Use tokens only; no random margins.

### 7.4 Shape, Radius, Border & Elevation Language

- **Shapes:** sharp editorial edges (`--radius-xs: 2px`) for cards, images, and inputs; **arches** (`--radius-arch: 999px 999px 0 0`) for signature portraits and Lookbook frames; **pills** (`--radius-pill: 999px`) for buttons, chips, time slots, and status; **circles** for seals, icon coins, avatars. Avoid default 16–24px rounded rectangles.
- **Borders:** 1px subtle hairlines for editorial dividers; 1.5px gold hairlines around arch portraits; 2px Ink or Cream borders on inputs/selectable cards; 3px focus ring with 3px offset.
- **Shadows:** colored and layered:
  - `--shadow-card-light: 0 2px 0 rgba(12,8,17,.06), 0 24px 60px -28px rgba(12,8,17,.35)`
  - `--shadow-card-dark: 0 30px 80px -30px rgba(0,0,0,.65)`
  - `--shadow-oxblood-glow: 0 32px 96px -36px rgba(122,20,38,.65)`
  - `--shadow-cobalt-glow: 0 32px 96px -36px rgba(34,60,163,.6)`
  - `--shadow-saffron-glow: 0 32px 96px -40px rgba(233,169,59,.55)`
  - Hover lift on cards: translateY(-6px) + shadow expansion over 320ms.
- **Depth order:** background ground → lacquer glow → color backplate → image/content → foreground type/sticker/seal → grain.

### 7.5 Section Rhythm & Chapter Anatomy

Every chapter follows a recognizable editorial skeleton (adapted per chapter, never identical layouts):

1. **Chapter marker:** comb rule + `(0X) — Chapter Name` in DM Mono + optional colored dot/chip.
2. **Poster header:** oversized Fraunces H2 with italic accent word + short AEO direct-answer intro.
3. **Signature composition:** one bold visual/interactive set piece (pinned craft stage, service ledger, horizontal lookbook, quote stage, etc.).
4. **Chapter CTA:** integrated action (text link or pill) leading to booking or next step.
5. **Transition:** hairline, ribbon tail, color block, or scroll-triggered color flood into the next chapter.

---

## 8. Motion & Interaction System

### 8.1 Motion Principles

- **Reveal, don’t bounce.** Use weighted curtains, clip-path masks, rolling lines, parallax drift, and smooth color floods. Bounce/spring easing only for tiny seal/press micro-feedback.
- **Scroll is a film strip, not a hostage.** Never hijack scroll speed, never lock the page without an escape, never delay access to content. Lenis smooth scroll is a subtle enhancement only on fine-pointer desktop and is disabled for reduced motion / touch.
- **Two max pinned moments** on the homepage (The Craft, Lookbook horizontal rail). Everything else uses normal document flow with viewport-triggered reveals.
- **Fast to read, slower to admire.** Reading content appears within 600ms of entering viewport; cinematic moments may take 900–1600ms only when they don’t block content or interaction.
- **Every motion is interruptible.** User input (scroll, click, Escape, hover out) takes priority over autoregressive animation. Clean up all GSAP timelines, ScrollTriggers, Lenis, listeners, and SplitText instances on unmount.

### 8.2 Motion Tokens

| Token | Value | Feel / use |
|---|---|---|
| `--dur-instant` | 120ms | Press, checkbox, color change |
| `--dur-fast` | 180ms | Hover, focus, small fades |
| `--dur-base` | 320ms | Cards, accordions (small), fields, step micro |
| `--dur-slow` | 420–640ms | Panels, reveals, accordion, modal |
| `--dur-cinematic` | 900ms | Hero line/ribbon choreography, page wipe |
| `--dur-overture` | 1600ms total | Opening Overture (once per session) |
| `--dur-marquee-slow` | 36s linear | Ticker band 1 |
| `--dur-marquee-fast` | 24s linear | Ticker band 2 |
| `--dur-seal` | 40s linear | Seal rotation |
| `--ease-out` (Swift) | `cubic-bezier(0.16, 1, 0.3, 1)` / GSAP `expo.out` | Entrances, reveals, hover exits |
| `--ease-in-out` (Curtain) | `cubic-bezier(0.76, 0, 0.24, 1)` / GSAP `power4.inOut` & `expo.inOut` | Curtains, wipes, page transitions |
| `--ease-soft` (Silk) | `cubic-bezier(0.33, 1, 0.68, 1)` / GSAP `power3.out` | Scrub easing, parallax |
| `--ease-spring` (Pop) | `cubic-bezier(0.34, 1.56, 0.64, 1)` / GSAP `back.out(1.4)` | Seal stamp, checkmark, small confirmation accents only |
| `--ease-linear` | `linear` | Marquees, seal rotation, continuous scrub |

**Stagger rules:** headline lines 60–80ms; headline words 18–30ms (short headlines only); lists 40–60ms; max ~8 items in a stagger; never split-animate long paragraphs. `SplitText` must revert on cleanup and never remove accessible text from the DOM for screen readers; apply `aria-hidden` to duplicated visual clones and keep an sr-only/plain original when needed.

### 8.3 Signature Choreographies

1. **Opening Overture (The Curtain).** Once per browser session (`sessionStorage: celusa:intro-seen`). Full-screen Ink stage with Oxblood lacquer glow; two heavy Porcelain/Oxblood curtain panels start almost closed, a Saffron comb line draws across center, `CELUSA` wordmark masks upward letter-by-letter in sync with a rotating seal; at ~1.1s curtains split via `clip-path`/translate revealing the already-rendered hero; total ≤1.6s. Any click/keypress skips. Not shown on `/book`, on reduced motion, or for bots/prerender; underlying HTML content is in the DOM from the start for SEO and LCP. Hero content itself becomes interactive as soon as the curtain begins lifting.
2. **Hero Entrance.** Image scales `1.06 → 1` over 1400ms `expo.out` (transformation only, image visible immediately). Ghost `CELUSA` outline slides up subtly; H1 lines reveal via clip-path/yPercent 100→0 with 80ms stagger; italic word “arriving.” draws an SVG Saffron underline; ribbon path draws over 1200ms and then floats gently (CSS transform, 8s loop, ±6px); lead and CTAs fade-up 24px with 70ms stagger; quick-book card rises 40px with small overshoot-free ease. Desktop pointer parallax: image +6px, ribbon +16px, headline -4px, lerped 0.08.
3. **Scroll Chapter Rail & Progress.** Fixed side rail (desktop) / top hairline (mobile) shows chapter markers `01–10` (with `04½` included in the Lookbook group; `07 The Sitting` highlighted as the Saffron booking stop), current chapter highlighted with Saffron dot + name; a vertical comb rule fills via `scaleY` scrub. Clicking navigates smoothly (Lenis or native smooth scroll, respecting reduced motion).
4. **Chapter Color Wipe.** At major ground changes (Ticker → Invitation, Ledger → Craft, Voices → Sitting, Sitting → Edit), incoming background color enters as a `clip-path` inset/arch sweep 640–800ms tied to scroll entering. Type and content clip-reveal after. Reduced motion: hard background change.
5. **The Ticker Marquee.** Two bands moving opposite directions; CSS keyframes on `translate3d`; duplicated content with second copy `aria-hidden="true"`; pauses on hover/focus-within and when offscreen (IntersectionObserver adds `animation-play-state: paused`); reduced motion renders a static left-aligned 2-line statement.
6. **Invitation Image & Type Reveal.** Headline words stagger with SplitText or CSS mask; images clip-reveal upward inside arch frames with inner image scale 1.12→1; color backplates slide 24px; overlapping seal rotates slowly; parallax drift ±24px on scroll only on desktop with motion allowed; body copy fades in 16px.
7. **Service Ledger Interaction.** Category tabs: clicking floods list panel background from the right with the category accent (600ms Curtain wipe), then old rows exit 8px/-fade and new rows stagger in 50ms; accent glow on left column changes to match. Row hover (desktop): row text shifts via letter-roll 180ms, 280×340 arch image preview follows cursor with `lerp 0.1` and slight rotate(-3deg→0) + clip reveal; background fills with accent color; index rolls. Row click/focus: expands via `grid-template-rows: 0fr → 1fr` or GSAP height auto 420ms, shows description, includes, price/duration and “Book this ritual”; icon rotates 90°. Keyboard: tablist arrow keys, rows as buttons/links, expanded content accessible. Mobile: accordion layout with inline image, 56px tap targets.
8. **The Craft Pinned Sequence.** Desktop (`≥1024px`, motion allowed): section pinned for `+=340%` scroll; 4 acts scrub with `scrub: 1`. Each act transition: stage ground crossfades/floods to the act color; giant act numeral rolls (yPercent -100→0 + old out); title and copy line-reveal; arch image swaps via vertical clip-path wipe + scale 1.08→1; ribbon gradient/rotation eases toward the act accent; comb progress ticks fill; a thin Saffron progress bar. Faint oversized word (`LISTEN / CUT / DETAIL / FINISH`) drifts horizontally behind media. On exit, unpins naturally into Lookbook. Tablet/mobile and reduced motion: no pinning — four stacked 100vw acts with their own ground colors, arch image, numeral, title, copy, and subtle reveal.
9. **Lookbook Horizontal Rail.** Desktop (`≥1024px`, motion allowed): chapter pinned, horizontal track translates from x=0 to end over ~`+=260%` scroll; cards are 30–34vw wide, alternating vertical offsets (`0` / `72px` / `24px`…), arch masks with 1.5px Saffron hairline and colored backplates. Hover: image scale 1.04, backplate shifts 12px, title letters roll, custom cursor expands to “View look”. Click opens Look modal via clip-path/shared-element reveal 420ms. Arrow buttons + keyboard focus scroll/focus cards; native horizontal drag optional. Mobile: native horizontal scroll-snap carousel (cards 78vw), hidden scrollbar, progress dots + “Swipe” hint. Reduced motion: 2-column grid.
10. **Before/After Slider (The Turn).** Accessible range-input overlay drives a `clip-path: inset(0 X% 0 0)` over the After image; handle is a circular Saffron coin with comb glyph on a Cream hairline; labels Before/After fade based on position; pointer drag with rAF; keyboard arrows/Home/End; hint animation nudges 12px once on first view (no looping); no inertial motion.
11. **Team Cards.** Portrait inside arch frame; backplate expands 12px on hover; image scale 1.03; specialty pills stagger 30ms; button turns Saffron. Clicking “Sit with {name}” flips/preselects that barber in booking via shared state and navigates to `/book` (page wipe transition).
12. **Voices Carousel.** Quote stage: on change, current quote lines exit with `yPercent -30 + blur(6px) + opacity 0` (360ms), new quote lines enter with mask reveal + 50ms stagger (560ms); giant quote mark rotates/tilts slightly; monogram circle color changes per slide; index `01 / 04` updates via odometer roll. Auto-advance every 7s only when in view, tab active, not hovered/focused, and motion allowed; pauses on interaction; prev/next buttons and swipe on mobile; aria-live polite announces slide changes only for manual navigation.
13. **Buttons, Links & Magnetic Pull.** Primary pill: arrow sits in a circular coin; on hover, coin rotates -45°→0 (arrow points ↗ rest → → on hover) and slides 2px, label letters roll up 2px, fill transitions 180ms, subtle magnetic pull 6–10px toward cursor on desktop fine pointer. Secondary: border draws/trails; text link underline is a 2px Saffron line growing left→right on hover/focus; active `scale(0.98)` 120ms. Touch: pressed color + scale feedback, no magnetic.
14. **Custom Cursor.** Fine pointer + no reduced motion only. Native cursor hidden on non-text surfaces; a 12px Saffron dot leads and a 36px Porcelain 1px ring trails (lerp 0.16). Over interactive elements ring expands to 64px Saffron fill with Ink label in DM Mono uppercase (`VIEW`, `BOOK`, `DRAG`, `OPEN`, `CLOSE`, `PLAY`); over text inputs native caret returns, ring fades; blend/difference not needed on colored grounds because dot/ring invert via `mix-blend-mode: exclusion` with fallback plain Saffron. Never hides keyboard focus. Touch/reduced motion: native cursor untouched.
15. **Menu Overlay.** Trigger from header Menu button. Three full-height panels slide down in 70ms stagger with `expo.inOut` 640ms: Oxblood (left ~36%), Emerald (middle ~32%), Cobalt (right ~32%), each with grain, giant ghost numbers, and hairlines. Left panel: numbered chapter links 01–06 and 08–10 in Fraunces 5vw (with the Saffron `Reserve your chair` row occupying 07), staggered rise 40ms, hover letter-roll + thumbnail previews in center panel’s arch frame; right panel: live open status, address, hours, socials, Reserve button, seal. Close button morphs Menu ×; Escape and backdrop click close; focus trap and inert background; body scroll locked; reduced motion = instant panel appearance with fade only.
16. **Route Transition (`/` ↔ `/book`).** On navigation, three vertical ribbons/panels in Oxblood, Saffron, Cobalt (or an arch color wipe) sweep across the viewport from bottom/right in 700ms `expo.inOut`, route changes at midpoint, new page content enters with a staggered hero reveal; shared booking CTA morphs via GSAP Flip if feasible. Focus moves to the new page’s H1/main (`tabIndex=-1`); scroll resets top. Reduced motion: instant navigation, no overlay.
17. **Booking Step Transitions.** Step content exits 20px opposite direction + fade 180ms; incoming step enters 28px + mask reveal 380ms `expo.out`; progress comb fills; left summary panel accent strip + active-row highlight update 220ms; price/duration numbers roll. On Confirm: button shows inline spinner ~500ms (simulated local save), then success stage: ribbon unfurls 900ms, seal stamps 420ms `back.out(1.4)`, Sitting Card rises + rotates -1.5°→0 with perforation/stagger details. Reduced motion: simple fade, no stamp/rotation.
18. **Micro-interactions.** Accordion plus rotates to ×/minus 240ms; live status dot pulses 2.4s subtle scale/opacity (static under reduced motion); chapter nav dot morphs; form field focus: 2px border thickens to 3px/ring + label color shift 180ms; checkbox draws check 220ms; toast slides up 12px 280ms with 5s auto-dismiss; “Back to top” arrow rises.

### 8.4 Motion Inventory & Fallbacks

| # | Interaction | Trigger | Duration / Easing | Reduced-motion behavior | Mobile behavior |
|---|---|---|---|---|---|
| 1 | Opening Overture | First load/session | 1600ms / Curtain | Skip entirely | Skip (slow networks/save-data); ≤900ms or skip |
| 2 | Hero entrance | Load after intro | 900–1400ms / expo.out | Static final frame | Simplified fades, no parallax |
| 3 | Scroll rail/progress | Scroll | Scrub / linear | Static indicator updates | Top hairline progress only |
| 4 | Chapter color wipe | Section enter | 640–800ms / Curtain | Instant color swap | Instant or 200ms fade |
| 5 | Marquees | Continuous CSS | 24s/36s linear | Static wrapped lines | Static or slower; pause offscreen |
| 6 | Ledger flood + preview | Hover/focus/click/tab | 180–600ms | Instant panel swap + fade | Accordion, no cursor preview |
| 7 | Craft pinned scrub | Scroll | Scrub 1 | Static stacked acts | Stacked acts, no pin |
| 8 | Lookbook horizontal | Scroll | Scrub 1 | 2-col grid | Native snap carousel |
| 9 | Before/After slider | Drag/keys | Direct manipulation | Same (user-driven) | Touch drag + keys |
| 10 | Team hover | Hover/focus | 320–480ms / expo.out | Color/underline only | Always-visible details |
| 11 | Voices carousel | Auto/manual | 560ms / expo.out | Manual only, simple fade | Swipe + buttons |
| 12 | Magnetic buttons/cursor | Pointer | 180ms | Native cursor, no magnetic | No magnetic |
| 13 | Menu overlay | Click/Menu key | 640ms panels + 40ms links | Instant/fade | Single-column stacked panels |
| 14 | Route wipe | Route change | 700ms / expo.inOut | Instant route change | Instant/fade |
| 15 | Booking steps + success | User action | 180–900ms | Fade only, no stamp rotation | Same, reduced distances |
| 16 | Accordion/forms/toast | User action | 180–360ms | Instant state change | Same |

### 8.5 Reduced Motion & Accessibility Rules

- Wrap non-essential animation logic in `gsap.matchMedia('(prefers-reduced-motion: reduce)')` or CSS media queries; under reduced motion render final states immediately and keep all content visible.
- Never hide content by default in CSS/HTML and rely on JS to reveal it for crawlers; use `.js` class added early or animate only from a visible base with `gsap.from()` after verifying no-JS fallback shows content. Prerendered HTML must contain readable content.
- All scrub/pinning disabled under reduced motion; Lenis disabled; custom cursor native; marquees static; autoplay disabled; Overture skipped.
- Avoid rapid flashes (>3 Hz), large-area zooming, strong parallax, and motion behind text; respect `prefers-reduced-transparency` by removing backdrop blur layers in favor of solid Ink/Oxblood surfaces.
- Pause controls: hero film has visible Pause/Play; marquees pause on hover/focus; Voices pauses on hover/focus and has manual buttons; no auto-advancing essential content.

### 8.6 Performance Guardrails for Motion

- Animate only `transform`, `opacity`, `clip-path`, `filter` (sparingly). Never animate `width`, `height`, `top`, `left` (use grid-rows/FLIP where needed).
- Use `will-change` only on actively animating hero/scrub elements; remove after. Limit simultaneous GSAP tweens; batch DOM reads/writes. `ScrollTrigger.config({ ignoreMobileResize: true })`; call `ScrollTrigger.refresh()` after fonts/images load.
- One rAF loop for cursor/pointer lerp; passive scroll/touch listeners; clean up on unmount.
- Disable film autoplay on `Save-Data`, slow connections (`navigator.connection.effectiveType` 2g/3g), mobile (<1024px) and reduced motion — show the poster still with a Play button overlay.

---

## 9. Experience Architecture

### 9.1 Sitemap & Routes

| Route | Purpose | Rendering | Indexable |
|---|---|---|---|
| `/` | The complete long-scroll brand experience: Hero, Ticker, Invitation, Service Ledger, Craft, Lookbook + Turn, Masters of the Chair, Voices, Sitting CTA, Grooming Edit, Good to Know (FAQ), Find the House/Footer. | Pre-rendered static HTML + hydrated React | Yes |
| `/book` | Standalone “The Sitting” booking experience (4 acts + success + My sittings). Deep-linkable; opened by all booking CTAs. | Pre-rendered static HTML + hydrated React | Yes (canonical `/book`) |
| `/404.html` (and SPA fallback) | “This chair is empty.” | Static | No |

**Navigation model:** primary CTAs navigate to `/book` (with optional query state like `?service=skin-fade&barber=amara` or equivalent client state; must degrade gracefully to the full flow if params are missing/invalid). Chapter links use in-page anchors (`#ledger`, `#craft`, `#lookbook`, `#house`, `#voices`, `#edit`, `#faq`, `#visit`). Full-screen menu provides chapter access + booking + contact. “My sittings” lives on `/book` (and accessible from menu/footer). No other pages in v1; privacy/terms open as polished modals with real English copy.

### 9.2 Homepage Chapter Blueprint

> Exact copy lives in Section 11. All content is data-driven where factual.

#### 00 — The Curtain + Hero (Ink/Oxblood)
- **Ground:** Ink with Oxblood lacquer radial glow, film grain, full-bleed hero film/poster (`IMG-01`/`VID-01`) with Ink gradient on left/bottom.
- **Nav (fixed):** Left wordmark; center chapter links (desktop, `01 The Invitation`, `02 Service Ledger`, `03 The Craft`, `04 Lookbook`, `05 The Barbers` — shortened labels allowed; actual anchors to sections); right live open-status pill + “Reserve your chair” Saffron pill + Menu icon button. On scroll past 80px, nav condenses into Ink 82% lacquered bar with backdrop blur (solid Ink under reduced transparency) and gold hairline; hides on scroll down, reveals on scroll up (desktop & mobile), always accessible by focusing.
- **Composition (desktop):** 100svh, min-height 720px. Left 52%: eyebrow (`CELUSA · GROOMING ATELIER · CITY`) → H1 `The art of / arriving.` (Saffron italic second line) → lead → CTA row (“Reserve your chair” primary, “Enter the house” secondary underlined with arrow) → micro trust line (data: appointment-only / walk-ins per policy, e.g., “By appointment · {city}”). Behind lower hero: giant outlined `CELUSA` wordmark cropped across full width at 20vw, opacity 0.22, mix-blend overlay. Celusa Ribbon weaves from left of H1, loops behind the subject, exits bottom-right with sheen. Right side vertical mono label `CUT · COLOUR · CHARACTER` rotated 90°. Bottom-left scroll cue “Scroll to enter” + animated comb line. Bottom-right **Quick-Book Card** (desktop only; hidden on mobile where primary CTA + sticky bar suffice): Ink 72% glass-free lacquer panel with Saffron hairline, arch corner notch, label “THE NEXT AVAILABLE CHAIR”, computed next available day/time (from hours + local sittings), small barber/service hint, pill button “Choose a ritual” → `/book`. Film pause/play control sits bottom-right above card or near vertical label, 44px, always visible.
- **Mobile:** full-bleed poster (no video autoplay), gradient darker at bottom; top nav compact wordmark + “Reserve” pill + Menu icon; H1 bottom-aligned above lead; CTA row stacked full-width primary + text link; giant `CELUSA` ghost behind; ribbon simplified; no Quick-Book Card; sticky bottom booking bar appears after hero (Ink 92% lacquer, live status + “Reserve your chair”, safe-area inset).

#### The Ticker (Saffron)
- Two bands: Band A (Saffron ground, Ink Fraunces italic 2.2–3rem): `Precision cuts ✦ Sculpted beards ✦ Colour with character ✦ Hot-towel rituals ✦ Your chair awaits` moving left 36s. Band B (Ink ground, Saffron/Coral DM Mono uppercase 12–14px): `CELUSA GROOMING ATELIER — THE ART OF ARRIVING — BOOK YOUR CHAIR — WALK OUT DIFFERENT` moving right 24s, height 48–56px. Top/bottom comb hairlines. Pauses on hover/focus; reduced motion static.

#### 01 — The Invitation (Porcelain)
- **Layout:** chapter marker `(01) — The Invitation`; 7/5 split. Left: H2 `Not just a haircut. / A small ceremony.` (Oxblood with Emerald or Cobalt italic “ceremony”), lead, body with drop cap, three principle rows (`01 Listen first.` / `02 Cut with intention.` / `03 Finish like it’s opening night.`) each with accent dot + hairline. Right: overlapping image stack — tall arch `IMG-03 Interior Detail` with Cobalt backplate offset top-right; landscape `IMG-02 Interior Wide` overlapping lower-left with Oxblood block behind; rotating Seal straddling bottom-left corner; a Saffron rectangle tab reading `THE HOUSE · {NEIGHBORHOOD}` (neighborhood injected from verified business facts; omit the tab if no neighborhood is supplied). Small Coral circle and Emerald bar as compositional blocks. Colored soft shadows.
- **Mobile:** copy first, then image collage stacked (arch image 80vw, wide image overlapping below), seal top-right of collage.
- **Motion:** word/line reveals; image clip reveals; parallax; seal rotation; backplate drift.

#### 02 — The Service Ledger (Ink)
- **Header:** `(02) — The Service Ledger`; H2 `Choose your ritual.` (Porcelain with Saffron italic on second word maybe); intro direct-answer paragraph; category tabs (pill segmented list) `Hair`, `Beard & Shave`, `Colour & Treatments`, `The Full Ritual`, each with accent dot and count. Tabs use ARIA tablist; active pill = accent fill + contrasting text.
- **Main:** 4/8 split. Left column (sticky desktop): active category name in Fraunces 4rem, category description, large category numeral/color tile, small note + “Not sure what you need? Book a consultation” link. Right column: service rows list (2–4 services per category, 12 total max). Row anatomy: `01` mono index; service name Fraunces `--type-h4`; short one-line descriptor; right meta `duration · from price` in DM Mono; plus/expand icon. Active row expands: 2-column inner content — long description + “What’s included” list on left, price/duration + primary small button “Book this ritual” + note “Price may vary by hair length and density” (if true from data) on right. Row background fills with category accent (Hair=Oxblood, Beard=Emerald, Colour=Cobalt, Full Ritual=Saffron with Ink text). Hover preview image follows cursor (desktop) in arch frame with Saffron hairline, mapped from existing assets.
- **Mobile:** sticky horizontal category pills scrollable, left description collapses above list, rows are accordions with image, large tap areas, CTA button full width.
- **Footer strip:** “Every ritual begins with a consultation.” + CTA “Reserve your chair”.

#### 03 — The Craft (Oxblood → Emerald → Cobalt → Saffron)
- Pinned 4-act stage as specified in 8.3 #8. Header overlay at stage top-left: `(03) — The Craft` + H2 `Four acts. One transformation.` Intro available in PRM/mobile top of section: “A Celusa sitting is choreographed, not rushed. Here is what happens between the door and the mirror.”
- Each act: giant numeral `01–04`, act title (Fraunces 3.5–4.5rem), 2-sentence body, meta line with DM Mono (`5–10 minutes · Included with every sitting`), a small list of 3 detail words. Right 55%: arch media frame (4:5) with photo (`IMG-04`–`IMG-07`), colored backplate, ghost vertical word (`LISTEN`, `CUT`, `DETAIL`, `FINISH`) behind, ribbon crossing the seam. Act 4 Saffron ground uses Ink text, Oxblood numeral, Coral/rose accents. Comb progress `01 / 04` bottom-left.
- Mobile: stacked four full-bleed color acts; each: act label + numeral, arch image, title, body, meta; no ghost scroll; motion fade only.

#### 04 — The Lookbook (Porcelain)
- **Header:** `(04) — The Lookbook`; H2 `Find your next signature.`; intro direct answer; progress counter `01 / 06` and comb rail.
- **Rail:** 6 large Look cards (`IMG-08`–`IMG-13`) with arch mask + colored backplate unique per look (Oxblood, Cobalt, Emerald, Saffron, Coral, Rose), look number `01`, look title overlay/underneath in Fraunces, one-line description, “Book this look” text link. Cards have slight rotation alternating -1.2° / 1° and vertical offsets. Hover: scale image, shift backplate, roll title, cursor “VIEW”. Clicking opens **Look Modal** (archive sheet): large image left, right text: look name, description, `Ask for this look` note (“Show this to your barber — together you’ll adapt it to your hair and face shape.”), recommended ritual link loaded from `look.serviceIds`, primary CTA “Book this look” (mapped service preselected), close button. Modal transition clip/scale; focus trap; Escape closes; returns focus to card.
- **04½ — The Turn (Ink full-bleed band):** `(04½) — The Turn`; H3 `Same person. Different chapter.` + side copy “Drag the comb to see what one sitting can change — then come find your own next chapter.” Center: Before/After slider (4:5 or 1:1, max 620px wide) with `IMG-14`/`IMG-15`, labels `Before` / `After Celusa`, Saffron comb handle, small counter hint, CTA below “Book your turn”. Decorative Coral/Saffron quote on right: “The best compliment isn’t ‘nice haircut.’ It’s ‘you look like yourself.’”
- **Mobile:** header then native snap rail (cards 78vw), counter/dots below, Look modal becomes bottom sheet/full-screen sheet; The Turn stacked title/copy/slider/CTA.

#### 05 — Masters of the Chair (Emerald)
- **Header:** `(05) — Masters of the Chair`; H2 `The hands behind the house.`; intro.
- **Lineup:** 3–4 Barber cards in asymmetric row (if 3: 3 equal columns with alternating top offsets 0 / 56px / 16px; if 4: 4 columns with subtle offsets). Each card: arch portrait (`IMG-16…`) on colored backplate (Oxblood/Saffron/Cobalt/Coral), gold hairline border, index `01`, name Fraunces, role/ specialty in DM Mono Saffron, 1–2 sentence bio Porcelain, 2 specialty pills, text/pill CTA `Sit with {firstName}` → `/book?barber=…`. Hover desktop: image scale, backplate expands, pill fills Saffron. Real staff only.
- Below cards: full-width pull line in Fraunces italic `No rushing. No upselling. Just good work, done properly.` with a Saffron comb rule and small seal.
- **Mobile:** horizontal snap carousel (cards 82vw) or vertical stacked cards; keep all info visible without hover.

#### 06 — The Voices (Cobalt)
- **Header:** `(06) — The Voices`; H2 `What leaves the chair.`; intro one line.
- **Stage:** centered-left asymmetric quote layout. Huge Saffron/Coral `“` glyph (Fraunces, 18vw) cropped top-left; quote in Fraunces Italic `--type-quote` Porcelain; beneath: monogram seal in accent color with author initials, author name Archivo 600, service + visit meta DM Mono; right side vertical index `01 — 04` with comb ticks, prev/next 52px circular buttons (Porcelain hairline, hover Saffron fill Ink arrow), “Pause” state for auto-advance accessible label. Decorative Celusa Ribbon curl bottom-right and ghost word `WORDS` outline. Slides limited to 3–5 real testimonials. Auto-advance 7s (pause on hover/focus/hidden tab/reduced motion). Background Cobalt with Saffron/Coral lacquer glows.
- **Mobile:** quote left-aligned 1.75rem, controls below, monogram + author row; swipe gesture and previous/next buttons.

#### 07 — The Sitting CTA (Saffron)
- Full-bleed Saffron chapter, height auto-padded. Left 7 cols: `(07) — The Sitting`; H2 `Your chair is waiting.` in Ink with Oxblood italic “waiting.”; subcopy; CTA row: primary Oxblood pill with Porcelain text “Reserve your chair” + Ink arrow coin, secondary Ink underlined “See the Service Ledger”; micro line `Saved on this device · No account needed · About 90 seconds`. Right 5 cols: playful composition — tilted Sitting Card preview overlapping a Oxblood circle, Emerald ribbon loop, Cobalt arch cutout, spinning seal; a “Next available” mini ticket computed from real data. Use Celusa Ribbon weaving through giant outlined `CELUSA` cropped at bottom. On mobile, visual stacks below CTA and reduces scale.

#### 08 — The Grooming Edit (Porcelain)
- **Layout:** `(08) — The Grooming Edit`; H2 `Notes from the house.`; intro. 3 editorial note cards in 3 columns (stack on mobile), each with a saturated color top block (Oxblood, Emerald, Cobalt) containing a big number `01/02/03` and a custom line icon; note title in Fraunces; full note text (70–90 words) visible (not hidden); bottom meta label `House note · Grooming` in DM Mono. Cards use a Porcelain-50 surface, sharp 2px edges, Saffron hairline on hover, hover lift 6px + colored shadow; cards stagger-reveal on scroll. Mobile: 1-column stack, full-width cards.
- **AEO:** each note is a self-contained, quotable answer block with a question-style title and a direct first sentence.

#### 09 — Good to Know / FAQ (Porcelain-50)
- **Layout:** two-column. Left column sticky on desktop: `(09) — Good to know`; H2 `Questions, answered.`; intro line; contact mini-card (`Still curious? Call {phone}` / `Message us on WhatsApp` when supplied) in a Cobalt block with Porcelain text, Saffron link, and small seal. Right column: FAQ accordion of 7 items. Each item: number in DM Mono with an accent color (cycling Oxblood → Emerald → Cobalt), question in Fraunces `--type-h4`, circular plus/minus icon, comb-hairline divider, expanded answer in Archivo body. One item open at a time; first item open by default; height animation 360ms via GSAP/grid rows; all answers are present in the HTML for crawlers and the `FAQPage` JSON-LD matches the visible copy exactly.
- **Mobile:** headline block and intro first, accordion second, contact card below; no sticky behavior.

#### 10 — Find the House + Footer (Ink)
- **Visit block:** `(10) — Find the House`; H2 `Find the house.`; 5/3/4 columns: (left) address in large Fraunces + neighbourhood + “Get directions ↗” Saffron link + embedded map panel 340px tall with custom duotone treatment (Ink/cream/oxblood overlay, Saffron custom pin + seal, no default Google chrome; accessible title/iframe), (middle) Hours table rows Mon–Sun with today highlighted Saffron + live open/closed status; note about last booking; (right) contact block: phone, email, Instagram, TikTok, WhatsApp if available; “Reserve your chair” Saffron pill; small `Private events & press` only if real contact exists.
- **Finale:** top comb rule; massive interactive wordmark `CELUSA` spanning full width (Fraunces 21vw, outline Porcelain 35%); hover/focus per-letter color fill using a fixed palette assignment — C Oxblood, E Coral, L Saffron, U Emerald, S Saffron, A Cobalt; Celusa Ribbon weaves through letters; tagline `The art of arriving.` italic Saffron centered/right; bottom bar: `© {year} Celusa. All rights reserved.` · `Privacy` · `Terms` · `Back to top ↑`; footer background Ink with subtle Oxblood/Cobalt glows and grain; a thin tri-color block strip (Oxblood/Emerald/Cobalt) sits at the very top of the footer as the bow on the jewel box.
- **Privacy/Terms modals:** Porcelain sheet, Fraunces title, readable English text (local-only data explanation, no cookies/trackers, contact).
- **Mobile:** columns stack: address + map, hours, contact, CTA; wordmark 22vw; legal links wrap.

### 9.3 Global Navigation & Full-Screen Menu

- Header variants: `overlay` (transparent over hero, switches to solid compact on scroll), `solid` (other chapters/booking), `booking` (simplified: wordmark, “Back to the house”, “My sittings (n)”).
- Full-screen menu per 8.3 #15; links: 01 The Invitation (`#invitation`), 02 The Service Ledger (`#ledger`), 03 The Craft (`#craft`), 04 The Lookbook (`#lookbook`), 05 Masters of the Chair (`#barbers`), 06 The Voices (`#voices`), 08 The Grooming Edit (`#edit`), 09 Good to know (`#faq`), 10 Find the house (`#visit`), plus `Reserve your chair` primary and `My sittings`.
- Hover preview images for menu links (existing supplied photos only): Invitation→IMG-02, Service Ledger→IMG-05, Craft→IMG-07, Lookbook→IMG-09, Masters→IMG-16, Voices→IMG-04, Grooming Edit→IMG-20, Good to know→IMG-03, Find the house→IMG-02. Center panel arch frame crossfades 280ms.
- Keyboard: focus trap, Escape closes, links tabbable in visual order, focus returns to menu button; background `inert`; `aria-expanded` on trigger; scroll lock.

### 9.4 Booking Experience — `/book` (“The Sitting”)

**Flow:** 4 acts + review + success. Deep-link params (`?service=…&barber=…`) preselect valid choices; invalid values ignored.

**Layout (desktop ≥1024px):** 2 columns. Left 38% sticky summary panel (Ink → Oxblood lacquer glow, grain, arch cutout + ribbon bottom): top back link, label `THE SITTING`, wordmark mini, H1/H2 `Reserve your chair.` (Fraunces 4rem), live summary rows: Ritual(s) (names + durations), Artist (portrait thumb or monogram + name / First available), Day & hour, Total duration + total price (DM Mono, large Saffron). If empty: summary shows poetic helper “Your ritual will appear here.” plus small line illustration/ribbon; progress strip with 4 acts (`01 Ritual`, `02 Artist`, `03 Hour`, `04 Details`) filling via comb ticks; accent strip color changes per step (Oxblood, Emerald, Cobalt, Saffron); privacy microcopy bottom “Saved on this device only. Nothing is sent to Celusa.” Right 62% scrollable content on Porcelain with subtle paper grain; top row: step counter `ACT 01 / 04`, `My sittings (n)` button; content max-width 880px; bottom sticky action bar (within right column): Back (text button) + Continue/Confirm primary; on mobile the sticky bar is bottom-docked full-width with safe-area inset.

**Act 1 — Choose your ritual:** heading `Choose your ritual.` + lead. Category pills (All / Hair / Beard & Shave / Colour & Treatments / The Full Ritual). Selectable service cards in editorial list (2-column on xl, 1-col below; row style): radio indicator custom circle, name Fraunces, 2-line description, meta DM Mono duration + price, category color left border. Selecting marks check, fills with accent tint (no full flood to keep readable), updates summary. Below list: “Make it a full ritual” add-ons group (checkbox tiles: e.g., hot towel, beard line-up, gloss — only from data, with price/duration); total updates. Validation: primary service required to continue; add-ons optional. Info note about price varying for colour/length if flagged in data.
**Act 2 — Choose your artist:** heading `Choose your artist.`; lead “Every chair has its own signature.” Grid of selectable cards: `First available` card with seal/monogram + copy “Trust the house. We’ll match you with the right hands.” + specialty note; then eligible barber cards (portrait, name, role, specialty pills, tiny next-available hint from local availability data). Radio behavior single-select; selected card gets Saffron 3px border + check seal; summary updates. If preselect param exists, preselected. 
**Act 3 — Choose your hour:** heading `Choose your hour.`; lead with timezone. Layout 5/7: left calendar card (month header with prev/next accessible buttons, weekday header DM Mono, 6×7 grid of day buttons, disabled past/closed/full dates with clear styling + tooltip/aria-label, selected day Saffron fill Ink text, today outlined dot; available window from data: e.g., 60 days; month navigation only within window); right time-slot area: date heading in Fraunces + availability summary + grouped slot pills by Morning / Afternoon / Evening (selectable, disabled if unavailable; each pill ≥48px tall, DM Mono time). If day closed/full: crafted empty state with nearest available date shortcut. Rules: slots computed from opening hours JSON, service total duration, barber hours, existing local sittings for that barber/date (and “First available” avoids any barber conflict); no past times for today; buffer/last-sitting rule from data. Legend: Available / Selected / Unavailable. On select, summary updates and Continue enabled.
**Act 4 — Your details & one last look:** heading `Your details.`; lead “So we know whose chair to warm.” Form fields: Full name (required, autocomplete name), Email (required, autocomplete email, type email), Phone (optional/required per data, autocomplete tel), Notes for your barber (optional textarea, helper copy), consent checkbox (required): “Save this sitting on this device. I understand Celusa is a portfolio experience and my details are not sent anywhere.” Then “One last look.” review card (Sitting Card preview) showing all choices with small Edit links returning to steps; price total; Confirm CTA `Confirm my sitting`. Inline validation on blur + submit; error summary with focus management; no disabled submit trap (keep enabled, validate on click). Double-submit guarded.
**Success state:** replace right column content + summary shows completed card; heading `Your chair awaits.`; subcopy “Your sitting is saved on this device. Keep your reference below — it lives in this browser only.”; Sitting Card ticket with booking reference (`CLS-XXXXXX` generated from safe alphabet), service(s), barber, date/time, duration, total, name, notched edges, color bands, perforation comb, stamped seal (animation). Actions: primary “Add to calendar” (downloads real `.ics` generated client-side with correct timezone/date), secondary “Book another sitting”, tertiary “View my sittings”. Add note: “Payment is taken at the house.” only if verified by data; otherwise “No payment is collected online.” (if true). Confetti-free.
**My sittings:** opens side sheet/modal (right drawer 520px on desktop, full-screen sheet mobile) on Porcelain: title `My sittings.`, copy “Saved in this browser only.”; list of Sitting Cards (upcoming first, past collapsed under “Earlier”); each has Cancel/“Release chair” button (not for past) opening confirm dialog: title `Release this chair?`, body “This removes the sitting from this device. You can always book again.”, actions `Keep sitting` (default) / `Release chair` (Coral/destructive). Footer: `Clear all local data` (confirm), link `How local storage works` (opens privacy modal section). Empty state: arched comb illustration + `No sittings saved yet.` + “Your chair is still warm. Choose a ritual and we’ll keep it here for you.” + CTA “Choose a ritual”. 
**Local data resilience:** read/write through storage module; if storage blocked/unavailable, show persistent inline notice at top: `This browser isn’t allowing local storage, so sittings can’t be saved. You can still explore the menu.` and disable confirm with explanation. If the stored JSON is corrupt or uses an unknown version, reset it safely to an empty state and show a subtle notice: “We refreshed your local sittings.” Use the `storage` event to sync multiple tabs and revalidate the selected slot on confirm; if a conflict occurs, return to Act 3 with a specific inline error on the slot. No network requests contain personal data.

**Mobile `/book`:** no sticky summary side panel; top compact brand row + `My sittings (n)`; live summary becomes collapsible “The Sitting” bar under header showing `{count} ritual(s) · {total}` + chevron to open full summary sheet; 4-step progress comb; content full width 20px padding; action bar docked bottom (Back + Continue/Confirm, min 52px height, safe-area). Success ticket full width, actions stacked primary first.

### 9.5 System States & Secondary Screens

- **404 (`404.html`):** Ink ground with Oxblood glow, giant outlined `404` or tilted empty chair arch illustration built from shapes/ribbon; H1 `This chair is empty.`; copy; CTAs `Back to the house` + `Reserve your chair`; same header/footer; indexability noindex.
- **Loading states:** button inline spinner (Saffron/Cream arc, 700ms) during local save; skeleton not needed for static content; images have dominant-color background (Porcelain-200 on light / Ink-800 on dark) to avoid flashes, but final assets are required — no placeholder boxes shipped.
- **Toasts:** bottom-center desktop / above mobile sticky bar; Ink surface, Porcelain text, Saffron border-left, check icon; examples: `Sitting saved.`, `Sitting released.`, `Copied to clipboard.` (for phone/address), `Calendar file downloaded.`.
- **Modals/sheets:** Look detail, Privacy, Terms, Cancel confirm, My sittings drawer. Scroll lock, focus trap, Escape, restore focus, backdrop Ink 70% + subtle blur (solid under reduced transparency); enter 320ms.
- **Hover/focus/active/disabled** states defined per component; never remove focus ring; `cursor: pointer` on interactive.
- **No-JS / crawler fallback:** pre-rendered full HTML content is visible; navigation links work. Because booking requires JavaScript, `/book` includes a styled `<noscript>` message: “Booking needs JavaScript. Call {phone} or email {email} and we’ll save your chair.” Content remains readable; no blank page.

---

## 10. Component Library

### 10.1 Buttons, Links & Tags

| Component | Anatomy & Specs | States |
|---|---|---|
| **Button / Primary** | Pill (height 56px desktop / 52px mobile, padding 8px 10px 8px 28px), Archivo 600 15px, label + trailing 40px circular arrow coin (Ink coin, Saffron arrow ↗/→). Variants: `saffron` (Saffron fill, Ink text; default on dark/porcelain), `oxblood` (Oxblood fill, Porcelain text, Saffron coin; on Saffron/light), `porcelain` (Porcelain fill, Ink text; on oxblood/cobalt). No heavy gradient on button. | Hover: fill +1 step, arrow coin rotates -45°→0 & nudges 2px, magnetic up to 8px; Active: scale .98; Focus-visible: 3px ring + 3px offset; Disabled: 45% opacity, no pointer/magnetic, cursor not-allowed; Loading: label `Saving…` + 18px spinner, height locked. |
| **Button / Secondary** | Transparent pill, 1.5px border (`currentColor` at 60%), same height, no arrow coin (arrow inline). | Hover: border 100%, background text-color 8%, arrow translates 4px; Focus ring; Disabled. |
| **Button / Icon** | 48–52px circle (44px minimum on mobile), 1.5px SVG icon, aria-label required. Variants: dark outline, light outline, Saffron fill. | Hover: fill Saffron/Ink, icon rotates (menu lines → ×); Focus ring; disabled. |
| **Text Link** | Archivo 600 15px, inline-flex with 16px arrow ↗/→, underline 2px Saffron (or Oxblood on light) offset 5px, animated left→right on hover/focus; letter-roll optional on menus only. | Hover/focus: underline grows, arrow moves 3px; active; visited stays brand color (no purple). |
| **Pill / Tag / Chip** | Pill height 32–36px, padding 12–16px, DM Mono 500 11–12px uppercase tracked or Archivo 13px; 1px border 35% + 8% tint; optional colored dot. | Static or selectable (category/tab); selected flips to accent fill + contrasting text; focus ring. |
| **Seal / Stamp** | Circular SVG text ring + monogram, sizes 88 / 132 / 180px; rotates 40s linear; optional stamp animation. | Static rotation; pauses if offscreen/reduced motion. |
| **Chapter Marker** | Comb rule 40px + DM Mono label `(0X) — Name` + optional accent dot; can animate rule draw. | Static. |

### 10.2 Cards, Media & Content Blocks

- **MediaFrame:** wrapper with variants `arch` (top-radius 999px, 1.5px Saffron/gold hairline or none, overflow hidden), `editorial` (2px radius, sharp), `circle`; optional colored backplate offset 12–20px (specified per chapter); image with `object-fit: cover`, explicit width/height, `sizes`; hover scale ≤1.04; inner shadow/vignette allowed only as CSS overlay for text contrast.
- **ServiceRow:** described in 9.2/8.3. Desktop row min-height 104px (collapsed); active content padding 28px 0 32px; hover/active fill accent. Keyboard focusable header; expanded region `aria-controls`; inner CTA stops propagation appropriately.
- **LookCard:** width clamp(300px, 31vw, 460px), image aspect 4/5 inside arch frame, backplate colored rectangle extended 14px right/bottom, index chip, title, one-liner, `Book this look` link; hover states; entire card clickable with `<button>`/link semantics and nested link handled via single card button opening modal.
- **LookModal:** max-width 1120px, Porcelain-50 surface, split 55/45; image left full-bleed arch-cornered; content right with close icon button (48px) top-right; description, “Ask for this look” callout in Saffron tint block, CTA; depth 40px backdrop blur+Ink 72%; 2px edge.
- **BeforeAfterSlider:** container max-width 620px, aspect 4/5 (or 1/1), after image clipped via inset; handle 48px Saffron circle with Ink comb icon + vertical Cream line; labels pills `Before` (Cream on Ink 60%) / `After Celusa` (Ink on Saffron); accessible `<input type="range">` styled transparent over image with `aria-label="Reveal the after photo"` and `aria-valuetext`; focus ring around container; hint pill “Drag to reveal” disappears after first interaction.
- **BarberCard:** arch portrait 3/4, backplate color, index, name, role, bio, two specialty pills, CTA; widths ~360–420px; hover; focus-within reveals same states.
- **TestimonialStage:** described in 9.2/8.3; quote max-width 980px; controls 52px; dots/ticks index; min-height reserved across slides to prevent CLS (use CSS grid stacking or fixed min-height per breakpoint).
- **NoteCard (Grooming Edit):** Porcelain-50 surface, 2px edge, top color panel 160px with big index Fraunces 5rem + custom icon Saffron/Cream, title, body, bottom comb hairline; hover lift 6px + colored shadow.
- **SittingCard / Ticket:** Porcelain-50 or Saffron-200 paper surface; 2px Ink edge; notched side circles via CSS mask/radial gradients (accessible fallback square edges); top color band with wordmark + label `THE SITTING`; service name Fraunces; grid of DM Mono data (artist, date, time, duration, total, reference); decorative barcode-like comb bars built from SVG (not a fake QR); perforation dashed comb rule; stamp seal overlay in success state. In My Sittings, compact horizontal version on desktop.

### 10.3 Forms & Booking Components

- **Field:** visible label above (Archivo 600 14px Ink), optional helper below in Ink 72%, input height 56px, Porcelain-50 surface, 2px `rgba(12,8,17,.20)` border, 2px radius, 16px text (prevents iOS zoom), padding 14px 16px; no placeholder-only labels; placeholder examples are optional helper hints only (`e.g., a soft taper on the sides`) and never replace labels. Focus: 2px Cobalt border + 3px Cobalt outline with 2px offset. Error: Oxblood-700 2px border + Coral-500 error icon + Oxblood-700 error text below the field (passes contrast on Porcelain) with `aria-describedby` and `aria-invalid="true"`. Disabled: Porcelain-300 background, 55% Ink text. Textarea min-height 128px, resize vertical. Checkbox: 24px custom square with 2px Ink border; checked uses Oxblood-700 fill + Porcelain check; label Archivo 400 15px; embedded Privacy link opens the Privacy modal.
- **CategoryPills / Tabs:** horizontal scrollable on mobile with edge fade; pill height 44px; active accent; roving tabindex if tablist; arrow keys; optional count badge.
- **ServiceOptionCard:** selectable row/card with radio semantics; collapsed 100–120px tall, 2-line description max; selected state uses a 2px accent border, 8% accent tint, and a filled custom radio check; price/duration in DM Mono; visible focus ring; label wraps both text and metadata.
- **BarberOptionCard:** selectable card ~260px wide, arch portrait 4/5, name, role, specialty pills, and a dynamic next-available hint; selected state uses a 3px Saffron border + corner check badge. The “First available” variant uses a Porcelain-200 surface with the Celusa Seal monogram instead of a portrait.
- **Calendar:** month grid, 7 cols, day buttons 44px+ (circular or 2px rounded squares), weekday DM Mono 11px uppercase, month title Fraunces 2rem; states: available (Ink text, hover Oxblood-700 fill Porcelain text), selected (Saffron fill Ink text with 2px Ink outline), today (2px Ink/Cobalt outline + dot), unavailable (Porcelain-200 surface, 55% Ink text, `aria-disabled="true"`, cursor not-allowed). Keyboard arrow-key navigation within the grid (roving tabindex), PageUp/PageDown change month, Home/End jump to week edges; month changes announced via `aria-live="polite"`.
- **TimeSlot:** pill min-width 96px, height 48px, DM Mono 15px; states: available (Porcelain-50 surface, 1.5px Ink/20% border, hover Oxblood-700 border + fill), selected (Saffron fill, Ink text, 2px Ink border — consistent across all booking steps), unavailable (Porcelain-200 surface, 55% Ink text, `aria-disabled="true"`), grouped under Morning / Afternoon / Evening labels with comb rules.
- **StepProgress:** 4 items with number + label + comb line fill; current step Saffron or accent; completed Oxblood/Emerald with check; on mobile compact “Act 02 / 04” + segmented comb bar + step name.
- **SummaryPanel:** described in 9.4; rows label DM Mono uppercase + value Archivo; totals Saffron Fraunces/DM Mono; inline edit links.
- **Drawer / Sheet / Modal:** consistent radii (2px or arch top on mobile sheets), Ink 72% backdrop + blur 8px (solid under reduced transparency), enter from right/bottom/scale; close 48px; focus trap; `role="dialog" aria-modal="true"`.

### 10.4 Feedback & Utility

- **Toast, Tooltip (rare — only for truncated meta/icon help; not for essential info), Badge/LiveStatus, Skeleton (avoid if pre-rendered), EmptyState, ErrorState, Divider/CombRule, GrainOverlay, ScrollProgressRail, BackToTop, CustomCursor, MarqueeBand.**
- **LiveStatus:** pill 36px, dot 8px (Jade Lite for open, Coral for closed, Saffron for closing soon ≤60 min), text DM Mono 12px (`OPEN · UNTIL 20:00` / `CLOSED · OPENS TUE 10:00`), computed from hours + timezone from data; updates every minute; label is real, never hardcoded.

---

## 11. Copy Deck (English — Final Voice)

> Non-factual brand copy is final below. Factual items (prices, durations, names, address, policies, reviews, hours) come from **Section 16 Content Inputs** and must never be invented. Merge fields are data injections, not placeholder UI.

### 11.1 Brand & Global

- **Tagline:** The art of arriving.
- **Descriptor:** Grooming atelier.
- **Entity boilerplate (AEO/GEO):** *Celusa is a grooming atelier for people who notice the details. We pair old-world barbering precision with a richly modern room, offering precision cuts, sculpted beards, hot-towel rituals, colour and full grooming experiences — all by appointment, all shaped around the person in the chair.* (Add city/neighborhood from verified business facts in the first sentence when available.)
- **Primary CTA:** Reserve your chair · **Secondary CTAs:** Enter the house / Explore the craft / See the Service Ledger.
- **Live status examples:** `Open now · until 20:00` / `Closed · Opens Tuesday at 10:00` / `Closing soon · last sitting 19:00`.
- **Loading / transitions:** no generic “Loading…”.

### 11.2 Hero, Ticker, Invitation

- **Eyebrow:** `CELUSA · GROOMING ATELIER · {CITY}` (city injected; if city hidden for privacy, use `CELUSA · GROOMING ATELIER`).
- **H1:** The art of *arriving.*
- **Lead:** Precision cuts, sculpted beards, and colour with character — crafted in a room that feels like a well-kept secret.
- **Trust micro-line:** `By appointment · {neighborhood or city}` (use real policy line from data: e.g., “Walk-ins welcome when a chair is free” only if confirmed).
- **Scroll cue:** Scroll to enter
- **Quick-book card:** label `THE NEXT AVAILABLE CHAIR`; dynamic value from hours + local sittings; helper `A fresh chair, saved in seconds.`; button `Choose a ritual`.
- **Ticker Band A:** Precision cuts ✦ Sculpted beards ✦ Colour with character ✦ Hot-towel rituals ✦ Your chair awaits
- **Ticker Band B:** CELUSA GROOMING ATELIER — THE ART OF ARRIVING — BOOK YOUR CHAIR — WALK OUT DIFFERENT
- **Invitation H2:** Not just a haircut. A small *ceremony.*
- **Invitation lead:** Celusa is a rebellion against the ordinary: a grooming house with the soul of a private club and the eye of a fashion magazine.
- **Invitation body:** We believe the best grooming never shouts. It’s the line of a fade that follows your head, the beard that finally behaves, the colour that looks like it was always yours. Every sitting begins with a conversation and ends with a version of you that feels unmistakably like yourself — only sharper. Come for the craft. Stay for the feeling of walking out into the night a little more certain.
- **Principles:** `01 Listen first.` — *We shape the cut around you, not the other way around.* · `02 Cut with intention.` — *Every line has a reason. Every finish has a standard.* · `03 Finish like it’s opening night.` — *You should leave ready for whatever the evening asks of you.*

### 11.3 The Service Ledger

- **Marker/H2:** `(02) — The Service Ledger` · Choose your *ritual.*
- **Intro:** From a sharp tidy to the full Celusa ceremony, every service is tailored in the chair and finished so you leave the house with confidence.
- **Categories:** 
  - **Hair** — Precision cuts, fades, tapers and styling shaped around your hair, your head and your morning routine.
  - **Beard & Shave** — Sculpted lines, hot towels and traditional razor work — the other half of a very sharp look.
  - **Colour & Treatments** — Gloss, grey blending and dimensional colour designed to look expensive, never obvious.
  - **The Full Ritual** — Our signature combinations: the cut-and-beard ceremony, cut with colour, and long sittings worth clearing an afternoon for.
- **Unsure CTA:** Not sure what you need? Book a consultation and we’ll map it out together.
- **Row CTA:** Book this ritual · **Footer strip:** Every ritual begins with a consultation. — Reserve your chair.

### 11.4 The Craft

- **Marker/H2:** `(03) — The Craft` · Four acts. One *transformation.*
- **Intro:** A Celusa sitting is choreographed, not rushed. Here is what happens between the door and the mirror.
- **Act 1 — The Consultation:** Before a blade moves, we talk. Your hair’s behaviour, your morning routine, the version of you you’re after. We agree on the shape before we start. · Meta: `First 5–10 minutes · Included with every sitting` · Details: `Listen · Map the shape · Agree the finish`
- **Act 2 — The Cut:** Scissor over comb, clipper work, freehand detail — the method follows the hair, never the other way around. Precision you can feel in the way it falls. · Meta: `30–60 minutes · Tailored to your ritual` · Details: `Structure · Movement · Clean edges`
- **Act 3 — The Detail:** The neckline, the brow, the beard line. The small decisions most people never see are the ones that make the whole thing look effortless. · Meta: `10–25 minutes · Where good becomes unmistakable` · Details: `Line-up · Beard shape · Finishing touches`
- **Act 4 — The Finish:** A wash, a tonic, a hot towel, a final style with product you can actually recreate at home. Then the mirror turn — and the walk out into the night. · Meta: `Final 10–15 minutes · Styled to leave the house` · Details: `Rinse · Tonic · Mirror moment`

*(Meta durations are design copy; confirm against real service timings in Content Inputs and align with service durations.)*

### 11.5 The Lookbook + The Turn

- **Marker/H2:** `(04) — The Lookbook` · Find your next *signature.*
- **Intro:** Six looks our chairs do best — from soft tapers to sharp crops and sculpted beards. Bring a screenshot, save one of ours, or simply tell us the mood.
- **Looks:** 
  1. **The Taper** — Soft at the neck, sharp at the edges. Grows out as gracefully as it walks in.
  2. **The Textured Crop** — Lived-in movement with a clean perimeter. Messy on purpose, never careless.
  3. **The Slick Part** — Old-money polish with a modern silhouette. Pomade, parting, done.
  4. **The Skin Fade** — A gradient from skin to length, blended until you can’t see where it starts.
  5. **The Sculpted Beard** — Cheek line, jaw line, and a finish that makes the whole face make sense.
  6. **The Statement** — A bold crop, a sharp bob, or a hit of colour. For the ones who’d rather be remembered.
- **Look modal note:** Show this to your barber — together you’ll adapt it to your hair, your face shape and your life. · CTA: `Book this look`.
- **The Turn:** `(04½) — The Turn` · Same person. Different *chapter.* · Drag the comb to see what one sitting can change — then come find your own next chapter. · Labels: `Before` / `After Celusa` · CTA: `Book your turn` · Pull line: “The best compliment isn’t ‘nice haircut.’ It’s ‘you look like yourself.’”

### 11.6 Masters of the Chair & The Voices

- **Marker/H2:** `(05) — Masters of the Chair` · The hands behind the *house.*
- **Intro:** Every barber at Celusa is chosen for two things: an obsessive eye for detail and the ability to make you feel at home within five minutes.
- **Card CTA:** Sit with {firstName} (e.g., “Sit with Amara” — from real staff data).
- **House line:** No rushing. No upselling. Just good work, done properly.
- **Voices marker/H2:** `(06) — The Voices` · What leaves the *chair.*
- **Voices intro:** Kind words from the people who trust us with their reflection. (Use only verified real testimonials; no invented names or quotes.)

### 11.7 The Sitting CTA, Grooming Edit & FAQ

- **Marker/H2:** `(07) — The Sitting` · Your chair is *waiting.*
- **Subcopy:** Choose your ritual, your barber and your hour in four short acts. It takes less time than a shampoo.
- **Primary:** Reserve your chair · **Secondary:** See the Service Ledger · **Micro:** Saved on this device · No account needed · About 90 seconds
- **Grooming Edit marker/H2:** `(08) — The Grooming Edit` · Notes from the *house.*
- **Intro:** Good hair is half craft, half know-how. Here’s what our barbers want you to know before you sit down.
- **Note 01 — How to ask for the right fade:** A fade is a gradient, not a single haircut. Low sits close to the ear, mid balances above it, high climbs toward the crown. Bring a photo, tell us how you style your hair on a normal morning, and we’ll match the fade to your head — not to a trend.
- **Note 02 — Keeping your beard sharp between sittings:** A beard looks best when the neckline and cheek line stay tidy. Brush daily, oil when it feels dry, and resist trimming the top yourself. Most shapes return to their edge every two to three weeks; a five-minute line-up keeps yours looking intentional.
- **Note 03 — Colour, without the commitment:** Grey blending and gloss are the quiet overachievers of the chair: they soften contrast, add shine and grow out without a harsh line. If you’re new to colour, start with a gloss or a subtle blend, then decide how far you want to go.
- **FAQ marker/H2:** `(09) — Good to know` · Questions, *answered.*
- **FAQ intro:** Everything you need before your first sitting — from booking and timing to what happens in the chair.
- **FAQ contact link:** Still curious? Call {phone} · Message us on WhatsApp.
- **FAQ questions (answers must be supplied/approved as policies — Section 16):**
  1. What should I expect at my first Celusa sitting?
  2. Do you take walk-ins, or should I book ahead?
  3. How far in advance should I book — and how do I choose a barber?
  4. What is your cancellation, rescheduling and late-arrival policy?
  5. How is pricing set for colour, long hair or beard work?
  6. Can I buy the products you use at home?
  7. Is there parking or step-free access at the house?

### 11.8 Find the House & Footer

- **Marker/H2:** `(10) — Find the House` · Find the *house.*
- **Contact labels:** `Address`, `Hours`, `Call`, `Email`, `Follow`, `Get directions`.
- **Hours note:** “Last sitting begins 45 minutes before closing.” (Adjust to verified policy.)
- **Footer tagline:** The art of arriving.
- **Legal:** `© {current year} Celusa. All rights reserved.` · `Privacy` · `Terms` · `Back to top ↑`
- **Privacy modal copy (core):** *Celusa is a portfolio experience. Your sittings and the details you enter are stored only in this browser using local storage. They are never sent to Celusa or any third party, and no accounts, cookies or analytics trackers are used. Clearing your browser data or selecting “Clear all local data” removes them permanently from this device. Questions? Contact {email}.*
- **Terms modal copy (core):** *This website is a portfolio demonstration of the Celusa booking experience. Sittings saved here are local reservations held on your device and are not transmitted to or confirmed by the salon. Prices, services and availability are shown from the site’s local data and may change. Nothing on this site constitutes a real-world booking contract until confirmed directly with the house.* (Adjust if real deployment for a real business: replace with real booking terms supplied by owner.)

### 11.9 Booking Microcopy

- **Page title/label:** `THE SITTING` · **H1:** Reserve your *chair.*
- **Intro:** Four short acts. One very good decision.
- **Steps:** 01 Choose your ritual · 02 Choose your artist · 03 Choose your hour · 04 Your details
- **Act 1 lead:** Start with what you came for. You can add a finishing touch once you’ve found your ritual.
- **Act 1 add-ons title:** Make it a full ritual · helper: Optional finishing touches, added to your sitting.
- **Act 1 empty/filter result:** No rituals in this house yet — try another category. (Only if data missing; shouldn’t happen in production because content data is complete.)
- **Act 2 lead:** Every chair has its own signature. Choose a barber, or let the house match you with the right hands.
- **First available card:** First available · Trust the house. We’ll match you with the right hands for your ritual. · `Next available` dynamic hint.
- **Act 3 lead:** Choose the day and hour that suit you. Times shown are in {timezone}.
- **Act 3 legend:** Available · Selected · Unavailable · **No availability:** No chairs left on this day. · `Show the next available day` (button)
- **Act 4 lead:** So we know whose chair to warm.
- **Fields:** Full name · Email address · Phone number (optional) · Anything your barber should know? (helper: Optional — hair history, sensitivities, or a photo you plan to show us.) · Consent checkbox: `Save this sitting on this device. I understand this is a portfolio experience and my details are not sent anywhere.`
- **Review title:** One last look. · Edit links: `Edit ritual`, `Edit artist`, `Edit hour`, `Edit details`.
- **Buttons:** Choose your artist → / Continue → / Back ← / Confirm my sitting / Saving your sitting… / Add to calendar / Book another sitting / View my sittings / Release chair / Keep sitting / Clear all local data / Done.
- **Validation:** `Please tell us your name so we know whose chair to warm.` · `That email address doesn’t look quite right — check for a missing dot or letter.` · `Please add a phone number so we can reach you.` (only if phone required) · `Choose a ritual to continue.` · `Choose an artist to continue.` · `Choose a day and time to continue.` · `Please confirm you’re happy for this sitting to be saved on this device.` · Slot conflict: `That hour just filled on this device. Pick another time and we’ll keep the rest as it is.`
- **Success:** Your chair *awaits.* · Your sitting is saved on this device. Keep your reference below — it lives in this browser only. · `Saved to this device · No data was sent to Celusa.` · Calendar toast: `Calendar file downloaded.`
- **Storage errors:** `This browser isn’t allowing local storage, so sittings can’t be saved. You can still explore the menu.` · `We refreshed your local sittings.` 
- **My sittings:** My sittings. · Saved in this browser only. · `Upcoming` / `Earlier` · `Release this chair?` — “This removes the sitting from this device. You can always book again.” · Empty: No sittings saved yet. — Your chair is still warm. Choose a ritual and we’ll keep it here for you. · CTA `Choose a ritual`.
- **404:** This chair is empty. · The page you’re looking for has left the building. Let’s get you back to a seat that’s waiting. · CTAs: `Back to the house` / `Reserve your chair`.

---

## 12. SEO, AEO & GEO Integration

- **Prerender both routes.** `/` and `/book` ship full HTML content, metadata, and JSON-LD before hydration. Unit-test that `curl`-style HTML contains H1, section copy, services, FAQ answers, and booking summary intro.
- **Metadata (`/`):** `title` pattern: `Celusa | Luxury Barbering & Grooming Atelier in {City}` (≤60 chars where possible); meta description (~150–158 chars): “Precision cuts, sculpted beards, hot-towel rituals and colour with character. Reserve your chair at Celusa, a grooming atelier in {City}.”; canonical; Open Graph + Twitter (`summary_large_image`, `og:image` = 1200×630 composite from hero still + wordmark); theme-color `#0C0811`; `lang="en"`.
- **Metadata (`/book`):** `Book Your Chair | Celusa` + description “Choose your ritual, barber and hour in four short acts and save your sitting on this device.”; canonical `/book`; same OG system.
- **Heading outline (`/`):** H1 `Celusa — The art of arriving.` (brand + line visually split, semantically one H1). H2s: `The Invitation — Not just a haircut. A small ceremony.` (visually H2 copy; hidden/visible brand context via eyebrow), `The Service Ledger — Choose your ritual.`, `The Craft — Four acts. One transformation.`, `The Lookbook — Find your next signature.`, `The Turn — Same person. Different chapter.`, `Masters of the Chair — The hands behind the house.`, `The Voices — What leaves the chair.`, `The Sitting — Your chair is waiting.`, `The Grooming Edit — Notes from the house.`, `Good to know — Questions, answered.`, `Find the House`. Use H3 for services, acts, notes, FAQ questions (or H3 questions under H2 FAQ), look titles, barber names.
- **Structured data (JSON-LD, generated from content JSON):**
  - `HairSalon` (LocalBusiness): `@id` canonical + `#organization`, `name`, `url`, `image` array, `logo`, `description`, `telephone`, `email`, `address` (PostalAddress), `geo` (if coordinates), `openingHoursSpecification` from hours JSON, `priceRange` (real, e.g., “$$” only if supplied), `currenciesAccepted`/`paymentAccepted` if confirmed, `sameAs` social URLs, `hasOfferCatalog` → `OfferCatalog`/`Offer` for each service (name, description, price/priceCurrency, eligibleForDelivery false — use `makesOffer`/`itemOffered` `Service` with `offers` `Offer`, only if prices supplied), `employee` for real barbers (`Person` + `jobTitle`, `image`), `aggregateRating`/`review` only if real, verified, visible reviews exist and policy allows; otherwise omit.
  - `WebSite`: name, url, inLanguage `en`, publisher ref.
  - `FAQPage`: exact visible FAQ Q&A from JSON.
  - `BreadcrumbList`: Home → Book on `/book`.
  - Validate with Schema Markup Validator and Google Rich Results Test; zero errors; no markup for hidden/absent content.
- **AEO:** first paragraph after each major H2 is a self-contained 40–60 word direct answer (Hero lead, Service intro, Craft intro, Lookbook intro, Team intro, FAQ intro, Visit info). Tables/lists for hours, services, policies. Use consistent NAP, hours, service names, and descriptors across UI, meta, and schema. FAQ visible content matches schema exactly.
- **GEO:** Celusa defined as a clear entity (grooming atelier + city/neighborhood + services + audience + point of view) consistently in hero, Invitation, boilerplate, footer, schema. Publish original, quotable guidance (Grooming Edit notes, detailed service descriptions, real barber bios, real policies). Keep facts fresh from JSON. No keyword stuffing, cloaking, fake reviews, or fabricated authority. Optional `llms.txt` summarized from public content only; not a substitute for crawlable HTML.
- **Performance as SEO:** see budgets in Section 14. No client-only meta injection for critical tags — inject at pre-render/build time from JSON. Descriptive internal links; descriptive image filenames and alt text.

---

## 13. Accessibility (WCAG 2.2 AA Baseline)

- **Semantics:** landmarks `header/nav/main/section/article/footer`; one H1 per route; logical headings; language `en`; skip-to-content link styled as first focusable Saffron pill.
- **Keyboard:** every interactive element reachable in DOM order; visible custom focus rings (3px + 3px offset, per-surface token); skip pinned horizontal rail traps — cards/buttons focusable and scrolling them into view; menu/modal/drawer focus trap + Escape + restore focus; calendar full arrow-key support; before/after slider keyboard operable; marquees/auto-carousels pause and controls reachable; no keyboard trap in Lenis (keyboard scrolling works natively).
- **Pointer & touch:** targets ≥44×44px with ≥8px spacing; hover-only info always available on focus/tap; mobile sticky CTA respects safe areas; drag interactions have button/keyboard alternatives.
- **Color & contrast:** all text pairings per Section 5.3; never color-only state (icons, underline, labels, `aria-` attributes accompany color); focus ring contrast ≥3:1 on every ground (Saffron on dark, Cobalt on Porcelain/Saffron).
- **Motion:** reduced-motion compliance per Section 8.5; pause controls for film; no flashing; motion not required to access content; transitions never exceed 1.6s without skip.
- **Forms:** visible persistent labels; errors inline + summary; `aria-invalid`, `aria-describedby`, `aria-live` for step changes, slot updates, toast; required marked textually + `required`; autocomplete attributes; 16px+ inputs; no timeout.
- **Media:** real alt text from asset manifest for informative images; empty alt for decorative; video muted, loop, playsinline, no audio dependency; custom cursor never required; map iframe has accessible title and a text address/directions link alternative.
- **Zoom/reflow:** usable at 200% text zoom and 400% viewport zoom (320px equivalent) without horizontal scrolling or clipped controls; no `user-scalable=no`.
- **Screen readers:** split-text clones hidden; aria-live used sparingly; test with NVDA/VoiceOver; `aria-current` for active nav; tabs/accordions per WAI-ARIA APG; My Sittings count announced; success heading receives focus.

---

## 14. Technical Handoff & Performance Budget

- **Stack:** React + Vite-style static build, pre-rendered `/` and `/book` (e.g., vite-ssg or equivalent static prerender), deployable to any static host with `404.html` fallback. No backend/serverless/DB.
- **Styling:** consume tokens from this document as CSS custom properties; map to Tailwind `@theme` or CSS Modules/vanilla CSS consistently. Build a token validation check (no raw hex outside tokens, no off-system fonts/easings).
- **Motion libraries:** GSAP 3.13+ (ScrollTrigger, Flip, SplitText; all free under current GSAP license) + Lenis (desktop fine-pointer + motion allowed only). Use CSS for marquees, hover micro, seal rotation, grain. Do not add Framer Motion or a second scroll engine. Import from `gsap`/`@gsap/react` (`useGSAP` scoped cleanup) or equivalent cleanup pattern. Verify current licenses/APIs via the `source-driven-development` skill before implementation.
- **Icons:** inline SVG sprite of custom icons; no icon font or emoji.
- **Images:** process supplied originals outside the bundle into AVIF (primary) + WebP fallback with responsive widths (480/768/1200/1600/2400 as appropriate), explicit `width`/`height`, `sizes`, `loading="lazy"` + `decoding="async"` below fold, hero poster `fetchpriority="high"` + preload. Keep original masters in a non-shipped `_masters/` folder or external archive.
- **Video:** H.264 MP4 + optional WebM VP9, ≤12 MB (target ≤8 MB), faststart, muted, loop, playsinline, poster; load only after idle and never on mobile/slow-connection/Save-Data/reduced-motion; visible pause/play 44px control; pause when offscreen or tab hidden.
- **Fonts:** self-hosted WOFF2 subsets; preload display roman+italic; `font-display: swap`; size-adjust fallbacks; total font payload ≤180 KB.
- **Budget targets (mobile lab):** LCP < 2.5s (target ≤2.0s on mid-tier), INP < 200ms, CLS < 0.05 (hard cap 0.1); initial JS ≤ 190 KB gz (exclude media; `/book` code-split); CSS ≤ 45 KB gz; Lighthouse Performance ≥ 90 (desktop ≥ 97), Accessibility 100, Best Practices ≥ 95, SEO 100. Validate with Lighthouse, axe, and real rendered HTML; test on throttled mobile.
- **Local data schema:** 
  - `celusa:bookings:v1` → `{ version: 1, bookings: Booking[] }`. Booking: `{ id, reference, serviceIds: string[], addOnIds: string[], barberId: string | "any", date: "YYYY-MM-DD", time: "HH:mm", name, email, phone?, notes?, status: "saved", createdAtISO }` (store a computed `total` and `duration` snapshot on the booking for receipt accuracy; pricing rules remain in content JSON).
  - `sessionStorage: celusa:intro-seen` = `"1"`.
  - Storage module: `loadBookings()`, `saveBookings()`, `addBooking()`, `cancelBooking()`, `clearAll()`, `isStorageAvailable()`; schema guard + migration path; try/catch every access; no sensitive data beyond user-entered contact fields; never transmitted.
  - Availability engine: `getAvailableSlots({ date, barberId, serviceIds, addOnIds, hours, barbers, services, existingBookings })` — pure function, timezone-aware (use business timezone from data; avoid server timezone assumptions); slot interval, buffers, last-sitting cutoff, day-offs, barber schedules from JSON; handles “any” barber; unit-tested edge cases (DST/timezone, closed days, booking overlap, lead time, window limit, double booking).
- **ICS export:** client-generated `.ics` with stable UID, `DTSTAMP`, local timezone `TZID`/VTIMEZONE or UTC conversion, summary `Celusa — {service} with {barber}`, location from business data, description including reference + local-only note.
- **No analytics/trackers by default**; if added later, must be privacy-friendly, consent-aware, and documented — never send booking details.

---

## 15. Responsive Behavior Matrix

| Area | Mobile 360–767 | Tablet 768–1199 | Desktop ≥1200 |
|---|---|---|---|
| Header | Wordmark + Reserve pill + Menu; sticky bottom booking bar after hero on `/` | Wordmark + 3 key links + Reserve + Menu | Full nav: wordmark, chapter links, live status, Reserve pill, Menu |
| Menu overlay | Single-column stacked color panels, large links, contact/CTA at bottom | Two-panel/stacked hybrid, preview hidden or above links | Three-panel color wall with hover preview in center arch + contact/CTA right |
| Hero | Poster only, centered/bottom content, no Quick-Book card, simplified ribbon, ghost wordmark | Poster or optimized video (if allowed), 5/7 split content + image | Full film/poster, full composition, Quick-Book card, ribbon parallax, vertical label |
| Ticker | Static or slow single-line marquee; height 56px + 40px | Marquees active | Marquees active, two bands |
| Invitation | Stacked copy → collage; no drop cap | 8-col hybrid, overlapping collage | 7/5 asymmetric with overlaps, drop cap, seal |
| Service Ledger | Category pills scroll; accordion rows with inline images; sticky header not pinned | 1-col list under header, preview via focus/tap | Sticky left category column + 8-col rows, cursor-following arch preview |
| Craft | 4 stacked color acts, no pin | 4 stacked color acts (possibly 2-col internal), no pin | Pinned 4-act scrub stage |
| Lookbook | Native snap carousel 78vw + dots; Look modal becomes bottom sheet | Snap carousel or 2-card view; modal centered | Pinned horizontal rail + vertical offsets; centered modal |
| The Turn | Stacked slider + CTA | Slider left/right copy | Center slider + side copy + pull quote |
| Masters | Stacked or 82vw snap cards | 2–3 col grid | Asymmetric 3–4 column lineup |
| Voices | Quote left, controls below, swipe, no auto if reduced/slow | 7/5 layout | Staged quote + side index/controls, auto-advance (conditional) |
| Sitting CTA | Copy + CTA, compact card/seal stack | 2-col | 7/5 with ticket composition, giant outline wordmark |
| Grooming Edit | 1-col cards | 3-col cards or 2+1 | 3-col cards with offsets |
| FAQ | Contact card below accordion | 2-col hybrid | Sticky left heading/contact + right accordion |
| Footer | Stacked address/map/hours/contact/CTA; wordmark 22vw | 2-col groups + full-width map | 5/3/4 columns + interactive 21vw wordmark |
| `/book` | Single column; steps full width; summary collapsible bar; bottom action bar with safe area | Hybrid 1-col with top summary bar | Sticky left 38% summary + right 62% acts + bottom action bar in right column |
| Pinning/Cursor/Lenis | None | None (unless fine-pointer tablet + motion allowed; default off) | Enabled only when `(hover:hover) and (pointer:fine)` and motion allowed |

---

## 16. Asset Manifest — Required Before Build

> **No-Placeholder Policy:** Nothing in this manifest may be substituted with random stock, off-brand AI output, or gray-box content in the shipped website. All photographic, brand, and factual assets must be final and approved before build: stills and film may be **supplied real photography or generated with the owner-approved prompt pack in [`ASSET-PROMPTS.md`](./ASSET-PROMPTS.md)**; brand vectors/fonts come from Section 16.3; business facts come from the Content Inputs in 16.4. If an asset is not yet available, the agent reports it clearly and pauses that part of the build instead of inventing or downloading placeholders. All names below are English, lowercase, hyphenated; deliver masters to an asset handoff folder (e.g., `_masters/` outside `public/`) and optimized derivatives to the project image pipeline.

### 16.1 Asset Inventory Summary

| ID | Asset | Qty | Suggested filename(s) | Primary placement |
|---|---|---|---|---|
| `VID-01` | Hero film (silent loop) — image-to-video from `IMG-01` per `ASSET-PROMPTS.md` Section 5 | 1 | `hero-film.mp4` (+ `.webm`) | Hero background (desktop, conditional autoplay) |
| `VID-OPT-01/02` | Optional B-roll loops (shears macro, hot towel steam) — not required for v1 | 0–2 | `broll-shears`, `broll-towel` | Future reels/portfolio extras only |
| `IMG-01` | Hero still / poster | 1 | `hero-poster` | Hero poster, OG composite, booking accent; also the first frame for `VID-01` |
| `IMG-01M` | Hero vertical still (optional if 16:9 crop is insufficient) | 0–1 | `hero-poster-mobile` | Mobile hero poster |
| `IMG-02` | Salon interior — wide (`SET-A` anchor, generate first) | 1 | `interior-wide` | Invitation collage, Visit/menu preview, environment reference for all `SET-A` prompts |
| `IMG-03` | Salon interior/detail still life | 1 | `interior-detail` | Invitation arch image |
| `IMG-04` | Craft — The Consultation | 1 | `craft-consult` | The Craft Act 1 |
| `IMG-05` | Craft — The Cut | 1 | `craft-cut` | The Craft Act 2; Hair preview |
| `IMG-06` | Craft — The Detail (beard/razor) | 1 | `craft-detail` | The Craft Act 3; Beard & Shave preview |
| `IMG-07` | Craft — The Finish | 1 | `craft-finish` | The Craft Act 4; Colour/Ritual previews |
| `IMG-08`–`IMG-13` | Lookbook model portraits (6 looks) | 6 | `look-taper`, `look-crop`, `look-slick`, `look-fade`, `look-beard`, `look-statement` | Lookbook rail + Look modal |
| `IMG-14` | Transformation — Before | 1 | `transform-before` | The Turn slider |
| `IMG-15` | Transformation — After | 1 | `transform-after` | The Turn slider |
| `IMG-16`–`IMG-19` | Barber portraits (3 required: IMG-16–18; 4th optional: IMG-19 / `barber-04`) | 3–4 | `barber-01` … `barber-04` | Masters of the Chair; booking artist cards; menu/footer monogram fallback |
| `IMG-20` | Tools & products flat-lay | 1 | `tools-flatlay` | Grooming Edit / FAQ accent / booking details / menu preview |
| `BRD-01` | Wordmark + monogram vector pack (or approval for typographic mark) | 1 set | `celusa-wordmark.svg`, `celusa-monogram.svg` | Everywhere |
| `BRD-02` | Favicon / app icons | 1 set | `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` 180, `icon-192.png`, `icon-512.png`, `site.webmanifest` | Browser / PWA |
| `BRD-03` | OG / social cover | 1 | `og-cover.jpg` 1200×630 | Social sharing (composited from IMG-01 + wordmark by agent; needs IMG-01 approved) |
| `FNT-01` | Licensed/approved font files | 3 families | `fraunces-roman.woff2`, `fraunces-italic.woff2`, `archivo.woff2`, `dm-mono-400.woff2`, `dm-mono-500.woff2` + OFL texts | Global |
| `CNT-01`–`CNT-09` | Business facts, services, team, policies, reviews, FAQ answers, domain/socials | — | `src/data/*.json` inputs | All factual UI, metadata, JSON-LD |

### 16.2 Detailed Photography & Film Briefs

All stills: minimum long edge **2400px** (hero 2560–3840px wide), sharp focus at 100%, sRGB, high-quality PNG/JPG/WebP master; final derivatives converted to AVIF/WebP. No watermarks, text, borders, or third-party logos. Real-shoot assets require signed model/barber releases. AI-generated assets must be produced from the exact prompts in [`ASSET-PROMPTS.md`](./ASSET-PROMPTS.md) and pass its Section 7 QA checklist; generated people are the approved fictional concept cast for this portfolio build and must be replaced with real staff/client photography + consents for a live commercial salon.

**VID-01 / IMG-01 — Hero Film + Still**  
*Placement:* Hero background; quick-book zone; OG composite; `/book` summary accent.  
*Subject & action:* A skilled barber in a dark apron stands to the right of frame, leaning in to precision-cut a seated client’s hair with scissors and comb; the action is caught mid-cut with hair held cleanly, the client calm in a dark barber cape, the barber’s face visible and focused. Film: one continuous, slow cinematic take (8–12 seconds, loop-friendly, no fast cuts) — a gentle lateral dolly/push-in while the barber completes one careful snip, loose hairs drift through warm light, and faint steam/haze glows in the background. Optional insert shots (scissors macro, towel steam, mirror smile) exist only as separate optional B-roll, never inside the hero loop.  
*Framing:* 16:9 master (3840×2160 preferred, min 2560×1440); subject occupies right 55%, left 45% kept dark and uncluttered as negative space for the giant headline; slight low/eye-level camera, 50–85mm equivalent, shallow depth of field. Ensure a 4:5 vertical crop (subject centered/right, hands and face intact) for mobile.  
*Setting & styling:* Celusa-like luxury atelier: oxblood or deep emerald lacquered wall, antique arched mirror, brass/amber practical lamps, dark wood/marble counter, leather chair; no visible brand labels, clutter, or printed text. Client in premium dark cape over a cream/charcoal shirt.  
*Light & grade:* Warm amber key/rim light sculpting hands and hair, deep berry-black shadows, rich natural skin tones, environmental oxblood/emerald accents, subtle film grain; no heavy teal-orange or faded filter.  
*Specs:* Film: H.264 MP4 + WebM VP9, 24fps, 1080p (4K acceptable if ≤12 MB loop), silent, seamless loop, faststart; poster AVIF/JPG 2560×1440. Still also delivered clean (no text overlay).  
*Alt text:* “A barber in a dark apron precision-cutting a seated client’s hair with scissors and comb in the warmly lit Celusa atelier.”

**IMG-02 — Interior Wide**  
*Placement:* Invitation collage (landscape overlap), menu preview, Visit fallback.  
*Subject:* Wide editorial view of the salon interior: row of leather styling chairs facing tall arched mirrors, brass pendant/vanity lights, oxblood or emerald lacquered walls, marble/dark stone counters, neatly arranged amber glass bottles, folded cream towels, subtle retail shelf with approved/unbranded products. Optional blurred barber/client far in background; otherwise empty and immaculate. Clean lines, no clutter, no cables, no visible third-party logos or text.  
*Framing:* 3:2 landscape, min 3000×2000, 24–35mm, straight-on or slight corner angle showing depth through the room, highlights glowing; keep important chairs/mirrors inside central safe area for cropping.  
*Light & grade:* Warm golden pools from lamps, deep lacquer shadows, rich oxblood/emerald/brass palette, natural highlights on leather/glass, subtle grain.  
*Alt text:* “Wide view of the Celusa atelier interior with leather styling chairs, tall arched mirrors and warm brass lighting against lacquered oxblood and emerald walls.”

**IMG-03 — Interior Detail / Still Life**  
*Placement:* Invitation arch image; FAQ/menu accent.  
*Subject:* Tactile close-up of a leather chair arm or marble vanity ledge with a brass lamp, amber glass tonic bottle (approved/unbranded label), horn comb, folded cream towel, and a small brass tray; a soft mirror reflection glows behind. Shallow depth of field; rich material textures.  
*Framing:* 4:5 portrait, min 2000×2500; vertical composition with clear focal point in upper-middle for arch crop (top rounded area must still look intentional).  
*Light & grade:* Side/back warm light, deep shadows, highlights on glass/brass/leather, oxblood/emerald hints.  
*Alt text:* “Close-up still life of a leather chair, brass lamp and amber tonic bottle on a stone vanity inside the Celusa atelier.”

**IMG-04 – IMG-07 — The Craft Series (one continuous sitting, four acts)**  
*Placement:* The Craft pinned acts / mobile stacked acts; reused as service row previews (05→Hair, 06→Beard & Shave, 07→Colour/Full Ritual, 04→Consultation).  
*Consistency:* Deliver all four as one continuous sitting — same barber (BARBER-A), same client (CLIENT-A), same lens/grade, same room, matching wardrobe, so they read as one session. For AI generation use `IMG-02`, `IMG-01`, and `IMG-16` as references per `ASSET-PROMPTS.md`; for a real shoot, photograph them in the same session.  
*Framing (all):* 4:5 portrait, min 2000×2500, vertical-safe for arch mask; crisp focus on hands/tools/hair; shallow depth, no clutter or text.

- **IMG-04 — The Consultation:** Barber and client face each other near the mirror; barber gently lifts a strand of the client’s hair and discusses the shape, client attentive; both faces visible (or clear mirror reflection). Warm oxblood wall and brass glow. *Alt:* “A Celusa barber lifting a strand of a seated client’s hair during a consultation in front of an arched mirror.”
- **IMG-05 — The Cut:** Macro close-up of the barber’s hands cutting a clean section with steel scissors and a comb, hair falling mid-air or held crisp, focus locked on blade and hair; background melts into emerald/ink bokeh. *Alt:* “Close-up of a barber’s hands cutting a clean section of hair with scissors and a comb, with hair detail in sharp focus.”
- **IMG-06 — The Detail:** Close-up of beard line-up / straight-razor edge work along the cheek or jaw, barber’s steady hand and tool sharp, client’s head tilted, warm skin and hair texture visible; cobalt/cool rim accent in dark background. *Alt:* “A barber carefully shaping a client’s beard line with a straight razor during a grooming detail service.”
- **IMG-07 — The Finish:** Barber styling the finished hair with hands/brush and a touch of product, client’s reflection turning toward the mirror with a confident subtle smile, golden Saffron light flare; polished, celebratory. *Alt:* “A Celusa barber applying the final styling touch as the client smiles at their finished look in the mirror.”

**IMG-08 – IMG-13 — Lookbook Model Portraits (6 looks)**  
*Placement:* Lookbook rail cards + Look modal + menu preview.  
*Subjects (all):* Chest-up/three-quarter portraits, diverse models across ethnicity, age, gender expression, and hair texture (real models or the approved AI concept cast in `ASSET-PROMPTS.md`), each wearing premium minimal wardrobe (charcoal/cream knit, dark overshirt, tailored jacket, silk scarf; no logos/prints), calm confident expression, looking into or just off camera, immaculate grooming, crisp hair texture.  
*Framing (all):* 4:5 portrait, min 2000×2500; same camera distance/lens (85mm eq.), face in upper-middle clear of arch crop; consistent backdrop — a corner of the atelier or seamless deep Ink/aubergine ground with subtle warm gradient; matched key + rim lighting and color grade across all six.  
*Looks:* 
- `look-taper` — **The Taper:** clean low taper at neck and sides with softly brushed-up natural texture on top; classic, approachable. *Alt:* “Model with a clean low taper haircut and softly brushed-up top, photographed in warm editorial light for the Celusa Lookbook.”
- `look-crop` — **The Textured Crop:** textured French crop with a lived-in fringe, matte finish and clean perimeter. *Alt:* “Model with a textured crop haircut and lived-in fringe styled with a matte finish.”
- `look-slick` — **The Slick Part:** glossy slick-back side part with a razor-sharp parting line, polished tailoring. *Alt:* “Model with a glossy slick-back side-part haircut and sharp parting, wearing a tailored jacket.”
- `look-fade` — **The Skin Fade:** precise skin fade through to a defined top on a model with textured coily hair, gradient clearly visible, crisp edge-up. *Alt:* “Model with a precise skin fade and shaped coily hair on top, showing a flawless gradient blend.”
- `look-beard` — **The Sculpted Beard:** full, dense beard shaped with a crisp cheek line and jaw line, 3/4 profile to show the silhouette, hair neat/short. *Alt:* “Model with a full sculpted beard featuring a crisp cheek line and defined jawline, shown in three-quarter profile.”
- `look-statement` — **The Statement:** sleek sharp chin-length bob with a glossy plum-copper colour accent and editorial gaze (or, in a real shoot, a bold short crop/pixie/bob with copper, plum, or honey gloss). *Alt:* “Model with a bold short haircut and glossy colour accent, photographed with an editorial gaze.”

**IMG-14 / IMG-15 — Transformation Before/After Pair**  
*Placement:* The Turn before/after slider.  
*Subject:* One model (real shoot or the approved AI concept cast `MODEL-TURN`), chest-up, same outfit, same neutral expression/pose angle, same backdrop and lighting. **Before:** 3–4 months grown-out haircut and untrimmed beard/hair, natural and unstyled. **After:** finished Celusa precision cut, shaped beard, styled finish. No lighting change or identity change — the slider must align pixel-for-pixel. For AI generation, create `IMG-14` first and produce `IMG-15` by editing only the hair/beard grooming per `ASSET-PROMPTS.md`; verify alignment by overlay before acceptance.  
*Framing:* 4:5 portrait (or 1:1 if preferred; choose one and state it), min 2400×3000; centered head with matching scale and margins; sharp.  
*Alt text:* Before: “Before photo of a model with grown-out hair and an untrimmed beard, ready for a Celusa sitting.” After: “After photo of the same model with a finished precision cut and sculpted beard at Celusa.”

**IMG-16 – IMG-19 — Barber Portraits** *(3 required: `IMG-16`, `IMG-17`, `IMG-18` = `barber-01`–`barber-03`; optional 4th barber: `IMG-19` = `barber-04`)*  
*Placement:* Masters of the Chair cards, booking artist options, menu/contact.  
*Subject:* Celusa barbers — real staff for a live salon deployment, or the approved fictional concept cast (`BARBER-A`–`D` mapped to `barber-01`–`barber-04`) for this portfolio build — three-quarter or full-body standing in the atelier, relaxed confident posture (one hand holding shears/comb optional), warm approachable expression; wearing brand-appropriate attire — dark Ink/Oxblood/Emerald apron over cream/charcoal shirt, sleeves rolled. No stock people.  
*Framing & consistency:* 3:4 portrait, min 2000×2667, same lens/distance/lighting and backdrop (oxblood wall or emerald velvet corner) for every barber; subject head-and-shoulders in upper 45%, centered horizontally for arch mask crop; ensure hands/props inside frame and not cropped awkwardly.  
*Light & grade:* Same warm cinematic key + Saffron rim as the rest of the site, deep rich shadows, natural skin texture.  
*Alt text:* “Portrait of {Name}, {role} at Celusa, standing in the atelier in a dark apron.” (Fill real name/role; one per barber.)

**IMG-20 — Tools & Products Flat-lay**  
*Placement:* Grooming Edit / FAQ side accent / `/book` details panel / menu preview.  
*Subject:* Overhead or 45° close-up of crafting tools: steel shears, matte clippers (no visible logo), comb, folded cream towel, amber glass tonic/pomade (unbranded or approved Celusa label), on oxblood marble or emerald velvet with a brass tray edge; dramatic side light, rich texture, nothing cluttered, no hands necessary.  
*Framing:* 3:2 landscape, min 3000×2000; clear negative area for optional text overlay; shallow depth.  
*Alt text:* “Overhead still life of barber shears, comb, clippers and amber tonic bottles arranged on oxblood marble in the Celusa atelier.”

### 16.3 Brand & Font Asset Details

- **BRD-01 Wordmark/Monogram:** If official logo exists, deliver vector SVG (horizontal, stacked if available) + monogram SVG. If not, approve agent-made typographic wordmark (Fraunces-based, custom-spaced, optional `C`/`S` swash) and monogram (interlocking C in arch/circle). Provide color approvals for Porcelain, Ink, Oxblood, Saffron variants.
- **BRD-02 Favicon/App icons:** Saffron monogram on Oxblood roundel, crisp at 16px; SVG + PNGs listed in inventory; `site.webmanifest` with name `Celusa`, short_name `Celusa`, theme `#0C0811`, background `#0C0811`, display `standalone`.
- **BRD-03 OG cover:** 1200×630 JPG; hero still with left Ink gradient, wordmark top-left, headline `The art of arriving.`, small color ribbon stripe (Oxblood/Saffron/Emerald/Cobalt), no clutter; text legible at thumbnail size. Agent composites from IMG-01 once approved.
- **FNT-01 Fonts:** Supply licensed WOFF2 files for Fraunces (roman + italic variable or chosen static instances), Archivo variable, DM Mono 400/500, plus license files; or explicitly approve agent downloading them from Google Fonts (SIL Open Font License) and self-hosting subset WOFF2. Total font weight budget ≤180 KB.

### 16.4 Content & Business Facts Inputs (Must Be Complete)

| ID | Input | Required details |
|---|---|---|
| `CNT-01` | Business identity | Exact display name/casing (Celusa), descriptor, city/neighborhood/country, year founded (optional; omit if not desired), approved tagline/boilerplate, 80–120 word brand story or approval of Invitation copy, 3 real differentiators. |
| `CNT-02` | Services | 10–12 services across Hair / Beard & Shave / Colour & Treatments / The Full Ritual: `id`, name, category, 1–2 sentence description, 2–3 sentence long description, “what’s included” bullets (3–5), duration (minutes), price + currency + pricing model (fixed / from / consultation), add-on eligibility, eligible barber IDs (or all), lookbook mapping, price-variation note (e.g., colour by hair length). |
| `CNT-03` | Team | 3–4 barber profiles. For a live salon: real barbers with full name, display first name, role/title, 2 specialties, 1–2 sentence bio, portrait mapping, working days/hours, optional Instagram URL, services performed. For this portfolio build, approved fictional concept-cast names/roles mapped to `barber-01`–`barber-04` and the `ASSET-PROMPTS.md` cast tokens are permitted (and must be disclosed as concept content in Terms/Privacy; replace with real staff for a real business). |
| `CNT-04` | Location & contact | Full street address, neighborhood/city/postcode/country, Google Maps directions URL and/or coordinates, phone (with country code), email, Instagram, TikTok, WhatsApp (optional), parking/transit/step-free access notes. |
| `CNT-05` | Hours & booking rules | Opening hours per weekday, timezone, holiday/closure dates, slot interval, buffer between sittings, last-sitting cutoff, booking window (days ahead), minimum lead time, walks-in policy, barber schedules, cancellation/reschedule/late-arrival policy, deposit/consultation policy, payment methods, whether payment is taken at the house, whether prices include tax. |
| `CNT-06` | Testimonials | 3–5 real, verifiable reviews with display name (or initials), service received, date/visit context (optional), permission to publish; none fabricated. If fewer than 3 real reviews exist, reduce the Voices set or omit the chapter. For a portfolio demo without real customers, reviews must be either clearly real or explicitly labelled in Terms/Privacy as illustrative sample content — never presented as verified customer reviews. |
| `CNT-07` | FAQ answers | Approved answers for the 7 questions in 11.7 (first-sitting expectations, walk-ins, advance booking/barber choice, cancellation/late policy, pricing factors, retail products, parking/step-free access). |
| `CNT-08` | SEO & legal | Production domain URL, primary city/service keywords, social URLs, privacy contact email, legal entity/copyright line, preferred `priceRange` label (if any), Google Business Profile URL (if exists). |
| `CNT-09` | Lookbook → service mapping | Confirm which real service ID each look relates to for “Book this look” preselection (e.g., The Taper → Skin Fade / Classic Cut; The Statement → Cut & Style / Colour Gloss). |

### 16.5 Code-Generated Assets (No User Supply Needed)

- Celusa Ribbon SVG/Canvas art, rotating Seal SVG (text ring + monogram), comb rules, custom SVG icon sprite, custom cursor, grain texture (inline SVG noise), map duotone overlay, calendar/ICS generator, Sitting Card/ticket styling, 404 illustration assembled from typography + ribbon/arch shapes, `site.webmanifest`.
- These must follow this document’s tokens and specs; they are never placeholders and require no third-party downloads.

### 16.6 AI Generation Prompt Pack — [`ASSET-PROMPTS.md`](./ASSET-PROMPTS.md)

The owner has explicitly approved generating the photographic and film assets with AI. [`ASSET-PROMPTS.md`](./ASSET-PROMPTS.md) is the mandatory production pack for that work and contains:

- Global **Style DNA** and **Global Negative Prompt** for every image.
- Tool adapters (Midjourney-style, Flux/SD-style, ChatGPT/Gemini/Ideogram-style, video tools, upscaling).
- Reusable continuity tokens: **SET-A** (The Celusa Atelier), **SET-B** (The Lookbook Portrait Corner), and the cast **BARBER-A–D, CLIENT-A, MODEL-TAPER/CROP/SLICK/FADE/BEARD/STATEMENT/TURN**.
- **Recommended generation order:** `IMG-02` → `IMG-16` → `IMG-01` → `IMG-04`–`IMG-07` → `VID-01` → `IMG-08`–`IMG-13` → `IMG-14`→`IMG-15` → `IMG-17`–`IMG-19` → `IMG-03`, `IMG-20`.
- A complete copy-paste prompt, aspect ratio, reference-image guidance, extra exclusions, alt text, and acceptance criteria for **every asset** (`IMG-01`–`IMG-20`, optional `IMG-01M`, `VID-01`, optional `VID-OPT-01/02`).
- Video workflow: 10s silent 16:9 24fps image-to-video from the approved `IMG-01`, loop-friendly, with negative prompt and QA rules.
- Non-AI production notes for wordmark, monogram, favicon, OG cover and fonts.
- The **Section 7 QA & Acceptance Checklist** (identity continuity, hands/tools, text/logos, palette, resolution, Before/After alignment, video integrity).

**Agent rule:** when an asset is missing during build, request it from the owner or generate/accept it strictly through `ASSET-PROMPTS.md`; never improvise a different look, never pull random stock, and never place gray boxes or “coming soon” visuals in the shipped site.

### 16.7 Readiness Checklist

- [ ] Written approval of the chosen direction (“A Jewel Box After Dark”) and this document.
- [ ] `BRD-01` logo/wordmark + `BRD-02` favicon set approved (or approval to create the typographic mark).
- [ ] `FNT-01` fonts supplied or download/self-hosting approved.
- [ ] All `VID-01` / `IMG-01`–`IMG-20` (plus optional `IMG-01M`, `VID-OPT-01/02`) assets delivered in required formats and quality: either accepted real photography or AI-generated outputs produced from `ASSET-PROMPTS.md` and passed through its QA checklist, with masters saved in `_masters/` and a generation log.
- [ ] `CNT-01`–`CNT-09` complete and fact-checked (for a portfolio build, concept-cast staff names/roles and any illustrative sample reviews are explicitly disclosed in Terms/Privacy); no missing services, barbers, hours, prices, policies, reviews, or FAQ answers.
- [ ] Real or approved concept service/barber/look mappings confirmed; booking rules and timezone confirmed.
- [ ] Copy in Section 11 approved (plus final FAQ answers and privacy/terms legal review).
- [ ] Production domain and SEO details confirmed.

---

## 17. Definition of Done (Design Implementation)

A build is complete only when all of the following are true:

1. **Concept & fidelity:** Every chapter in Section 9 exists with its defined ground colors, typography, art direction, poster moments, motifs, and copy; no section looks generic or flat; a visual review against this document passes.
2. **Zero placeholders:** No lorem ipsum, no gray boxes, no stock/AI stand-ins, no dummy phone numbers/addresses/prices/reviews, no “coming soon”; all assets listed in Section 16 came from the approved batch; all factual data comes from `src/data/*.json`.
3. **Booking works end-to-end:** 4 acts + review + success; localStorage persistence across reload; My sittings list/cancel/clear; calendar `.ics` downloads correctly; availability logic respects hours, durations, buffers, barber schedules, existing local sittings, past times, booking window; corrupt/blocked storage handled; multi-tab conflict handled; errors are clear and accessible.
4. **Motion:** All signature choreographies implemented; two max pinned sections; 60fps feel on mid-tier mobile (no janky layout-property animations); Overture once/session with skip; film controls; marquees/carousel pause; cleanup verified.
5. **Reduced motion:** With `prefers-reduced-motion: reduce`, all content is readable, no pinning/Lenis/custom cursor/autoplay; motion collapses cleanly to fades/instant states.
6. **Responsive:** Verified at 360, 390, 430, 768, 1024, 1280, 1440, 1920, 2560px; no horizontal overflow; mobile sticky bar/summary/sheets work; touch targets ≥44px; safe areas respected.
7. **Accessibility:** WCAG 2.2 AA checks pass: keyboard-only full journey (menu, service ledger, look modal, before/after, booking, dialogs), visible focus on all surfaces, screen-reader labels/live regions, contrast ratios per Section 5.3, accordion/calendar semantics, focus traps/restore, zoom/reflow.
8. **SEO/AEO/GEO:** Prerendered HTML contains all content and metadata; title/description/canonical/OG/Twitter correct; JSON-LD (`HairSalon`, `WebSite`, `FAQPage`, `BreadcrumbList`, service offers/employees only from real data) validates with zero errors; `robots.txt`, `sitemap.xml`, `404.html`, favicon/manifest present; rendered-HTML and Lighthouse SEO checks pass.
9. **Performance:** Mobile lab targets met (LCP <2.5s, INP <200ms, CLS <0.1, initial JS ≤190KB gz, fonts ≤180KB, hero video not loaded on mobile/save-data); Lighthouse Performance ≥90 mobile / ≥97 desktop; Accessibility 100, Best Practices ≥95, SEO 100; no console errors, broken links, or layout shift from assets.
10. **Copy & language:** 100% English; no typos; approved FAQ/legal copy; honest local-storage notices present on `/book`, privacy modal, and success screen.
11. **Verification evidence:** Screenshots/recordings at key breakpoints, Lighthouse reports, axe/accessibility check, JSON-LD validation, booking logic tests, and a content/asset checklist are attached to the handoff.

---

## 18. References

- Awwwards — PREMIUM BARBER SHOP (Nominee, Dec 2026): https://www.awwwards.com/sites/premium-barber-shop
- Awwwards — CRISP Barbershop (Honorable Mention, Aug 2026): https://www.awwwards.com/sites/crisp-barbershop
- Awwwards — Hagi’s Barbershop (Site of the Day, 2021): https://www.awwwards.com/sites/hagisbarbershop
- Awwwards — Goldust Spa (Honorable Mention, Jun 2025): https://www.awwwards.com/sites/goldust-spa
- Awwwards — Ever Beauty in Every Detail (Honorable Mention, Jul 2025): https://www.awwwards.com/sites/ever-beauty-in-every-details
- Awwwards — Kalm Moments (Honorable Mention, Feb 2025): https://www.awwwards.com/sites/kalm-moments
- Nitta Studio — BAARD Tokyo (Awwwards Mobile Excellence / Honorable Mention): https://nitta.studio/craft/baard-tokyo
- Olds — Eagle & Pig, 2× MUSE Creative Awards Gold 2026: https://www.oldsca.com/projects/2x-award-winning-website
- Arturs Radionovs — Aristeia case study (2026): https://artursdev.co.uk/work/aristeia
- KERNEL | STUDIO — Iron & Oak (2026): https://kernelstudio.io/portfolio/iron-oak
- Restaurant Design Guy — NERO & VELA (2026): https://restaurantdesignguy.com/project/nero-vela/
- MONARQ — Pier88 Coast Site of the Day (2026): https://monarqeg.com/news/pier88-coast-wins-site-of-the-day-earning-monarq-another-international-award/
- Animorio — Henrietta Said “How it’s made” (2026): https://animorio.com/en/journal/henrietta-said-how-its-made/
- Saikou — Best Barber Alive (2025): https://saikouu.com/saikou/project-5
- UI/UX Pro Max design intelligence database (`--design-system`, style/color/typography/GSAP searches), used as local design guidance; final art direction synthesized and adjusted for Celusa’s rich-color brief.

*End of DESIGN.md — v1.0*
