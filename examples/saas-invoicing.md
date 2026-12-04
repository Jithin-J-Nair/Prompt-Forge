════════════════════════════════════════════════════════════════
  MEGA PROMPT — LEDGERLY
  LEDGERLY — SaaS & Software Build Spec
  Forged by PromptForge from the brief: "SaaS dashboard for freelance invoicing called Ledgerly"
  Deterministic template engine · no LLM was called to produce this file
════════════════════════════════════════════════════════════════

## Agent handoff

Paste this entire document into Claude Code, Cursor Agent, or a similar coding agent.
Execute in order: stack (§8) → tokens (§2) → components (§5) → pages (§4) → backend (§10).
Do not rename the brand, swap the palette, or invent extra marketing pages outside §4.
Stop when §11 Definition of Done is satisfied.

## 0 · MISSION BRIEF

Build a production-ready saas & software web experience for "freelance invoicing".
Working brand: LEDGERLY. North star: distinctive craft plus a clear primary conversion on the first viewport — not a generic template look.
Mission: LEDGERLY turns scattered work into a single source of truth — real-time dashboards, opinionated workflows, and integrations that remove copy-paste from the job description. Brief locks: Include a credible product surface (dashboard or demo) — not only a marketing shell.

Brief-derived constraints (non-negotiable):
- Include a credible product surface (dashboard or demo) — not only a marketing shell.

────────────────────────────────────────────────────────────────

## 1 · BRAND IDENTITY

- Name: LEDGERLY
- Slogan: "Work, finally in one place."
- Tone of voice: PRECISE · ASSURED · TECHNICAL · MODERN · EFFICIENT — every headline, error state and tooltip must pass through this filter.
- Logo direction: Wordmark: "LEDGERLY" set in General uppercase, letter-spacing +0.08em. Glyph: a three stacked layers sliding into place — one shape, two colors max, legible from 16px favicon to 6m wall. Never place on busy photography without a scrim; clear space = x-height of the wordmark on all sides.

### Palette — "Terminal Chic" (apply as CSS custom properties, never hardcode)

| Role | Hex | Usage note |
| --- | --- | --- |
| Background | #09090B | console black |
| Surface | #121216 | panel |
| Primary | #7C6CFF | electric violet CTA |
| Secondary | #2EE6A8 | success mint |
| Text | #F4F4F6 | near-white |

### Typography
- Display: General Sans — headlines, hero, section titles (tight tracking -0.02em, line-height 1.02–1.08)
- Body: Inter — UI copy at 16–18px, line-height 1.55, max 68ch measure
- Mono: Geist Mono — labels, numbers, prices, spec captions (12–13px, uppercase tracking 0.08–0.14em)
- Pairing note: Neutral-but-confident B2B voice.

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
- Hero: 92–100svh, single h1 at clamp(2.75rem, 7vw, 6rem), one support paragraph (max 64ch), CTA cluster with exactly one filled primary action. Concept: Product-is-the-hero: a live, slightly-rotated dashboard screenshot (real UI, not stock) under a two-line headline; floating KPI chips orbit with gentle 8s float; CTA cluster + 'No credit card' microcopy.
- Section rhythm: eyebrow (mono, 12px, tracking 0.14em, uppercase) → h2 display (clamp(2rem, 4.5vw, 3.5rem)) → 18px lead → content grid; alternating media/text every other section.
- Cards sit on a 4px baseline grid, consistent 1px borders, corner radius from the md token; nothing decorative floats unless it moves with intent.
- Footer: full-bleed contrast block — big sign-off line, sitemap columns, local time/status line, legal row; email capture when the industry profile uses one.
- Z-index scale: base 0, sticky 10, nav 40, overlay 50, modal 60, toast 70 — documented, never improvised.

────────────────────────────────────────────────────────────────

## 4 · PAGE-BY-PAGE BUILD ORDER

### 1. Home  `/`
Purpose: Position the product and drive free-signup intent (LEDGERLY / freelance invoicing)
Sections (top → bottom):
   1) Product-led hero with live KPI chips
   2) Trusted-by logo cloud (monochrome)
   3) Problem → outcome narrative (3 beats)
   4) Feature grid with mini-UI previews
   5) Integration orbit (12 logos around product)
   6) Social proof: 3 quantified testimonials
   7) Pricing preview
   8) CTA band

### 2. Product  `/product`
Purpose: Deep-dive the core workflows (LEDGERLY / freelance invoicing)
Sections (top → bottom):
   1) Tabbed workflow explorer (real screenshots)
   2) Before/after metrics
   3) Security & compliance strip (SOC2, GDPR)
   4) Interactive sandbox iframe

### 3. Pricing  `/pricing`
Purpose: Self-serve conversion (LEDGERLY / freelance invoicing)
Sections (top → bottom):
   1) 3 tiers + enterprise, monthly/annual toggle
   2) Usage calculator slider
   3) Full comparison table (sticky header)
   4) FAQ focused on billing objections

### 4. Changelog  `/changelog`
Purpose: Signal shipping velocity (LEDGERLY / freelance invoicing)
Sections (top → bottom):
   1) Grouped releases by month
   2) Tag chips: New / Improved / Fixed
   3) Subscribe-by-email module

### 5. Docs  `/docs`
Purpose: Time-to-first-value under 10 minutes (LEDGERLY / freelance invoicing)
Sections (top → bottom):
   1) Sidebar tree + instant search (⌘K)
   2) Quickstart with copyable code blocks
   3) API reference tables
   4) Was-this-helpful footer

### 6. App Dashboard  `/app`
Purpose: The actual product shell (LEDGERLY / freelance invoicing)
Sections (top → bottom):
   1) Left rail nav (collapsible)
   2) Overview: stat cards + trend charts
   3) Data table with sort/filter/pagination
   4) Empty states with CTAs
   5) Command palette

### 7. Contact  `/contact`
Purpose: Convert intent into a conversation (LEDGERLY / freelance invoicing)
Sections (top → bottom):
   1) Book-a-demo calendar embed
   2) Sales vs. support routing
   3) Status page link

────────────────────────────────────────────────────────────────

## 5 · COMPONENT SPECS

Build these as composable, typed components. Specs are contracts — hit every state described.

- **Navbar** — 64px, translucent blur; Product dropdown (hover intent, 150ms delay); right: 'Sign in' ghost + violet 'Start free' solid; mobile: full-screen sheet.
- **KpiChip** — Mono-label + count-up number + sparkline; floats on 6–9s ease-in-out loops, phase-offset per chip.
- **FeatureCell** — Border-only bento cell; on hover an inner mini-UI animates (skeleton → resolved data, 900ms loop).
- **PricingToggle** — Segmented control; knob springs between M/A; prices crossfade with count-up; 'Save 20%' badge slides in.
- **LogoCloud** — 6–8 grayscale logos at 55% opacity → full on hover; subtle marquee on mobile.
- **CodeBlock** — Mono 13px, syntax theme matching palette, filename tab, copy button with 'Copied' morph; soft inner shadow.
- **DataTable** — Sticky header, row hover tint, sortable columns with arrow rotate, checkbox column for bulk actions, density toggle.
- **CommandPalette** — ⌘K overlay, fuzzy results in <100ms, group headers, keyboard nav (↑↓ Enter Esc), recent-items section.

────────────────────────────────────────────────────────────────

## 6 · COPY & CONTENT STRATEGY

Voice dial: precise / assured / technical / modern / efficient. Rules: verbs over adjectives; numbers over adverbs; no lorem ipsum anywhere — write real, production copy for this exact brand.

Hero headline options (pick strongest, adapt, A/B):
- "Your team's single source of truth — live by lunch."
- "Dashboards your CFO will actually open — built for freelance invoicing."
- "Automate the boring 80%. Keep the interesting 20%."
- "From chaos to clarity in one import."

CTA labels:
- [Start free — no card required]
- [Book a 15-min demo]
- [See it in action]
- [Import your data]

Microcopy bank (trust lines under CTAs, empty states, form helpers):
- Free up to 5 seats, forever.
- 2-minute setup · SOC 2 Type II
- Loved by 4,000+ teams at companies like Northwind and Acme
- Cancel anytime. Export everything.

────────────────────────────────────────────────────────────────

## 7 · INTERACTION & MOTION SCORE

- Bento cells reveal with 80ms stagger + 16px rise
- Mini-UI loops: skeleton shimmer 1.2s → data pop 300ms
- Chart lines draw on scroll (stroke-dashoffset, 900ms)
- Page transitions: 150ms fade — snappy, never precious
- Logo cloud scrolls 36s linear; button hovers scale 1.02 with 150ms ease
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

- Title: LEDGERLY — Work, finally in one place.
- Description: LEDGERLY turns scattered work into a single source of truth — real-time dashboards, opinionated workflows, and integrations that remove copy-paste from the
- Keywords: freelance invoicing, saas & software, ledgerly, freelance invoicing near me, best freelance invoicing
- Open Graph: Dynamic /og route (next/og ImageResponse) rendering brand name + slogan on the palette background; 1200×630; per-page variants for detail routes.
- Structured data: JSON-LD SoftwareApplication with name, description, url, sameAs, and industry-relevant properties (offers/aggregateRating where truthful).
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

Auth: Email magic-link + Google OAuth (Auth.js v5). Roles: owner / admin / member. Workspace-scoped sessions, 30-day refresh.

Database tables (Drizzle schema):
- users (id, email, name, role, created_at)
- workspaces (id, name, plan, seats)
- projects (id, workspace_id, title, status)
- events (id, project_id, type, payload_json, created_at)
- subscriptions (id, workspace_id, stripe_id, status)
- invites (id, email, role, token, expires_at)

API endpoints (route handlers, Zod-validated, typed responses):
- POST /api/auth/signup — email + magic link
- GET /api/metrics/overview — KPI aggregates (cached 60s)
- POST /api/projects/:id/import — CSV ingest job
- GET /api/events?cursor= — keyset-paginated feed
- POST /api/billing/checkout — Stripe session
- POST /api/webhooks/stripe — subscription sync

────────────────────────────────────────────────────────────────

## 11 · DEFINITION OF DONE

1. All pages above render responsive (360px → 1920px) with zero horizontal overflow.
2. Lighthouse: Performance ≥ 90, Accessibility = 100, SEO = 100 on mobile emulation.
3. Every component in §5 exists with its specified states; zero placeholder copy; zero dead links.
4. All API endpoints return typed, validated JSON; errors return consistent { error } shapes with correct status codes.
5. Motion matches the §7 score exactly and collapses under prefers-reduced-motion.
6. The palette, spacing and radius tokens from §2 are the only values in use.

EXECUTE: Scaffold the stack in §8, implement the design system tokens first, then components §5, then pages §4 in order, wire §10 last. Treat every spec line as a contract. Begin now.
