# Celusa — Booking Experience Documentation (`/book/`)

> “Four short acts. One very good decision.”
>
> `/book/` is a fully client-side, local-first reservation experience. It runs on static hosting with no backend and no database. A sitting is saved only in the visitor's browser via `localStorage`; the UI, Terms and Privacy modal state this explicitly.

---

## 1. At a glance

| | |
|---|---|
| **Route** | `/book/` (static `book/index.html`, pre-rendered; canonical `https://celusa-barber-shop.vercel.app/book/`) |
| **Entry points** | Header “Reserve a chair” / “Book”, hero CTAs, Service Ledger rows (`?service=`), Lookbook modal (`?service=`), Team cards (`?barber=`), footer, mobile sticky bar, 404 page |
| **Deep-link params** | `?service=<serviceId>`, `?barber=<barberId\|any>` — invalid values are ignored safely |
| **State storage** | `localStorage['celusa:bookings:v1'] = { version: 1, bookings: Booking[] }` |
| **No network** | No API calls, no accounts, no cookies, no analytics; personal details never leave the browser |
| **Screens** | 4 acts + review/confirm + success + “My sittings” drawer + inline confirm dialogs |
| **Core modules** | `src/BookingPage.jsx`, `src/lib/availability.js`, `src/lib/storage.js`, `src/lib/utils.js`, `src/styles/booking.css`, `src/components/SittingCard.jsx` |

---

## 2. Screenshot walkthrough

### Act 01 — Choose your ritual
![Booking step 1 — choose your ritual](screenshots/booking-01-choose-ritual.webp)

- Category pills filter the service list (All / Hair / Beard & Shave / Colour & Treatments / The Full Ritual).
- Selectable editorial service cards show category, “House favourite” flag, description, duration, price and price-variation note when relevant.
- Optional “Make it a full ritual” add-ons (Hot Towel Finish +10 min/£8, Beard Line-Up +15 min/£18, Scalp Tonic Ritual +10 min/£12) extend duration and price live.
- The sticky desktop summary updates immediately; on mobile the collapsible “The Sitting” bar shows ritual + total and expands to the full summary.
- Example shown: The Celusa Cut + Hot Towel Finish → 1h 10m, £76.

### Act 02 — Choose your artist
![Booking step 2 — choose your artist](screenshots/booking-02-choose-artist.webp)

- **First available** is the default house-matching option, with a computed next-available hint.
- Only artists eligible for the chosen service are listed (`service.barberIds`); if a service is colour-only, only Sienna appears.
- Each barber card shows portrait, role, specialty pills and a computed “Next: …” hint.
- If a pre-selected barber is not eligible for a newly chosen service, selection safely falls back to First available.

### Act 03 — Choose your hour
![Booking step 3 — choose your hour](screenshots/booking-03-choose-hour.webp)

- **Calendar:** month grid inside the 60-day booking window; past days, closed days and fully booked days are disabled; available days show a Saffron dot; today has a Cobalt outline; the selected day is Oxblood with a Saffron inner ring.
- **Time slots:** grouped into Morning / Afternoon / Evening, generated at 30-minute intervals from opening time to last-booking cut-off.
- Selecting a day updates slots; if none are available, a “Show the next available day” shortcut jumps to the next open date.
- The first available date is auto-selected after choosing a ritual/artist/add-ons, so the calendar is never empty on arrival.
- Times are computed in `Europe/London` regardless of the visitor's device timezone.

### Act 04 — Your details & review
![Booking step 4 — your details](screenshots/booking-04-your-details.webp)

![Booking review and confirm](screenshots/booking-05-review-and-confirm.webp)

- Fields: Full name (required, autocomplete `name`), Email (required, validated format, autocomplete `email`), Phone (optional; becomes required if `business.booking.phoneRequired` is set), Notes for your barber (optional), required consent checkbox.
- Visible labels, inline errors with `aria-invalid` and `aria-describedby`, focus moves to the first invalid field on failed submit.
- “One last look” shows a live Sitting Card preview (ticket) with Edit ritual / Edit artist / Edit hour shortcuts.
- Sticky bottom action bar: **Back** + **Confirm my sitting**; disabled/spinner state while “Saving your sitting…”.

### Success — Your chair awaits
![Booking success ticket](screenshots/booking-06-success.webp)

- The right side switches to the success stage: heading receives focus, ribbon/ticket animate in, and the left summary is **locked to the saved booking** (so availability revalidation cannot blank the receipt view).
- Shows a notched `Sitting Card` with reference (`CLS-XXXXXX`), guest, artist, date, hour, duration, total and location.
- Actions: **Add to calendar** (downloads a real `.ics`), **Book another sitting** (resets flow and URL params), **View my sittings** (opens drawer).
- Toast confirms “Sitting saved to this device.”

### My sittings drawer
![My sittings drawer](screenshots/booking-07-my-sittings.webp)

- Opens from header “My sittings (n)” on `/book/`, success screen, or menu/footer context.
- Upcoming sittings sorted ascending, earlier sittings under “Earlier”.
- **Release chair** expands an inline confirmation (“Keep sitting” / “Release chair”) instead of a nested modal.
- **Clear all local data** uses an inline confirmation and resets the flow.
- Empty state: seal + “No sittings saved yet. Your chair is still warm…” + “Choose a ritual”.

### Mobile
| Booking step 1 | Booking summary |
|---|---|
| ![Mobile booking step 1](screenshots/booking-mobile-01-choose-ritual.webp) | Mobile uses a sticky “The Sitting” summary bar under the header that expands to show Ritual, Finishing touches, Artist, When and total. Steps stack full-width, calendar and slots become single column, and the action bar is docked with safe-area padding. |

---

## 3. Availability engine (`src/lib/availability.js`)

Pure, timezone-aware functions independent of React:

```js
generateSlots({ business, dateKey, barberId, services, addons, barbers, bookings, now })
availabilityMap({ business, barberId, services, addons, barbers, bookings, now })
findNextAvailable({ business, barberId, services, addons, barbers, bookings, now })
```

Rules implemented:

1. **Business hours** — `business.hours` defines open/close per weekday; Monday is closed in the concept data. No slots are generated on closed days.
2. **Service duration** — primary service duration + selected add-on durations.
3. **Barber schedule** — a barber is eligible only if `barber.worksDays` includes the weekday and `service.barberIds` includes the barber. “First available” considers all eligible barbers.
4. **Slot grid & last booking** — starts at opening time, increments by `slotIntervalMin` (30), stops at `close - lastBookingBeforeCloseMin` (60).
5. **Lead time** — slots earlier than `now + minLeadTimeMin` (60) are omitted for today.
6. **Local bookings & buffers** — saved sittings for the same barber/date block overlapping intervals; `bufferMin` (15) is applied between sittings (`start < existing.end + buffer && start + duration + buffer > existing.start`).
7. **“First available” assignment** — slots list available if at least one eligible barber is free; the slot carries `assignedBarberId` for confirmation, and the booking stores both `barberId: 'any'` and `assignedBarberId`.
8. **Booking window** — 60 days from today (`bookingWindowDays`).
9. **Timezone** — all “now” calculations run in `business.timezone` (`Europe/London`) using `Intl.DateTimeFormat`, never device-local assumptions.

### Revalidation on confirm
On confirm, the flow re-reads `localStorage` and recomputes slots against fresh data (protecting against another tab on the same device taking the hour). If the selected time is no longer available, the user is returned to Act 03 with:
> “That hour just filled on this device. Pick another time and we’ll keep the rest as it is.”

---

## 4. Local data model (`src/lib/storage.js`)

```json
{
  "version": 1,
  "bookings": [
    {
      "id": "uuid-or-fallback",
      "reference": "CLS-ABC234",
      "serviceIds": ["signature-cut"],
      "addonIds": ["hot-towel-finish"],
      "barberId": "ren",
      "assignedBarberId": "ren",
      "date": "2026-12-20",
      "time": "11:00",
      "durationMin": 70,
      "total": 76,
      "name": "Alex Morgan",
      "email": "alex.morgan@example.com",
      "phone": "+44 7700 900123",
      "notes": "Soft taper on the sides…",
      "status": "saved",
      "createdAtISO": "2026-12-19T…Z"
    }
  ]
}
```

- **Key:** `celusa:bookings:v1`; intro seen flag uses `sessionStorage['celusa:intro-seen']`.
- **Reference alphabet:** `ABCDEFGHJKLMNPQRSTUVWXYZ23456789` (no ambiguous characters), generated with `crypto.getRandomValues`.
- **Price snapshot:** `total` and `durationMin` are stored on the booking so receipts remain accurate even if menu prices change later.
- **Sanitisation:** every loaded booking is validated field-by-field; invalid records are dropped and corrupt/unknown schema is cleared safely with a notice “We refreshed your local sittings.”
- **Unavailable storage:** a probe write/read detects blocked storage; a persistent banner explains sittings cannot be saved and confirmation is blocked with an inline error.
- **Multi-tab sync:** `window.addEventListener('storage', …)` reloads sittings when another tab updates the key.
- **Reset paths:** “Release chair” removes one booking; “Clear all local data” removes the key contents (leaving an empty valid store).
- **SSR-safe:** all storage helpers guard `typeof window === 'undefined'`; initial SSR/client render state is identical to avoid hydration mismatches.

---

## 5. Calendar-to-ICS export (`buildIcs` in `src/lib/utils.js`)

“Add to calendar” builds an RFC 5545 `.ics` file client-side and downloads it as `celusa-<reference>.ics`:

- `BEGIN:VCALENDAR` / `VERSION:2.0` / `PRODID:-//Celusa//Grooming Atelier//EN`
- `UID:<booking.id>@celusa.studio`, `DTSTAMP`, `DTSTART` / `DTEND` in UTC (zoned wall time converted through `Intl` for `Europe/London`, including BST/GMT offset)
- `SUMMARY:Celusa — <ritual + add-ons>`, `LOCATION:<full address>`, `DESCRIPTION` with reference and local-only note
- Line folding and iCalendar text escaping (`\`, `,`, `;`, newlines)

---

## 6. Validation, errors & honesty states

| Situation | Behaviour |
|---|---|
| No ritual selected on Act 01 | Inline form error “Choose a ritual to continue.” with `role="alert"` |
| No date/time on Act 03 | “Choose a day and time to continue.” |
| Missing name | “Please tell us your name so we know whose chair to warm.” |
| Missing / malformed email | “Please add an email address for your local receipt.” / “That email address doesn’t look quite right — check for a missing dot or letter.” |
| Consent unchecked | “Please confirm you’re happy for this sitting to be saved on this device.” |
| Storage blocked | Persistent banner + inline form error; confirmation refused; menu still browsable |
| Storage quota/error on save | Inline error explaining storage is unavailable |
| Corrupt/old schema | Safe reset + toast “We refreshed your local sittings.” |
| Slot taken in another tab | Return to Act 03 with “That hour just filled on this device…” |
| Release sitting / clear all | Inline confirm with explicit destructive button labels |
| Success screen | “Saved to this device · No data was sent to Celusa.” + ticket footer “Saved to this device only” + summary note |

**Copy is intentionally transparent:** the button says “Confirm my sitting”, not “Pay” or “Book with the salon”; the success screen explains the sitting lives in this browser only. Payment copy (“Payment is taken at the house. Nothing is charged online.”) is part of the concept data and can be changed in the Terms/FAQ content for a live salon.

---

## 7. Accessibility

- Step headings are focus targets (`tabIndex={-1}`); on step change the page scrolls to top and focus moves to the new heading.
- Success heading receives focus; success messages/toasts use `role="status"` / `aria-live="polite"`.
- Calendar days are real buttons with descriptive accessible names (`Saturday 19 December 2026 — 6 sittings available` / `— unavailable`) and disabled states.
- Time slot buttons expose the assigned barber in their accessible name when “First available” is active.
- Add-on checkboxes use visually hidden inputs with visible focus styling on the custom control via `:has(input:focus-visible)`.
- Consent checkbox uses visible label text + `aria-invalid` / `aria-describedby` error wiring.
- Drawer uses the shared Modal with focus trap, Escape to close, backdrop close and focus restoration.
- Form inputs use visible labels, 16px+ text, 54px minimum height, autocomplete attributes.
- Motion: CSS transitions only; reduced motion shortens transitions globally; no pin/GSAP on the booking page.
- axe-core scan on `/book/` reports **0 violations** (WCAG 2.2 AA + best-practice tags).

---

## 8. Visual system on `/book/`

- **Left sticky summary:** Ink surface with Oxblood/Cobalt/Saffron lacquer glow, low-opacity trailing ribbon, Seal, four-act progress list with emerald done / Saffron current / muted upcoming states, live rows and total.
- **Right flow:** Porcelain paper surface, Cobalt focus rings, Oxblood/Cobalt display headings, four-step colour progress bar (Oxblood → Emerald → Cobalt → Saffron).
- **Tickets:** `SittingCard` uses paper surface, Ink band, Oxblood serif ritual title, mono metadata grid, perforation comb rule and decorative barcode bars; compact variant in the drawer.
- **Responsive:** under 1024px the summary becomes a sticky collapsible bar; flows and cards stack; sticky bottom actions; success actions go full-width; drawer becomes full-width.
- **No cursor override:** the custom desktop cursor is intentionally not used on `/book/` to keep form interaction predictable.

---

## 9. State diagram

```text
Act 01 Ritual ──Continue──▶ Act 02 Artist ──Continue──▶ Act 03 Hour ──Continue──▶ Act 04 Details
     ▲                            ▲                            ▲                         │
     │ Edit ritual                │ Edit artist                │ Edit hour               │ Confirm
     └────────────────────────────┴────────────────────────────┴─────────────────────────┤
                                                                                         ▼
                                                                                 Success (step 4)
                                                                                 │ Add to calendar (.ics)
                                                                                 │ Book another → Act 01
                                                                                 └ View my sittings (drawer)
```

State variables in `src/BookingPage.jsx`: `step` (0–4), `serviceId`, `addonIds`, `barberId` (`'any'` or id), `dateKey`, `time`, `slotBarber`, `details`, `errors`, `slotError`, `successBooking`, `bookings`, `storageAvail`, `drawerOpen`, `activeCat`, `monthCursor`.

---

## 10. Test coverage

### Unit tests (`npm test` → `tests/availability.test.mjs`)
1. Monday closed → no slots.
2. Tuesday opens at 10:00 and respects the 60-minute last-booking cut-off (last start 19:00).
3. Statement Colour is bookable only with Sienna; Amara returns no slots for it.
4. Today's past slots respect the 60-minute minimum lead time.
5. Existing local booking blocks the same barber with a 15-minute buffer.
6. Add-ons extend duration and price.
7. `findNextAvailable` skips closed Monday to Tuesday 10:00.
8. `availabilityMap` covers exactly the 60-day window; closed days are 0.
9. Open-status label correctness for closed/opening states.
10. Formatters + ICS builder produce valid attendee-ready output.

### End-to-end checks (`node scripts/e2e-check.mjs`, Playwright + system Chrome)
Covers the full journey and edge paths:
- Menu overlay opens/closes with Escape.
- Service Ledger category switching and beard services count.
- Lookbook modal open/close.
- FAQ accordion state transitions.
- Before/After slider value → clip-path response.
- Privacy modal open.
- Booking empty summary → select ritual + add-on → total updates → Act 02 → Act 03 → slots appear → Act 04 → validation error → fill details → consent → success → reference format → localStorage persistence → ICS download → reload persistence → My sittings drawer → release chair → empty state.
- Reduced-motion smoke: hero title visible, no horizontal overflow.
- Zero console/page errors.

Run locally:
```bash
npm run dev                 # terminal 1
node scripts/e2e-check.mjs  # terminal 2
```
Docs screenshots can be regenerated after `npm run build` + `npm run preview -- --port 4173`:
```bash
node scripts/capture-docs.mjs
```

---

## 11. Customising for a real salon

Everything factual lives in `src/data/`:
- **Services / pricing / durations / barber eligibility** → `services.json`, `addons.json`.
- **Team / schedules** → `barbers.json` (`worksDays`: 0 = Sunday … 6 = Saturday).
- **Hours, booking rules, timezone, address, phone, email, socials, map** → `business.json`.
- **Policy copy** → `faqs.json`, Privacy/Terms strings in `src/sections/Footer.jsx`.
- **Brand / domain** → update `business.json.domain`, canonical/OG URLs in `index.html`, `book/index.html`, `entry-server.jsx`, `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`.

If the site is deployed for a real business with real bookings, replace the local-only confirmation with a real booking backend/API, add real authentication/admin handling, and update the Terms/Privacy copy and disclosures accordingly. The current build intentionally ships local-only because the brief is a static portfolio site.
