# Celusa — Visual Showcase

Curated screenshots of the Celusa experience, captured from the **production build** (`npm run build` + `npm run preview`) with a clean browser profile (no cursor overlay, intro skipped, demo data reset).

- **Desktop:** 1440 × 900
- **Mobile:** 390 × 844 CSS pixels @ 2× DPR (780 × 1688)
- **Format:** WebP, optimised for documentation
- **Content:** Celusa is a portfolio concept brand — see the disclosure in the site's Terms/Privacy modals and in the [README](../README.md).
- **Booking documentation:** see [BOOKING.md](./BOOKING.md) for flow, availability rules, local data schema, edge cases and test coverage.
- **Regenerate:** `node scripts/capture-docs.mjs` (with `npm run preview -- --port 4173` running).

---

## Homepage

### 01 · The Curtain + Hero
Cinematic hero film on desktop with the Fraunces headline, Celusa Ribbon, live open-status pill, computed next-available Quick-Book card and film control. Mobile uses the vertical poster still with the same layout hierarchy.

![Celusa homepage hero](screenshots/home-hero.webp)

### 02 · The Invitation
Porcelain editorial chapter: drop cap, overlapping arch collage (interior still life + tools flat-lay), rotating Celusa Seal, house principles and a bridge into The Craft.

![The Invitation chapter](screenshots/home-invitation.webp)

### 03 · The Service Ledger
Ink chapter with four category tabs, accent colour floods, expandable service rows and direct “Book this ritual” deep links. Desktop also shows a cursor-following arch preview of the selected service.

![The Service Ledger](screenshots/home-service-ledger.webp)

### 04 · The Craft — four-act pinned stage
A single scroll-pinned stage moves through four colour worlds: **Oxblood → Emerald → Cobalt → Saffron**. Shown here at Act II (The Cut) and Act IV (The Finish).

![The Craft — Act II The Cut](screenshots/home-the-craft-act-ii.webp)

![The Craft — Act IV The Finish](screenshots/home-the-craft-act-iv.webp)

### 05 · The Lookbook
Pinned horizontal rail of editorial look cards with alternating vertical offsets, coloured backplates, arch masks and a “Book this look” detail flow. Mobile switches to a native snap carousel.

![The Lookbook rail](screenshots/home-lookbook.webp)

**Look detail modal** — opens from any look card with styling notes and a prefilled booking link.

![Look detail modal](screenshots/home-look-modal.webp)

### 06 · The Turn
Ink band with an accessible Before/After comb slider (native range input with keyboard support) and house pull-quote.

![The Turn before and after slider](screenshots/home-the-turn.webp)

### 07 · Masters of the Chair
Emerald chapter with three concept barbers — Amara Okafor, Ren Takahashi and Sienna Blake — arch portraits, specialties and “Sit with …” links that preselect the barber in `/book/`.

![Masters of the Chair](screenshots/home-masters-of-the-chair.webp)

### 08 · The Voices
Cobalt testimonial stage with monogram, service meta, manual navigation, pause/resume control and auto-advance that pauses on hover/focus and disables under reduced motion.

![The Voices testimonial stage](screenshots/home-the-voices.webp)

### 09 · The Sitting CTA
Saffron invitation chapter with layered arch photo, oxblood circle, tilted Sitting Card, ribbon and rotating seal. The photo sits in front of the ribbon.

![The Sitting CTA](screenshots/home-the-sitting.webp)

### 10 · The Grooming Edit
Three editorial house notes with saturated colour blocks, custom line icons and visible full answer copy.

![The Grooming Edit](screenshots/home-grooming-edit.webp)

### 11 · Good to know (FAQ)
Two-column FAQ with sticky intro/contact card and an accordion animated with CSS Grid height transitions (smooth open and close), matching the FAQPage JSON-LD.

![Good to know FAQ](screenshots/home-good-to-know.webp)

### 12 · Find the House + footer
Address, stylized map, live hours with today highlighted, contact/socials, seal and the oversized interactive CELUSA wordmark with tri-colour strip and legal bar. Privacy and Terms open as accessible modals.

![Find the House footer](screenshots/home-find-the-house.webp)

---

## Mobile snapshots

| Homepage hero | The Sitting CTA | The Grooming Edit |
|---|---|---|
| ![Mobile hero](screenshots/mobile-home-hero.webp) | ![Mobile The Sitting](screenshots/mobile-the-sitting.webp) | ![Mobile Grooming Edit](screenshots/mobile-grooming-edit.webp) |

---

## Booking (`/book/`)

The full booking flow is documented with screenshots, state rules, localStorage schema and test coverage in [BOOKING.md](./BOOKING.md).

| Step | Preview |
|---|---|
| 01 · Choose your ritual | ![Booking step 1](screenshots/booking-01-choose-ritual.webp) |
| 02 · Choose your artist | ![Booking step 2](screenshots/booking-02-choose-artist.webp) |
| 03 · Choose your hour | ![Booking step 3](screenshots/booking-03-choose-hour.webp) |
| 04 · Your details | ![Booking step 4](screenshots/booking-04-your-details.webp) |
| 05 · One last look | ![Booking review](screenshots/booking-05-review-and-confirm.webp) |
| 06 · Your chair awaits | ![Booking success](screenshots/booking-06-success.webp) |
| 07 · My sittings drawer | ![My sittings drawer](screenshots/booking-07-my-sittings.webp) |
| Mobile · Choose your ritual | ![Mobile booking](screenshots/booking-mobile-01-choose-ritual.webp) |

---

*All images are stored in [`docs/screenshots/`](./screenshots) with dimensions recorded in [`manifest.json`](./screenshots/manifest.json).*
