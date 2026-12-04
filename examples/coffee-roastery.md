════════════════════════════════════════════════════════════════
  MEGA PROMPT — SIGNAL BEAN
  SIGNAL BEAN — Coffee & Café Build Spec
  Forged by PromptForge from the brief: "specialty coffee roastery with subscription shop"
  Deterministic template engine · no LLM was called to produce this file
════════════════════════════════════════════════════════════════

## Agent handoff

Paste this entire document into Claude Code, Cursor Agent, or a similar coding agent.
Execute in order: stack (§8) → tokens (§2) → components (§5) → pages (§4) → backend (§10).
Do not rename the brand, swap the palette, or invent extra marketing pages outside §4.
Stop when §11 Definition of Done is satisfied.

## 0 · MISSION BRIEF

Build a production-ready coffee & café web experience for "specialty coffee roastery with subscription shop".
Working brand: SIGNAL BEAN. North star: distinctive craft plus a clear primary conversion on the first viewport — not a generic template look.
Mission: SIGNAL BEAN exists to make third-wave coffee feel personal — every roast traceable, every pour deliberate, every visit the best ten minutes of someone's day. Brief locks: Must surface: subscription shop. Commerce path must support browse → product → cart → checkout without dead ends. Include a credible product surface (dashboard or demo) — not only a marketing shell.

Brief-derived constraints (non-negotiable):
- Must surface: subscription shop.
- Commerce path must support browse → product → cart → checkout without dead ends.
- Include a credible product surface (dashboard or demo) — not only a marketing shell.

────────────────────────────────────────────────────────────────

## 1 · BRAND IDENTITY

- Name: SIGNAL BEAN
- Slogan: "Serious coffee. Zero pretension."
- Tone of voice: WARM · ARTISANAL · INVITING · CRAFT · GROUNDED — every headline, error state and tooltip must pass through this filter.
- Logo direction: Wordmark: "SIGNAL BEAN" set in Fraunces uppercase, letter-spacing +0.08em. Glyph: a coffee bean seam forming a rising steam line — one shape, two colors max, legible from 16px favicon to 6m wall. Never place on busy photography without a scrim; clear space = x-height of the wordmark on all sides.

### Palette — "Paper & Espresso" (apply as CSS custom properties, never hardcode)

| Role | Hex | Usage note |
| --- | --- | --- |
| Background | #F4EDE3 | unbleached paper (light mode by default) |
| Surface | #FFFFFF | card white |
| Primary | #1C1410 | espresso ink |
| Secondary | #B4552D | terracotta |
| Text | #221A13 | soft black |

### Typography
- Display: Fraunces — headlines, hero, section titles (tight tracking -0.02em, line-height 1.02–1.08)
- Body: Inter — UI copy at 16–18px, line-height 1.55, max 68ch measure
- Mono: IBM Plex Mono — labels, numbers, prices, spec captions (12–13px, uppercase tracking 0.08–0.14em)
- Pairing note: High-contrast serif with optical sizing — artisanal without being rustic.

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
- Hero: 92–100svh, single h1 at clamp(2.75rem, 7vw, 6rem), one support paragraph (max 64ch), CTA cluster with exactly one filled primary action. Concept: Editorial split: giant Fraunces headline 'Roasted for the obsessed' beside a masonry of origin photos; live 'now brewing' ticker shows today's single origin.
- Section rhythm: eyebrow (mono, 12px, tracking 0.14em, uppercase) → h2 display (clamp(2rem, 4.5vw, 3.5rem)) → 18px lead → content grid; alternating media/text every other section.
- Cards sit on a 4px baseline grid, consistent 1px borders, corner radius from the md token; nothing decorative floats unless it moves with intent.
- Footer: full-bleed contrast block — big sign-off line, sitemap columns, local time/status line, legal row; email capture when the industry profile uses one.
- Z-index scale: base 0, sticky 10, nav 40, overlay 50, modal 60, toast 70 — documented, never improvised.

────────────────────────────────────────────────────────────────

## 4 · PAGE-BY-PAGE BUILD ORDER

### 1. Home  `/`
Purpose: Sell the ritual and route to menu or subscriptions (SIGNAL BEAN / specialty coffee roastery with subscription shop)
Sections (top → bottom):
   1) Sensory hero with steam loop
   2) Origin ticker (Ethiopia Guji — washed — notes of bergamot)
   3) Menu preview — top 6 drinks
   4) Subscription pitch with savings math
   5) Roast journal teaser
   6) Visit-us block with hours + map

### 2. Menu  `/menu`
Purpose: Full menu, readable like a printed card (SIGNAL BEAN / specialty coffee roastery with subscription shop)
Sections (top → bottom):
   1) Category tabs (Espresso / Filter / Cold / Pastry)
   2) Item rows with tasting-note chips
   3) Dietary icons
   4) 'Barista's pick' highlight

### 3. Subscriptions  `/subscribe`
Purpose: Recurring revenue engine (SIGNAL BEAN / specialty coffee roastery with subscription shop)
Sections (top → bottom):
   1) Plan builder: beans, grind, cadence
   2) Roast-profile quiz (4 questions)
   3) Savings calculator vs. café price
   4) Manage/subscribe flow

### 4. Our Roasts  `/roasts`
Purpose: Prove craft and traceability (SIGNAL BEAN / specialty coffee roastery with subscription shop)
Sections (top → bottom):
   1) Roast timeline (farm → cup)
   2) Current lots with altitude/varietal
   3) Cupping score dial
   4) Wholesale inquiry CTA

### 5. About  `/about`
Purpose: Build trust and tell the café story (SIGNAL BEAN / specialty coffee roastery with subscription shop)
Sections (top → bottom):
   1) Founder story
   2) The roastery in photos
   3) Meet the baristas
   4) Sustainability ledger

### 6. Contact  `/contact`
Purpose: Convert intent into a conversation (SIGNAL BEAN / specialty coffee roastery with subscription shop)
Sections (top → bottom):
   1) Two locations with hours
   2) Event / pop-up inquiries
   3) Wholesale form with MOQ note

────────────────────────────────────────────────────────────────

## 5 · COMPONENT SPECS

Build these as composable, typed components. Specs are contracts — hit every state described.

- **OriginTicker** — Horizontal ticker, 22s loop, items 'ETHIOPIA GUJI · washed · apricot/brown sugar' separated by dot glyphs; pauses on hover, mask-fades at edges.
- **MenuRow** — Dotted-leader layout (name ……… price), tasting-note chips in caramel, dietary glyphs; hover shifts row 4px right.
- **PlanBuilder** — 3-step wizard (beans → grind/size → cadence); live price recalculation with count-up; progress dots top-right.
- **CuppingDial** — Semicircle dial 0–100, needle eases to score on view; color gradient amber→terracotta.
- **HoursBlock** — Live 'Open now / Opens at 8AM' state from local time; today's row bolded.
- **RoastTimeline** — Horizontal scroll-jacked timeline, farm → mill → roast → cup; images parallax at 0.6 scroll speed.

────────────────────────────────────────────────────────────────

## 6 · COPY & CONTENT STRATEGY

Voice dial: warm / artisanal / inviting / craft / grounded. Rules: verbs over adjectives; numbers over adverbs; no lorem ipsum anywhere — write real, production copy for this exact brand.

Hero headline options (pick strongest, adapt, A/B):
- "Coffee worth waking up for — subscriptions worth staying for."
- "Traceable to the farm. Unforgettable in the cup — built for specialty coffee roastery with subscription shop."
- "Small batches. Big mornings."
- "The neighborhood's best ten minutes."

CTA labels:
- [Start a subscription]
- [See the menu]
- [Find your roast]
- [Get directions]

Microcopy bank (trust lines under CTAs, empty states, form helpers):
- Roasted Thursdays, shipped Fridays.
- Pause or skip anytime — no awkward emails.
- Now brewing: Ethiopia Guji, washed process
- Free shipping over $25.

────────────────────────────────────────────────────────────────

## 7 · INTERACTION & MOTION SCORE

- Steam wisps rise with 6s SVG path loop at 40% opacity
- Menu items cascade in at 40ms stagger
- Plan builder steps slide horizontally (spring, stiffness 180)
- Headline ink-bleed reveal: clip-path inset animates 700ms
- Cursor-adjacent grain turbulence intensifies subtly (pointer proximity)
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

- Title: SIGNAL BEAN — Serious coffee. Zero pretension.
- Description: SIGNAL BEAN exists to make third-wave coffee feel personal — every roast traceable, every pour deliberate, every visit the best ten minutes of someone's da
- Keywords: specialty coffee roastery with subscription shop, coffee & café, signal bean, specialty coffee roastery with subscription shop near me, best specialty coffee roastery with subscription shop
- Open Graph: Dynamic /og route (next/og ImageResponse) rendering brand name + slogan on the palette background; 1200×630; per-page variants for detail routes.
- Structured data: JSON-LD CafeOrCoffeeShop with name, description, url, sameAs, and industry-relevant properties (offers/aggregateRating where truthful).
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

Auth: Email magic-link only where accounts add value; otherwise keep it account-free.

Database tables (Drizzle schema):
- products (id, name, category, price_cents, notes, dietary)
- origins (id, country, region, process, altitude, score)
- subscriptions (id, email, plan, cadence, status)
- journal_posts (id, title, slug, body, published_at)
- locations (id, name, address, hours_json)

API endpoints (route handlers, Zod-validated, typed responses):
- GET /api/menu — grouped by category
- POST /api/subscriptions — create Stripe checkout session
- GET /api/origins/current — this week's roasts
- POST /api/wholesale — lead capture with validation
- GET /api/journal — paginated posts

────────────────────────────────────────────────────────────────

## 11 · DEFINITION OF DONE

1. All pages above render responsive (360px → 1920px) with zero horizontal overflow.
2. Lighthouse: Performance ≥ 90, Accessibility = 100, SEO = 100 on mobile emulation.
3. Every component in §5 exists with its specified states; zero placeholder copy; zero dead links.
4. All API endpoints return typed, validated JSON; errors return consistent { error } shapes with correct status codes.
5. Motion matches the §7 score exactly and collapses under prefers-reduced-motion.
6. The palette, spacing and radius tokens from §2 are the only values in use.

EXECUTE: Scaffold the stack in §8, implement the design system tokens first, then components §5, then pages §4 in order, wire §10 last. Treat every spec line as a contract. Begin now.
