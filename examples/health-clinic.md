════════════════════════════════════════════════════════════════
  MEGA PROMPT — EVERWELL
  EVERWELL — Healthcare & Clinic Build Spec
  Forged by PromptForge from the brief: "modern dental clinic landing page with online booking"
  Deterministic template engine · no LLM was called to produce this file
════════════════════════════════════════════════════════════════

## Agent handoff

Paste this entire document into Claude Code, Cursor Agent, or a similar coding agent.
Execute in order: stack (§8) → tokens (§2) → components (§5) → pages (§4) → backend (§10).
Do not rename the brand, swap the palette, or invent extra marketing pages outside §4.
Stop when §11 Definition of Done is satisfied.

## 0 · MISSION BRIEF

Build a production-ready healthcare & clinic web experience for "modern dental clinic with online booking".
Working brand: EVERWELL. North star: distinctive craft plus a clear primary conversion on the first viewport — not a generic template look.
Mission: EVERWELL removes the anxiety from healthcare — transparent pricing, same-week appointments, and an online experience as calm as the waiting room wishes it were. Brief locks: Must surface: online booking. Primary conversion path is booking / scheduling — make availability obvious above the fold.

Brief-derived constraints (non-negotiable):
- Must surface: online booking.
- Primary conversion path is booking / scheduling — make availability obvious above the fold.

────────────────────────────────────────────────────────────────

## 1 · BRAND IDENTITY

- Name: EVERWELL
- Slogan: "Modern medicine, human pace."
- Tone of voice: CALMING · REASSURING · PRECISE · WARM · CLINICAL-BUT-KIND — every headline, error state and tooltip must pass through this filter.
- Logo direction: Wordmark: "EVERWELL" set in General uppercase, letter-spacing +0.08em. Glyph: a pulse line folding into a cross — one shape, two colors max, legible from 16px favicon to 6m wall. Never place on busy photography without a scrim; clear space = x-height of the wordmark on all sides.

### Palette — "Sage & Linen" (apply as CSS custom properties, never hardcode)

| Role | Hex | Usage note |
| --- | --- | --- |
| Background | #F6F6F1 | linen (light-first) |
| Surface | #FFFFFF | exam-white card |
| Primary | #2F5D50 | sage authority |
| Secondary | #E4B87E | warm sand |
| Text | #24352F | deep pine |

### Typography
- Display: General Sans — headlines, hero, section titles (tight tracking -0.02em, line-height 1.02–1.08)
- Body: Inter — UI copy at 16–18px, line-height 1.55, max 68ch measure
- Mono: JetBrains Mono — labels, numbers, prices, spec captions (12–13px, uppercase tracking 0.08–0.14em)
- Pairing note: Clean clinical modernism.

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
  - sm: 0 1px 2px rgba(16,16,16,.06)
  - md: 0 4px 16px rgba(16,16,16,.08)
  - lg: 0 16px 48px rgba(16,16,16,.12)
  - ring: 0 0 0 1px rgba(16,16,16,.06) — default card treatment; shadows earn their place
- Grid: 12-column, 24px gutters on desktop (≥1024px); 4-column, 16px gutters on mobile; content max-width 1200px centered with 24px safe padding
- Breakpoints: sm 640px · md 768px · lg 1024px · xl 1280px · 2xl 1536px
- Containers: page shell px-6 md:px-10, max-w-[1200px] mx-auto; editorial longform max-w-[680px]; section vertical rhythm py-24 md:py-32
- States: default / hover (200ms ease-out) / active (scale .98) / focus-visible (2px ring) / disabled (40% opacity, no pointer events) — defined once, reused everywhere.

────────────────────────────────────────────────────────────────

## 3 · UX ARCHITECTURE & LAYOUT LAW

- Navbar: sticky top, bg/80 backdrop-blur, 64–72px tall, 1px bottom border using the line color; collapses height to 56px after 80px scroll.
- Hero: 92–100svh, single h1 at clamp(2.75rem, 7vw, 6rem), one support paragraph (max 64ch), CTA cluster with exactly one filled primary action. Concept: Calm authority hero: soft morning-light photo of the care team, headline 'Care that starts with calm', immediate appointment CTA + same-week availability chip; insurance logos sit quietly below.
- Section rhythm: eyebrow (mono, 12px, tracking 0.14em, uppercase) → h2 display (clamp(2rem, 4.5vw, 3.5rem)) → 18px lead → content grid; alternating media/text every other section.
- Cards sit on a 4px baseline grid, consistent 1px borders, corner radius from the md token; nothing decorative floats unless it moves with intent.
- Footer: full-bleed contrast block — big sign-off line, sitemap columns, local time/status line, legal row; email capture when the industry profile uses one.
- Z-index scale: base 0, sticky 10, nav 40, overlay 50, modal 60, toast 70 — documented, never improvised.

────────────────────────────────────────────────────────────────

## 4 · PAGE-BY-PAGE BUILD ORDER

### 1. Home  `/`
Purpose: Reassure, then book (EVERWELL / modern dental clinic with online booking)
Sections (top → bottom):
   1) Calm hero with next-available pill
   2) Insurance accepted strip
   3) Services grid (icons, plain language)
   4) Meet the clinicians
   5) Patient stories (consented, real)
   6) Pricing transparency table
   7) Booking CTA + phone alternative

### 2. Services  `/services`
Purpose: Plain-language care menu (EVERWELL / modern dental clinic with online booking)
Sections (top → bottom):
   1) Service cards: what it is, who it's for, price range
   2) What-to-expect timeline per service
   3) FAQ per treatment

### 3. Book  `/book`
Purpose: Appointment in under 90 seconds (EVERWELL / modern dental clinic with online booking)
Sections (top → bottom):
   1) Reason-for-visit select
   2) Clinician or 'first available'
   3) Time-slot grid
   4) Insurance/self-pay choice
   5) Confirmation + prep instructions

### 4. Team  `/team`
Purpose: Trust the humans (EVERWELL / modern dental clinic with online booking)
Sections (top → bottom):
   1) Clinician cards with credentials
   2) Filter by specialty/language
   3) Bio modal with care philosophy

### 5. Patient Portal  `/portal`
Purpose: Post-visit self-service (EVERWELL / modern dental clinic with online booking)
Sections (top → bottom):
   1) Upcoming appointments
   2) Forms before visit
   3) Results with clinician notes
   4) Secure messages
   5) Refill requests

### 6. Contact  `/contact`
Purpose: Convert intent into a conversation (EVERWELL / modern dental clinic with online booking)
Sections (top → bottom):
   1) Locations with parking/transit notes
   2) Urgent-care hours banner
   3) Accessibility services list

────────────────────────────────────────────────────────────────

## 5 · COMPONENT SPECS

Build these as composable, typed components. Specs are contracts — hit every state described.

- **NextAvailablePill** — Live chip 'Next available · Tue 10:40' with soft pulse; click jumps into the booking flow pre-filtered.
- **ServiceCard** — Icon + plain-language name + one-line purpose + price range in mono; expands to what-to-expect timeline.
- **SlotGrid** — Day columns × time rows; unavailable slots ghosted; selected state fills sage with check; keyboard navigable grid.
- **ClinicianCard** — Consistent portrait crop, credential line (MD, FACP), language tags, 'first available with Dr. X' datum.
- **InsuranceStrip** — Accepted insurer logos at 60% opacity; 'Don't see yours?' link opens coverage checker.
- **PrepChecklist** — Confirmation panel: forms to fill, fasting instructions, what to bring; printable + emailed.

────────────────────────────────────────────────────────────────

## 6 · COPY & CONTENT STRATEGY

Voice dial: calming / reassuring / precise / warm / clinical-but-kind. Rules: verbs over adjectives; numbers over adverbs; no lorem ipsum anywhere — write real, production copy for this exact brand.

Hero headline options (pick strongest, adapt, A/B):
- "Healthcare that books like a restaurant."
- "Same-week appointments. Transparent prices. Real humans — built for modern dental clinic with online booking."
- "Your first visit, minus the unknowns."
- "Care designed around your calendar."

CTA labels:
- [Book an appointment]
- [Check insurance coverage]
- [Meet the clinicians]
- [Call the clinic]

Microcopy bank (trust lines under CTAs, empty states, form helpers):
- Most patients are seen within 5 days.
- Transparent self-pay pricing — no surprise bills.
- HIPAA-conscious by design. Your data stays yours.
- Running late? Tell us in one tap.

────────────────────────────────────────────────────────────────

## 7 · INTERACTION & MOTION SCORE

- Gentle 3s breathing-slow pulse on hero availability pill
- Form steps crossfade 200ms — healthcare UI never startles
- Skeleton → content resolves under 400ms with no layout shift
- Card hovers: 2px lift only; this palette whispers
- All motion honors prefers-reduced-motion immediately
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

- Title: EVERWELL — Modern medicine, human pace.
- Description: EVERWELL removes the anxiety from healthcare — transparent pricing, same-week appointments, and an online experience as calm as the waiting room wishes it 
- Keywords: modern dental clinic with online booking, healthcare & clinic, everwell, modern dental clinic with online booking near me, best modern dental clinic with online booking
- Open Graph: Dynamic /og route (next/og ImageResponse) rendering brand name + slogan on the palette background; 1200×630; per-page variants for detail routes.
- Structured data: JSON-LD MedicalClinic with name, description, url, sameAs, and industry-relevant properties (offers/aggregateRating where truthful).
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

Auth: Email magic-link with short 15-min sessions for the portal; no third-party OAuth on health data. HIPAA-conscious session storage.

Database tables (Drizzle schema):
- patients (id, name, dob, email, insurance_id)
- clinicians (id, name, specialty, languages, photo)
- services (id, name, duration_min, price_cents)
- appointments (id, patient_id, clinician_id, service_id, starts_at, status)
- availability (id, clinician_id, weekday, start, end)
- messages (id, thread_id, sender, body, created_at)

API endpoints (route handlers, Zod-validated, typed responses):
- GET /api/availability?service= — next slots, cached 30s
- POST /api/appointments — double-book-safe (unique slot lock)
- GET /api/clinicians?specialty=
- POST /api/portal/forms — pre-visit intake
- POST /api/coverage-check — insurance eligibility lookup

────────────────────────────────────────────────────────────────

## 11 · DEFINITION OF DONE

1. All pages above render responsive (360px → 1920px) with zero horizontal overflow.
2. Lighthouse: Performance ≥ 90, Accessibility = 100, SEO = 100 on mobile emulation.
3. Every component in §5 exists with its specified states; zero placeholder copy; zero dead links.
4. All API endpoints return typed, validated JSON; errors return consistent { error } shapes with correct status codes.
5. Motion matches the §7 score exactly and collapses under prefers-reduced-motion.
6. The palette, spacing and radius tokens from §2 are the only values in use.

EXECUTE: Scaffold the stack in §8, implement the design system tokens first, then components §5, then pages §4 in order, wire §10 last. Treat every spec line as a contract. Begin now.
