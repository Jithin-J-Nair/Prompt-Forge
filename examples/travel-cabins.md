════════════════════════════════════════════════════════════════
  MEGA PROMPT — NORDLIGHT
  NORDLIGHT — Travel & Hospitality Build Spec
  Forged by PromptForge from the brief: "booking site for nine off-grid cabins in Iceland called Nordlight"
  Deterministic template engine · no LLM was called to produce this file
════════════════════════════════════════════════════════════════

## Agent handoff

Paste this entire document into Claude Code, Cursor Agent, or a similar coding agent.
Execute in order: stack (§8) → tokens (§2) → components (§5) → pages (§4) → backend (§10).
Do not rename the brand, swap the palette, or invent extra marketing pages outside §4.
Stop when §11 Definition of Done is satisfied.

## 0 · MISSION BRIEF

Build a production-ready travel & hospitality web experience for "nine off-grid cabins in Iceland".
Working brand: NORDLIGHT. North star: distinctive craft plus a clear primary conversion on the first viewport — not a generic template look.
Mission: NORDLIGHT sells the feeling before the flight — cinematic stays, honest availability, and a booking flow as calm as the destination. Brief locks: Honor the stated quantity: nine off-grid. Ground copy, SEO, and locale cues in Iceland called Nordlight. Primary conversion path is booking / scheduling — make availability obvious above the fold.

Brief-derived constraints (non-negotiable):
- Honor the stated quantity: nine off-grid.
- Ground copy, SEO, and locale cues in Iceland called Nordlight.
- Primary conversion path is booking / scheduling — make availability obvious above the fold.

────────────────────────────────────────────────────────────────

## 1 · BRAND IDENTITY

- Name: NORDLIGHT
- Slogan: "Go where the signal dies."
- Tone of voice: WISTFUL · CINEMATIC · UNHURRIED · SENSORY · PREMIUM — every headline, error state and tooltip must pass through this filter.
- Logo direction: Wordmark: "NORDLIGHT" set in Fraunces uppercase, letter-spacing +0.08em. Glyph: a compass needle pointing off-grid at 33° — one shape, two colors max, legible from 16px favicon to 6m wall. Never place on busy photography without a scrim; clear space = x-height of the wordmark on all sides.

### Palette — "Blue Hour" (apply as CSS custom properties, never hardcode)

| Role | Hex | Usage note |
| --- | --- | --- |
| Background | #0C1218 | blue-hour sky |
| Surface | #131C26 | dusk panel |
| Primary | #F0D9B5 | lamplight |
| Secondary | #6E8FB2 | distance blue |
| Text | #EBE6DA | linen |

### Typography
- Display: Fraunces / Canela-like — headlines, hero, section titles (tight tracking -0.02em, line-height 1.02–1.08)
- Body: Inter — UI copy at 16–18px, line-height 1.55, max 68ch measure
- Mono: IBM Plex Mono — labels, numbers, prices, spec captions (12–13px, uppercase tracking 0.08–0.14em)
- Pairing note: Travel-magazine serif with soft italics.

────────────────────────────────────────────────────────────────

## 2 · DESIGN SYSTEM TOKENS

- Spacing scale (px): 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128 — compose all padding, gaps and margins from this scale only.
- Radius tokens:
  - sm: 6px
  - md: 12px — cards, inputs
  - lg: 20px — modals, media
  - xl: 28px — hero panels
  - pill: 999px — buttons, chips
- Elevation:
  - sm: 0 1px 2px rgba(0,0,0,.4)
  - md: 0 4px 16px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.04)
  - lg: 0 12px 40px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.05)
  - glow: 0 0 24px {PRIMARY at 35%}, 0 0 80px {PRIMARY at 12%} — for the single most important CTA per viewport
- Grid: 12-column, 24px gutters on desktop (≥1024px); 4-column, 16px gutters on mobile; content max-width 1200px centered with 24px safe padding
- Breakpoints: sm 640px · md 768px · lg 1024px · xl 1280px · 2xl 1536px
- Containers: page shell px-6 md:px-10, max-w-[1200px] mx-auto; editorial longform max-w-[680px]; section vertical rhythm py-24 md:py-32
- States: default / hover (200ms ease-out) / active (scale .98) / focus-visible (2px ring) / disabled (40% opacity, no pointer events) — defined once, reused everywhere.

────────────────────────────────────────────────────────────────

## 3 · UX ARCHITECTURE & LAYOUT LAW

- Navbar: sticky top, bg/70 backdrop-blur-md, 64–72px tall, 1px bottom border using the line color; collapses height to 56px after 80px scroll.
- Hero: 92–100svh, single h1 at clamp(2.75rem, 7vw, 6rem), one support paragraph (max 64ch), CTA cluster with exactly one filled primary action. Concept: Postcard wall hero: 12 tilted polaroids drift slightly with pointer; headline in serif italic; each card deep-links to a stay.
- Section rhythm: eyebrow (mono, 12px, tracking 0.14em, uppercase) → h2 display (clamp(2rem, 4.5vw, 3.5rem)) → 18px lead → content grid; alternating media/text every other section.
- Cards sit on a 4px baseline grid, consistent 1px borders, corner radius from the md token; nothing decorative floats unless it moves with intent.
- Footer: full-bleed contrast block — big sign-off line, sitemap columns, local time/status line, legal row; email capture when the industry profile uses one.
- Z-index scale: base 0, sticky 10, nav 40, overlay 50, modal 60, toast 70 — documented, never improvised.

────────────────────────────────────────────────────────────────

## 4 · PAGE-BY-PAGE BUILD ORDER

### 1. Home  `/`
Purpose: Evoke, then book (NORDLIGHT / nine off-grid cabins in Iceland)
Sections (top → bottom):
   1) Cinematic footage hero + booking dock
   2) Stays rail: 5 properties
   3) Seasons block ('what it's like in October')
   4) Guest quotes, long-form pull style
   5) Journal teaser
   6) Email capture: 'The quiet list'

### 2. Stays  `/stays`
Purpose: Browse properties (NORDLIGHT / nine off-grid cabins in Iceland)
Sections (top → bottom):
   1) Filter: region, sleeps, vibe
   2) Stay cards with nightly rate + dates
   3) Map toggle
   4) Last-minute availability ribbon

### 3. Stay Detail  `/stays/[slug]`
Purpose: Decision page (NORDLIGHT / nine off-grid cabins in Iceland)
Sections (top → bottom):
   1) Gallery: 8 shots, full-bleed lightbox
   2) Availability calendar with seasonal pricing
   3) Amenities + honest 'good to know'
   4) Getting there: drive/fly times
   5) Booking widget (nights, guests, total live)
   6) Cancellation policy in plain words

### 4. Experiences  `/experiences`
Purpose: Add-on revenue (NORDLIGHT / nine off-grid cabins in Iceland)
Sections (top → bottom):
   1) Guided offerings per stay
   2) Seasonal calendar
   3) Bundle-at-booking upsell

### 5. About  `/about`
Purpose: Build trust and tell the retreat story (NORDLIGHT / nine off-grid cabins in Iceland)
Sections (top → bottom):
   1) Why we built this
   2) The land + stewardship
   3) The keepers (hosts)
   4) Press features

### 6. Contact  `/contact`
Purpose: Convert intent into a conversation (NORDLIGHT / nine off-grid cabins in Iceland)
Sections (top → bottom):
   1) Concierge email + hours
   2) Gift stays
   3) Buyout/full-property inquiries

────────────────────────────────────────────────────────────────

## 5 · COMPONENT SPECS

Build these as composable, typed components. Specs are contracts — hit every state described.

- **BookingDock** — Floating capsule: check-in/out dates (range calendar), guests stepper, 'Check availability'; total price resolves live after date selection.
- **StayCard** — 4:3 image, location mono caps, serif name, 'from $240/night'; hover: second image + available-this-month chip.
- **AvailabilityCal** — Two-month range view; booked nights struck; nightly price on hover; min-stay enforced with inline hint.
- **GalleryLightbox** — Keyboard-navigable (Esc/←/→), counter '3 / 8', blurred backdrop; loads next image eagerly.
- **SeasonBlock** — Four tabs (SPR/SUM/AUT/WIN) swapping imagery + 2-sentence mood copy + avg temps.
- **GuestQuote** — Long-form pull quote at 28px serif italic with guest name + stay date; rotates on an 8s auto-advance.

────────────────────────────────────────────────────────────────

## 6 · COPY & CONTENT STRATEGY

Voice dial: wistful / cinematic / unhurried / sensory / premium. Rules: verbs over adjectives; numbers over adverbs; no lorem ipsum anywhere — write real, production copy for this exact brand.

Hero headline options (pick strongest, adapt, A/B):
- "Nine cabins. Zero notifications."
- "Golden hour, included with every stay — built for nine off-grid cabins in Iceland."
- "The out-of-office starts here."
- "Silence, bookable by the night."

CTA labels:
- [Check availability]
- [See the stays]
- [Book the quiet]
- [Gift a stay]

Microcopy bank (trust lines under CTAs, empty states, form helpers):
- Free cancellation up to 14 days before.
- 2-night minimum. Worth every hour.
- Direct booking always saves 8% vs. platforms.
- Cell service: none. Wi-Fi: surprisingly decent.

────────────────────────────────────────────────────────────────

## 7 · INTERACTION & MOTION SCORE

- Hero footage plays at 0.75x speed with a slow 20s Ken Burns drift fallback
- Polaroids drift with pointer parallax at 0.4 depth
- Booking dock elevates with shadow on scroll past hero
- Gallery lightbox crossfades 180ms; captions fade-up
- Quote rotation crossfades over 800ms — unhurried
- All interactive elements: 200ms ease-out transitions; hover states must be visible within one frame of intent (no 500ms mysteries).
- Scroll reveals fire once, 24px rise + fade, 60ms stagger, when content is 20% in view.
- prefers-reduced-motion: instant content resolution, no parallax, no reveals, no autoplay.
- Focus-visible: 2px ring in the primary color with 2px offset on every actionable element.
- Touch: all targets ≥ 44×44px; hover-only affordances get tap equivalents.

────────────────────────────────────────────────────────────────

## 8 · TECHNICAL STACK (non-negotiable)

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | Next.js 15+ (App Router, React Server Components) | SSR/SSG per route for SEO-critical pages; streaming for data-heavy dashboards |
| Language | TypeScript (strict mode) | Spec-grade contracts across UI, API and DB |
| Styling | Tailwind CSS v4 (CSS-first @theme tokens) | Design tokens as code; the palette and spacing scale above map 1:1 |
| Motion | Framer Motion + CSS keyframes | Springs for physics-feel micro-interactions; CSS for loops and marquees |
| Icons | Lucide (stroke 1.5px) | Consistent geometric iconography; zero emoji in UI |
| Type | next/font (self-hosted Google Fonts) | No layout shift, no external font requests at runtime |
| Database | PostgreSQL + Drizzle ORM | Typed schema mirroring the tables below; drizzle-kit push for iteration |
| Media | next/image + AVIF/WebP, video facades | LCP under 2.5s is an acceptance criterion, not a wish |
| Deploy | Vercel (edge runtime for reads) | Preview deployments per PR; analytics + speed insights |

────────────────────────────────────────────────────────────────

## 9 · SEO & ACCESSIBILITY REQUIREMENTS

- Title: NORDLIGHT — Go where the signal dies.
- Description: NORDLIGHT sells the feeling before the flight — cinematic stays, honest availability, and a booking flow as calm as the destination.
- Keywords: nine off-grid cabins in Iceland, travel & hospitality, nordlight, nine off-grid cabins in Iceland near me, best nine off-grid cabins in Iceland
- Open Graph: Dynamic /og route (next/og ImageResponse) rendering brand name + slogan on the palette background; 1200×630; per-page variants for detail routes.
- Structured data: JSON-LD LodgingBusiness + Offer with name, description, url, sameAs, and industry-relevant properties (offers/aggregateRating where truthful).
- Plus: semantic sitemap.xml, robots.txt, canonical URLs, human-readable slugs, per-route metadata via the App Router metadata API.

Accessibility checklist (all must pass):
- WCAG 2.2 AA: every text/background pair ≥ 4.5:1 (verify the two accent-on-background pairs first)
- One h1 per page; logical h2→h3 ladder; landmarks: header/nav/main/footer on every route
- Full keyboard operation: nav menus, dialogs (focus-trapped), carousels, calendars, slot grids
- Form labels associated; errors announced via aria-live='polite'; no placeholder-as-label
- Skip-to-content link as the very first focusable element
- Meaningful alt text policy: descriptive for content imagery, empty alt only for pure decoration
- Motion: global prefers-reduced-motion media query collapse

────────────────────────────────────────────────────────────────

## 10 · BACKEND & DATA

Auth: No accounts required to book; magic-link 'my trips' area via booking email match.

Database tables (Drizzle schema):
- stays (id, slug, name, region, sleeps, base_rate_cents)
- stay_media (id, stay_id, url, caption, order)
- rate_calendar (id, stay_id, date, price_cents, min_stay)
- bookings (id, stay_id, guest_email, checkin, checkout, total_cents, status)
- experiences (id, stay_id, title, price_cents, season)

API endpoints (route handlers, Zod-validated, typed responses):
- GET /api/stays — cards + tonight-through-month availability
- GET /api/stays/:slug — aggregate incl. calendar
- POST /api/bookings — date-range lock + Stripe hold
- GET /api/availability?stay=&month=
- POST /api/gifts — gift-stay purchase

────────────────────────────────────────────────────────────────

## 11 · DEFINITION OF DONE

1. All pages above render responsive (360px → 1920px) with zero horizontal overflow.
2. Lighthouse: Performance ≥ 90, Accessibility = 100, SEO = 100 on mobile emulation.
3. Every component in §5 exists with its specified states; zero placeholder copy; zero dead links.
4. All API endpoints return typed, validated JSON; errors return consistent { error } shapes with correct status codes.
5. Motion matches the §7 score exactly and collapses under prefers-reduced-motion.
6. The palette, spacing and radius tokens from §2 are the only values in use.

EXECUTE: Scaffold the stack in §8, implement the design system tokens first, then components §5, then pages §4 in order, wire §10 last. Treat every spec line as a contract. Begin now.
