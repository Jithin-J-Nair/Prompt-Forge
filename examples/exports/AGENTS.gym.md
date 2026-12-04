---
title: KINETIK — Fitness & Training Build Spec
brand: KINETIK
industry: fitness
brief: "make a website for a gym"
generated_by: PromptForge
deterministic: true
---
# KINETIK — build contract for coding agents (Cursor, Codex, and similar)

You are implementing a production website from a **PromptForge** build specification.
Treat every section below as a contract. Do not invent a different brand, palette, or page set.

## How to execute

1. Scaffold the stack listed in **§8 Technical Stack**.
2. Encode design tokens from **§2** before building UI chrome.
3. Implement components in **§5**, then pages in **§4** order.
4. Wire backend tables/endpoints from **§10** last.
5. Stop when **§11 Definition of Done** passes (including Lighthouse targets).

Raw brief: “make a website for a gym”
Industry: Fitness & Training (`fitness`) · confidence 79%

---
════════════════════════════════════════════════════════════════
  MEGA PROMPT — KINETIK
  KINETIK — Fitness & Training Build Spec
  Forged by PromptForge from the brief: "make a website for a gym"
  Deterministic template engine · no LLM was called to produce this file
════════════════════════════════════════════════════════════════

## Agent handoff

Paste this entire document into Claude Code, Cursor Agent, or a similar coding agent.
Execute in order: stack (§8) → tokens (§2) → components (§5) → pages (§4) → backend (§10).
Do not rename the brand, swap the palette, or invent extra marketing pages outside §4.
Stop when §11 Definition of Done is satisfied.

## 0 · MISSION BRIEF

Build a production-ready fitness & training web experience for "gym".
Working brand: KINETIK. North star: distinctive craft plus a clear primary conversion on the first viewport — not a generic template look.
Mission: KINETIK exists to turn casual members into committed athletes — programming, coaching and community fused into one relentless operating system for the body.

────────────────────────────────────────────────────────────────

## 1 · BRAND IDENTITY

- Name: KINETIK
- Slogan: "Sweat is just data leaving the body."
- Tone of voice: INTENSE · DISCIPLINED · MOTIVATIONAL · ATHLETIC · NO-NONSENSE — every headline, error state and tooltip must pass through this filter.
- Logo direction: Wordmark: "KINETIK" set in Space uppercase, letter-spacing +0.08em. Glyph: a kettlebell silhouette cut into a forward chevron — one shape, two colors max, legible from 16px favicon to 6m wall. Never place on busy photography without a scrim; clear space = x-height of the wordmark on all sides.

### Palette — "Midnight Sweat" (apply as CSS custom properties, never hardcode)

| Role | Hex | Usage note |
| --- | --- | --- |
| Background | #0A0A0C | near-black gym-floor ink |
| Surface | #141419 | cards, panels |
| Primary | #D8FF3E | acid volt — CTAs, energy |
| Secondary | #FF4D2E | heat accent for intensity |
| Text | #F4F4F2 | chalk white |

### Typography
- Display: Space Grotesk — headlines, hero, section titles (tight tracking -0.02em, line-height 1.02–1.08)
- Body: Inter — UI copy at 16–18px, line-height 1.55, max 68ch measure
- Mono: IBM Plex Mono — labels, numbers, prices, spec captions (12–13px, uppercase tracking 0.08–0.14em)
- Pairing note: Technical-athletic hybrid, great for data-heavy dashboards.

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
- Hero: 92–100svh, single h1 at clamp(2.75rem, 7vw, 6rem), one support paragraph (max 64ch), CTA cluster with exactly one filled primary action. Concept: Full-viewport loop of an athlete mid-lift at 0.5x speed, overlaid with a 3-line staggered headline (clamp 3.5rem–8rem), live class-count ticker, and a volt CTA with magnetic hover.
- Section rhythm: eyebrow (mono, 12px, tracking 0.14em, uppercase) → h2 display (clamp(2rem, 4.5vw, 3.5rem)) → 18px lead → content grid; alternating media/text every other section.
- Cards sit on a 4px baseline grid, consistent 1px borders, corner radius from the md token; nothing decorative floats unless it moves with intent.
- Footer: full-bleed contrast block — big sign-off line, sitemap columns, local time/status line, legal row; email capture when the industry profile uses one.
- Z-index scale: base 0, sticky 10, nav 40, overlay 50, modal 60, toast 70 — documented, never improvised.

────────────────────────────────────────────────────────────────

## 4 · PAGE-BY-PAGE BUILD ORDER

### 1. Home  `/`
Purpose: Convert visitors into trial signups in under 30 seconds (KINETIK / gym)
Sections (top → bottom):
   1) Kinetic hero with live occupancy ticker
   2) Marquee of disciplines (Strength / HIIT / Recovery)
   3) Programs preview — 3 cards with difficulty meter
   4) Coach spotlight carousel
   5) Transformation proof wall (before/after, verified)
   6) Pricing teaser — anchoring on the annual plan
   7) FAQ accordion
   8) Final CTA with sticky mobile bar

### 2. Programs  `/programs`
Purpose: Let users self-select into a training track (KINETIK / gym)
Sections (top → bottom):
   1) Filter bar: goal, level, days/week
   2) Program cards with week-map sparkline
   3) Comparison drawer
   4) Sticky 'Start this program' CTA

### 3. Schedule  `/schedule`
Purpose: Real-time class booking (KINETIK / gym)
Sections (top → bottom):
   1) 7-day timetable with slot capacity bars
   2) Coach filter chips
   3) One-tap book with optimism UI
   4) Waitlist flow when full

### 4. Coaches  `/coaches`
Purpose: Humanize the brand (KINETIK / gym)
Sections (top → bottom):
   1) Coach grid with specialty tags
   2) Detail modal: certs, PRs, philosophy
   3) Book-a-consult inline form

### 5. Pricing  `/pricing`
Purpose: Membership conversion (KINETIK / gym)
Sections (top → bottom):
   1) 3-tier pricing with annual toggle (save 20%)
   2) Feature comparison matrix
   3) Corporate/student rates
   4) Money-back guarantee banner

### 6. Member Dashboard  `/dashboard`
Purpose: Daily habit loop for members (KINETIK / gym)
Sections (top → bottom):
   1) Streak ring + next class countdown
   2) Weekly volume chart (kg lifted)
   3) Booked sessions list
   4) PR timeline feed
   5) Referral module

### 7. About  `/about`
Purpose: Build trust and tell the gym story (KINETIK / gym)
Sections (top → bottom):
   1) Origin story timeline
   2) Coach team wall
   3) Facility 360 gallery
   4) Values manifesto

### 8. Contact  `/contact`
Purpose: Convert intent into a conversation (KINETIK / gym)
Sections (top → bottom):
   1) Split layout: map + form
   2) Trial-class booking widget
   3) Response-time promise (under 2h)

────────────────────────────────────────────────────────────────

## 5 · COMPONENT SPECS

Build these as composable, typed components. Specs are contracts — hit every state described.

- **Navbar** — 72px sticky, blur(16px) over hero; logo left, 5 links center, volt 'Start trial' pill right; shrinks to 56px + solid bg after 80px scroll.
- **ProgramCard** — 4:5 image, difficulty meter (5 bars), meta row (dur/weeks/level), hover lifts 6px with image zoom 1.05 and border flare in volt.
- **ClassSlot** — Timetable cell showing time, coach, capacity bar; states: available / 3-left (amber) / full (ghosted + waitlist).
- **PricingTier** — Middle card escalated: 10% larger, volt border, 'Most popular' tag; toggle animates prices with a count-up tween.
- **StreakRing** — SVG progress ring (r=44, stroke 8), animated stroke-dashoffset on view; center shows streak days in Anton.
- **PRFeed** — Vertical timeline; each entry: lift icon, weight in mono 20px, date, tiny sparkline; new PRs pulse volt for 2s.
- **BookingModal** — Focus-trapped dialog, 480px, class summary + confirm; success fires confetti micro-burst (12 particles, 600ms).
- **CoachCard** — Grayscale portrait → color on hover; specialty tags; opens detail modal with scroll-lock.

────────────────────────────────────────────────────────────────

## 6 · COPY & CONTENT STRATEGY

Voice dial: intense / disciplined / motivational / athletic / no-nonsense. Rules: verbs over adjectives; numbers over adverbs; no lorem ipsum anywhere — write real, production copy for this exact brand.

Hero headline options (pick strongest, adapt, A/B):
- "Stop collecting memberships. Start collecting wins."
- "Every rep, tracked. Every class, full. Every member, retained."
- "The gym that programs you — not the other way around."
- "Serious training for people done with gimmicks."

CTA labels:
- [Start your 7-day trial]
- [Book a free assessment]
- [Claim your first class]
- [See the programs]

Microcopy bank (trust lines under CTAs, empty states, form helpers):
- No contracts. Cancel in two taps.
- 3 spots left in today's 6PM class
- Trusted by 2,400+ members in the neighborhood
- Your data stays yours — export anytime.

────────────────────────────────────────────────────────────────

## 7 · INTERACTION & MOTION SCORE

- Headline words slide up with 90ms stagger on load (ease-out-expo, 500ms)
- Marquee of disciplines scrolls at 40px/s, pauses on hover
- Capacity bars animate width on scroll into view (600ms, stagger 60ms)
- Pricing toggle: prices crossfade + count-up over 350ms
- Magnetic CTA: 0.3 pull factor, spring back stiffness 220 damping 18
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

- Title: KINETIK — Sweat is just data leaving the body.
- Description: KINETIK exists to turn casual members into committed athletes — programming, coaching and community fused into one relentless operating system for the body
- Keywords: gym, fitness & training, kinetik, gym near me, best gym
- Open Graph: Dynamic /og route (next/og ImageResponse) rendering brand name + slogan on the palette background; 1200×630; per-page variants for detail routes.
- Structured data: JSON-LD ExerciseGym with name, description, url, sameAs, and industry-relevant properties (offers/aggregateRating where truthful).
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

Auth: Email magic-link. Members see dashboard + bookings; coaches get an admin role for class management.

Database tables (Drizzle schema):
- members (id, name, email, plan_id, streak, joined_at)
- programs (id, title, level, weeks, days_per_week, goal)
- classes (id, program_id, coach_id, starts_at, capacity)
- bookings (id, class_id, member_id, status, created_at)
- coaches (id, name, specialty, bio, photo_url)
- prs (id, member_id, lift, weight_kg, logged_at)

API endpoints (route handlers, Zod-validated, typed responses):
- GET /api/classes?week= — timetable with remaining capacity
- POST /api/bookings — optimistic book, 409 when full
- DELETE /api/bookings/:id — cancel with 2h cutoff rule
- GET /api/members/:id/stats — streak + volume aggregates
- POST /api/trials — capture lead, fire welcome email

────────────────────────────────────────────────────────────────

## 11 · DEFINITION OF DONE

1. All pages above render responsive (360px → 1920px) with zero horizontal overflow.
2. Lighthouse: Performance ≥ 90, Accessibility = 100, SEO = 100 on mobile emulation.
3. Every component in §5 exists with its specified states; zero placeholder copy; zero dead links.
4. All API endpoints return typed, validated JSON; errors return consistent { error } shapes with correct status codes.
5. Motion matches the §7 score exactly and collapses under prefers-reduced-motion.
6. The palette, spacing and radius tokens from §2 are the only values in use.

EXECUTE: Scaffold the stack in §8, implement the design system tokens first, then components §5, then pages §4 in order, wire §10 last. Treat every spec line as a contract. Begin now.
