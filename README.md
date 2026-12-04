<div align="center">

# PromptForge

### One lazy sentence in. A twelve-section website build spec out.

Deterministic, template-based specs for AI coding agents — no LLM calls inside the forge.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Drizzle-4169E1?logo=postgresql&logoColor=white)](https://orm.drizzle.team/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![CI](https://github.com/Jithin-J-Nair/Prompt-Forge/actions/workflows/ci.yml/badge.svg)](https://github.com/Jithin-J-Nair/Prompt-Forge/actions/workflows/ci.yml)

**Live demo:** <!-- DEMO_URL --> _(not deployed yet — run locally with the quick start below)_

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Jithin-J-Nair/Prompt-Forge&env=DATABASE_URL&envDescription=PostgreSQL%20connection%20string%20(required)&project-name=promptforge&repository-name=Prompt-Forge)

</div>

---

<p align="center">
  <img src="docs/assets/demo.gif" alt="PromptForge: one-line brief becomes a full build spec" width="900">
</p>

<p align="center"><em>Type a one-line brief → watch the forge compile a full website build spec</em></p>

<p align="center">
  <img src="docs/assets/screenshots/home-hero.png" alt="PromptForge home" width="440">
  &nbsp;
  <img src="docs/assets/screenshots/spec-renderer.png" alt="Generated KINETIK fitness build spec" width="440">
</p>

---

## Why it exists

AI coding agents (Claude Code, Cursor, and friends) build better sites when you hand them a concrete contract — brand, tokens, pages, components, SEO, and a definition of done — instead of a vague “make me a gym site.”

PromptForge turns that vague sentence into the contract. It classifies your brief against **18 industry profiles**, then assembles a **12-section mega prompt** from templates and heuristics. The output is **deterministic**: same brief → same structure. The forge does **not** call an LLM or any external model API.

Paste the mega prompt into your coding agent and let *that* model do the building.

## Features

- **One-line → 12-section build spec** — mission, brand, design tokens, layout law, page blueprints, components, copy, motion, stack, SEO/a11y, backend, and definition of done
- **18 industry profiles** (+ generic fallback) — fitness, coffee, restaurant, SaaS, ecommerce, agency, portfolio, real estate, health, education, fintech, travel, beauty, events, AI product, music, nonprofit, legal
- **Deterministic engine** — keyword scoring + templates; no OpenAI/Anthropic/etc. keys required for generation
- **Definition of done with Lighthouse targets** — Performance ≥ 90, Accessibility = 100, SEO = 100 (mobile)
- **Saved spec library** — Postgres-backed history, permanent `/spec/[id]` pages, copy & download
- **Example sparks** — curated briefs for every industry so you can try the forge in seconds
- **Agent skill** — install `skills/promptforge` so Claude Code / Cursor can emit the same style of spec offline

## Quick start

Verified locally on Node 22 + PostgreSQL 16.

**Prerequisites:** Node.js 20.9+, npm, PostgreSQL 14+

```bash
git clone https://github.com/Jithin-J-Nair/Prompt-Forge.git
cd Prompt-Forge
npm install
cp .env.example .env
# edit DATABASE_URL if your Postgres user/db differ from the defaults
npx drizzle-kit push
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), then try the **Legacy forge** at [/forge](http://localhost:3000/forge) with:

```text
make a website for a gym
```

Smoke-check the API:

```bash
curl http://localhost:3000/api/health
# {"ok":true}

curl -X POST http://localhost:3000/api/enhance \
  -H "Content-Type: application/json" \
  -d '{"prompt":"make a website for a gym"}'
```

> Generation still returns a full spec if the DB insert fails (`ephemeral: true`). Saving to the library and `/api/health` need a working `DATABASE_URL`.

### Environment

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string for the app and `drizzle-kit` |

See [`.env.example`](.env.example). On Vercel, set `DATABASE_URL` to a hosted Postgres URL (Neon, Supabase, Vercel Postgres, etc.), then run `npx drizzle-kit push` against that database once before first traffic.

## Use the generated spec with Claude Code / Cursor

1. Forge a brief in the app (or generate one via the agent skill below).
2. Copy the **Mega Prompt** section (or download the saved markdown).
3. In a fresh project folder, open Claude Code or Cursor Agent and paste something like:

```text
Build this website from the attached specification. Treat every section as a
contract. Start with the tech stack and design tokens, then components, then
pages in the listed order. Stop when the Definition of Done checklist passes.

<paste mega prompt here>
```

4. Point the agent at the DoD / Lighthouse targets before you call the work finished.

## Install the PromptForge agent skill

The repo ships a Claude Code / Cursor-compatible skill that produces a PromptForge-style 12-section spec from a one-line idea — useful when you are already inside an agent session and do not want to open the web UI.

**Claude Code**

```bash
mkdir -p ~/.claude/skills
cp -R skills/promptforge ~/.claude/skills/promptforge
```

**Cursor**

```bash
mkdir -p .agents/skills
cp -R skills/promptforge .agents/skills/promptforge
```

Or clone this repo and reference `skills/promptforge/SKILL.md` from your agent’s skill path. Then ask:

```text
Using the promptforge skill, forge a build spec for: booking site for nine off-grid cabins
```

## Project structure

```text
.
├── src/
│   ├── app/                 # Next.js App Router pages + API routes
│   │   ├── api/enhance      # POST — forge a website build spec
│   │   ├── api/prompts      # saved spec library
│   │   ├── api/templates    # example briefs
│   │   ├── api/health       # DB health check
│   │   ├── forge/           # legacy 12-section forge UI
│   │   ├── library/         # saved specs
│   │   └── spec/[id]/       # permanent spec page
│   ├── components/          # UI
│   ├── db/                  # Drizzle schema + pool
│   └── lib/
│       ├── engine/          # industries + deterministic enhancer
│       ├── templates.ts     # example prompts
│       └── skillforge/      # expertise-package composer (separate path)
├── skills/promptforge/      # installable agent skill (this README)
├── docs/assets/             # screenshots + demo GIF
├── .env.example
├── drizzle.config.ts
└── vercel.json
```

### Main routes

| Route | Purpose |
| --- | --- |
| `/` | Landing |
| `/forge` | Twelve-section website build-spec forge |
| `/library` | Saved specifications |
| `/spec/[id]` | Permanent saved spec |
| `POST /api/enhance` | Generate + optionally persist a spec |

## Roadmap

- Auth + rate limiting before a public demo URL
- More industry profiles (see [good first issues](docs/good-first-issues.md))
- Export formats (Markdown download polish, Claude Projects / Cursor rules stubs)
- Stronger ephemeral/offline mode when Postgres is unavailable
- Live demo link once a hosted Postgres + Vercel deploy is wired

## Contributing

Contributions welcome — especially new industry profiles and docs polish.

1. Read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md)
2. Open an issue or grab one from [docs/good-first-issues.md](docs/good-first-issues.md)
3. Fork → branch → PR

## License

Released under the [MIT License](LICENSE).

Copyright (c) 2026 Jithin J Nair

---

<div align="center">

**PromptForge** · one sentence in, a build contract out.

</div>
