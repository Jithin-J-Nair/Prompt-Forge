---
name: promptforge
description: Turn a one-line website or product idea into a PromptForge-style 12-section build specification for AI coding agents. Use when the user asks to forge a mega prompt, build spec, website brief, or PromptForge-style contract from a short idea. Deterministic template-style output — do not invent that an LLM API was called.
---

# PromptForge skill

Produce a **PromptForge-style website build specification** from a short brief (typically under 400 characters). The real PromptForge app (`/forge`, `POST /api/enhance`) is a deterministic template engine — **no external LLM API**. When you use this skill, mirror that honesty: you are drafting a structured contract for another coding agent, not claiming the web app called a model.

## When to use

- User pastes a one-liner like “make a website for a gym” or “booking site for off-grid cabins”
- User asks for a mega prompt, build spec, agent handoff, or definition of done for a marketing/product site
- User wants industry-aware brand, tokens, pages, and components before coding starts

## Inputs

1. **Brief** (required) — the raw one-liner
2. **Industry hint** (optional) — if omitted, pick the best match from the profiles below
3. **Brand name** (optional) — if omitted, invent a short punchy brand consistent with the industry

## Industry profiles (match keywords → pick one)

Use exactly one of these ids/labels (same as the app’s `src/lib/engine/industries.ts`):

| id | label |
| --- | --- |
| `fitness` | Fitness & Training |
| `coffee` | Coffee & Café |
| `restaurant` | Restaurant & Dining |
| `saas` | SaaS & Software |
| `ecommerce` | E-Commerce & Fashion |
| `agency` | Agency & Creative Studio |
| `portfolio` | Personal Portfolio |
| `realestate` | Real Estate |
| `health` | Healthcare & Clinic |
| `education` | Education & E-Learning |
| `fintech` | Fintech & Finance |
| `travel` | Travel & Hospitality |
| `beauty` | Beauty, Salon & Spa |
| `events` | Events & Conferences |
| `ai` | AI Product |
| `music` | Music & Artist |
| `nonprofit` | Nonprofit & Cause |
| `legal` | Legal & Professional Services |
| `generic` | Modern Digital Product (fallback) |

## Output contract — emit all 12 sections

Write a single markdown document with these headings **in order**:

```markdown
# {BRAND} — {Industry label} Build Spec

> Raw brief: "{brief}"
> Industry: {label} (`{id}`)
> Stack target: Next.js App Router · TypeScript · Tailwind · PostgreSQL + Drizzle (unless the brief clearly needs another stack)

## 0 · MISSION BRIEF
## 1 · BRAND IDENTITY
## 2 · DESIGN SYSTEM TOKENS
## 3 · UX ARCHITECTURE & LAYOUT LAW
## 4 · PAGE-BY-PAGE BUILD ORDER
## 5 · COMPONENT SPECS
## 6 · COPY & CONTENT STRATEGY
## 7 · INTERACTION & MOTION SCORE
## 8 · TECHNICAL STACK (non-negotiable)
## 9 · SEO & ACCESSIBILITY REQUIREMENTS
## 10 · BACKEND & DATA
## 11 · DEFINITION OF DONE
```

### Section expectations

**0 · Mission brief** — One paragraph: who it is for, the job of the site, conversion goal, and what “done” means in product terms.

**1 · Brand identity** — Brand name, 3–5 tone words, mission sentence, logo direction (type treatment + one glyph idea), 1–2 slogan options.

**2 · Design system tokens** — Named palette (5 roles: Background, Surface, Primary, Secondary, Text) with hex + short notes; display/body/mono fonts; spacing scale (4–64); radius scale; shadow elevation notes. Prefer distinctive, industry-grounded palettes — not generic purple-on-white.

**3 · UX architecture & layout law** — Grid, max width, section rhythm, nav rules, mobile rules, and 4–6 non-negotiable layout laws (e.g. “hero is full-bleed; no card grid in the first viewport”).

**4 · Page-by-page build order** — Ordered list of routes with path, purpose, and section list. Typical marketing sites: Home, 2–4 product/content pages, About, Contact/Booking, Legal. Keep it buildable.

**5 · Component specs** — 6–10 reusable components with states (default/hover/focus/disabled/loading/empty as relevant). Be concrete enough for an agent to implement without guessing.

**6 · Copy & content strategy** — 3–5 headlines, 3 CTA labels, microcopy bank (trust lines, empty states, form helpers). Voice must match §1.

**7 · Interaction & motion score** — 5–8 motion/interaction beats. Explicitly require respect for `prefers-reduced-motion`.

**8 · Technical stack** — Table of Layer / Choice / Why. Default unless the brief forbids it: Next.js App Router, React, TypeScript, Tailwind, PostgreSQL, Drizzle ORM. Note hosting assumptions lightly.

**9 · SEO & accessibility** — Meta title/description pattern, keywords, OG note, JSON-LD type, plus a11y checklist (focus, contrast, labels, keyboard, landmarks).

**10 · Backend & data** — Auth approach, 4–8 tables, REST/route-handler endpoints with method + path. Keep scope proportional to the brief.

**11 · Definition of done** — Include at minimum:

1. Responsive 360px → 1920px, no horizontal overflow
2. **Lighthouse: Performance ≥ 90, Accessibility = 100, SEO = 100** (mobile emulation)
3. Every §5 component exists with specified states; no placeholder copy; no dead links
4. APIs return typed, validated JSON with consistent `{ error }` shapes
5. Motion matches §7 and collapses under `prefers-reduced-motion`
6. Only §2 tokens used for color/spacing/radius

End with: **EXECUTE** — scaffold §8 → tokens §2 → components §5 → pages §4 → wire §10.

## Style rules

- Be specific and opinionated; avoid filler and marketing hype
- Do **not** say the forge “used GPT/Claude/an LLM API” — this skill drafts a template-style contract
- Prefer real industry vernacular (gym floor, roast profiles, cabin booking windows, etc.)
- Keep the whole mega prompt paste-ready for Claude Code or Cursor

## Optional: point users at the app / CLI

No database required to try:

```text
Clone https://github.com/Jithin-J-Nair/Prompt-Forge
npm install
npm run forge -- "make a website for a gym"
npm run forge -- "…" --format claude -o CLAUDE.md
npm run forge -- "immersive portfolio for a creative studio" --tier award
npm run forge -- award "a gym website" -o ./workspaces/gym
npm run dev   # open /forge — Standard / Award toggle; in-memory store by default
```

Award tier (`--tier award`) adds art direction, WebGL storyboard, shader recipes, Phase 0 skill bootstrap, and a Wow Audit loop. Prefer the app/CLI for award output rather than freehanding those sections in chat.

Set `DATABASE_URL` and run `npx drizzle-kit push` only if you want a durable library across restarts.
