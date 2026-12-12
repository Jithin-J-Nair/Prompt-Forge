<div align="center">

# PromptForge

Turn a one-line brief into a twelve-section website build spec for AI coding agents.

The forge is deterministic (no LLM). It picks an industry profile, assembles the spec from templates, and scores the result locally from 0–100 with fix suggestions. An optional BYOK eval sends the raw brief and the forged spec through your OpenAI- or Anthropic-compatible key and checks whether that score agrees with a judge. The same engine runs in the browser, the CLI, and MCP.

UI chrome is English and Japanese.

曖昧な一文が十二セクションの構築仕様になります。

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-optional-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![CI](https://github.com/Jithin-J-Nair/Prompt-Forge/actions/workflows/ci.yml/badge.svg)](https://github.com/Jithin-J-Nair/Prompt-Forge/actions/workflows/ci.yml)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Jithin-J-Nair/Prompt-Forge&envDescription=Optional%20DATABASE_URL%20for%20durable%20library%20storage&project-name=promptforge&repository-name=Prompt-Forge)

**Live demo:** [prompt-forge-eta-six.vercel.app](https://prompt-forge-eta-six.vercel.app) — `/`, `/showcase`, `/playground`, `/forge`, `/score`, `/eval`

</div>

---

### CLI

The package name is `prompt-forge`. It is not on npm yet — publishing steps are in [docs/publishing.md](docs/publishing.md). From a clone:

```bash
git clone https://github.com/Jithin-J-Nair/Prompt-Forge.git
cd Prompt-Forge
npm install
npm run forge -- "make a website for a gym"
npm run forge -- score examples/fitness-gym.md
npm run forge -- mcp
# eval is optional and needs PROMPT_FORGE_API_KEY, OPENAI_API_KEY, or ANTHROPIC_API_KEY
# npm run forge -- eval "make a website for a gym"
```

`npm pack` builds a tarball you can install locally. After a public publish, the same commands are `npx prompt-forge …`.

### Showcase, playground, eval

- **`/`** — WebGL hero, typed brief→prompt demo ([performance budget](docs/performance-budget.md))
- **`/showcase`** — real engine outputs for **standard**, **mega**, and **award** tiers
- **`/playground`** — zero-setup forge (in-memory store, no API keys). Share via `?q=` / `?tier=award`
- **`/score`** — local 0–100 prompt linter (no network)
- **`/eval`** — BYOK before/after eval (key per request only; never stored)

Deploy on Vercel with zero environment variables. Optional `DATABASE_URL` enables a durable library. Eval never needs a server-side key.

---

<p align="center">
  <img src="docs/assets/demo.gif" alt="PromptForge: one-line brief becomes a full build spec" width="900">
</p>

<p align="center"><em>Type a one-line brief → watch the forge compile a full website build spec</em></p>

<p align="center">
  <img src="docs/assets/screenshots/home-hero.png" alt="PromptForge home WebGL hero" width="440">
  &nbsp;
  <img src="docs/assets/screenshots/showcase.png" alt="PromptForge showcase of real forged prompts" width="440">
</p>

---

## Why it exists

AI coding agents (Claude Code, Cursor, and friends) build better sites when you hand them a concrete contract — brand, tokens, pages, components, SEO, and a definition of done — instead of a vague “make me a gym site.”

PromptForge turns that vague sentence into the contract. It classifies your brief against **18 industry profiles**, then assembles a **12-section mega prompt** from templates and heuristics. The output is **deterministic**: same brief → same structure. The forge does **not** call an LLM or any external model API.

Paste the mega prompt into your coding agent — or export `CLAUDE.md` / `AGENTS.md` / a Cursor rule — and let *that* model do the building.

## Features

- **CLI** — `npm run forge -- "a gym website"` from a clone (binaries `prompt-forge` and `promptforge` once published); `--format claude|agents|cursor`
- **MCP server** — `npm run forge -- mcp` from a clone, or `npx prompt-forge mcp` after publish, with `forge_prompt`, `list_industries`, `score_prompt`, `eval_prompt` ([docs/mcp.md](docs/mcp.md))
- **SkillForge** — `/skillforge` composes a skill package from one project idea; the handoff can continue at `/promptforge` for the body prompt
- **Prompt score** — local 0–100 linter via `/score`, `npm run forge -- score <file.md>`, and MCP
- **BYOK eval** — `/eval`, `npm run forge -- eval`, MCP `eval_prompt`, and `npm run bench` — your key only; never stored; host costs stay at zero
- **Committed benchmark set** — [`benchmarks/prompts.json`](benchmarks/prompts.json) (~25 briefs). Run with a key to write `benchmarks/out/`; no fabricated scores in git
- **Award tier** — `--tier award` (or UI toggle) emits a director-style immersive WebGL contract; `award` writes a full agent workspace
- **Zero-config try-it** — `npm run dev` and Vercel deploy work without PostgreSQL or API keys (in-memory store). Set `DATABASE_URL` only when you want a durable library
- **Showcase + playground** — `/showcase` shows real forged prompts; `/playground` is shareable via query-string briefs
- **One-line → 12-section build spec** — mission, brand, design tokens, layout law, page blueprints, components, copy, motion, stack, SEO/a11y, backend, and definition of done
- **18 industry profiles** (+ generic fallback) — fitness, coffee, restaurant, SaaS, ecommerce, agency, portfolio, real estate, health, education, fintech, travel, beauty, events, AI product, music, nonprofit, legal
- **Deterministic engine** — keyword scoring + templates; forge itself never calls a model API
- **Agent exports** — copy/download mega markdown, plus CLAUDE.md, AGENTS.md, and Cursor `.mdc` wrappers
- **Example gallery** — real forged specs in [`examples/`](examples/) and award samples in [`examples/award/`](examples/award/)
- **Definition of done with Lighthouse targets** — Performance ≥ 90, Accessibility = 100, SEO = 100 (mobile)
- **Saved spec library** — memory store by default; Postgres when `DATABASE_URL` is set
- **Agent skill** — install `skills/promptforge` so Claude Code / Cursor can emit the same style of spec offline
- **Consumer GitHub Action** — [`.github/actions/prompt-lint`](docs/prompt-lint-action.md) (not enabled on this repo’s CI)

## Quick start (no database)

Node.js 20.9 or newer (`package.json` `engines` is `>=20`; CI runs Node 22). PostgreSQL is **optional**.

```bash
# from a clone (npm publish is still open — see docs/publishing.md):
git clone https://github.com/Jithin-J-Nair/Prompt-Forge.git
cd Prompt-Forge
npm install
npm run forge -- "make a website for a gym"
npm run forge -- "make a website for a gym" -o gym-spec.md
npm run forge -- "make a website for a gym" --format claude -o CLAUDE.md
npm run forge -- "immersive portfolio for a creative studio" --tier award -o award-spec.md
npm run forge -- award "a gym website" -o ./workspaces/gym
npm run forge -- score examples/fitness-gym.md
# BYOK eval / benchmark (optional — set PROMPT_FORGE_API_KEY,
# OPENAI_API_KEY, or ANTHROPIC_API_KEY; never commit the value):
# npm run forge -- eval "make a website for a gym"
# npm run bench -- --limit 2
npm run dev
```

Open [http://localhost:3000/playground](http://localhost:3000/playground) (or `/forge`) and try the same brief in the UI (Standard / Award toggle). Share with `?q=your+brief`. Score any prompt at [http://localhost:3000/score](http://localhost:3000/score). Run a BYOK before/after eval at [http://localhost:3000/eval](http://localhost:3000/eval).

```bash
curl http://localhost:3000/api/health
# {"ok":true,"store":"memory",...}

curl -X POST http://localhost:3000/api/enhance \
  -H "Content-Type: application/json" \
  -d '{"prompt":"make a website for a gym"}'
```

### Optional PostgreSQL (durable library)

```bash
cp .env.example .env
# set DATABASE_URL — see .env.example
npx drizzle-kit push
npm run dev
```

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | No | When set, library + `/spec/[id]` use Postgres. When unset, an in-memory store is used for the session. |
| `PROMPT_FORGE_API_KEY` | No | BYOK key for CLI/MCP eval and `npm run bench`. The `/eval` page sends a key per request and does not read this variable. |
| `OPENAI_API_KEY` | No | Fallback BYOK key for an OpenAI-compatible provider when `PROMPT_FORGE_API_KEY` is unset. |
| `ANTHROPIC_API_KEY` | No | Fallback BYOK key for an Anthropic-compatible provider when `PROMPT_FORGE_API_KEY` is unset. |

## Award tier (immersive / WebGL director specs)

Standard mode is for production marketing and product sites. **Award mode** is for when you want the coding agent to build a full-screen, scroll-driven WebGL experience — custom shaders, camera paths, transitions, sound, and a mandatory self-check loop — instead of a polished brochure.

```bash
npm run forge -- "product launch site for a sci-fi headphone" --tier award
npm run forge -- award "immersive portfolio for a creative studio" -o ./workspaces/studio
```

What award mode adds (still deterministic, still no LLM inside the forge):

- A **creative concept** (metaphor, world, narrative arc, rejected alternatives, art-direction rules)
- A **storyboard** with per-scene camera moves, easing, FOV, and DOM/audio notes
- A **technique library** pick (GPGPU particles, fluid cursor, SDF raymarch, product orbit, energy ribbons, …) so different briefs get different systems
- **Shader / post-processing recipes**, transition grammar, motion tokens, sound design
- **GPU performance tiers** plus reduced-motion and no-WebGL fallbacks
- **Phase 0** install commands for verified GitHub agent skills and npm packages (`three`, R3F, GSAP, Lenis, …)
- A **Wow Audit** gate (Playwright screenshots, Lighthouse, Awwwards-shaped scoring until scenes hit ≥ 9/10)

The `award` subcommand also writes `MASTER_PROMPT.md`, `CLAUDE.md`, `AGENTS.md`, `.cursor/rules`, `scripts/install-award-skills.sh`, and `qa/CHECKLIST.md` into a workspace folder.

Honest limit: a great spec raises the ceiling; it does not guarantee Site-of-the-Day results. The agent still has to execute, profile on real devices, and pass its own audit. See [docs/evaluation-award-level.md](docs/evaluation-award-level.md).

Optional LLM polish stays out of band: bring your own key in the *built site* if you want it; PromptForge generation never requires one.

## Use the generated spec with Claude Code / Cursor

1. Forge via CLI, UI, or the agent skill.
2. Copy the mega prompt, or download **CLAUDE.md** / **AGENTS.md** / a Cursor rule from the result.
3. In a fresh project folder, point your coding agent at the file and ask it to execute the Definition of Done.

```text
Build this website from the attached specification. Treat every section as a
contract. Start with the tech stack and design tokens, then components, then
pages in the listed order. Stop when the Definition of Done checklist passes.
```

## Install the PromptForge agent skill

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

Then ask:

```text
Using the promptforge skill, forge a build spec for: booking site for nine off-grid cabins
```

## Examples

Browse checked-in specs under [`examples/`](examples/) — gym, cabin booking, SaaS invoicing, clinic, coffee roastery — plus sample agent exports in [`examples/exports/`](examples/exports/).

## Project structure

```text
.
├── bin/promptforge.js       # CLI launcher
├── benchmarks/              # committed briefs; scores are not checked in
├── examples/                # forged mega prompts + agent exports
├── src/
│   ├── cli/promptforge.ts   # forge CLI
│   ├── mcp/                 # MCP tools (stdio)
│   ├── app/                 # Next.js App Router + API
│   ├── components/
│   ├── db/                  # Drizzle schema (optional Postgres)
│   └── lib/
│       ├── engine/          # industries + deterministic enhancer
│       ├── award/           # award-tier concept / storyboard / techniques
│       ├── score/           # local 0–100 linter
│       ├── eval/            # BYOK before/after eval
│       ├── export/          # CLAUDE.md / AGENTS.md / Cursor wrappers
│       ├── store/           # memory | postgres persistence
│       └── skillforge/      # expertise-package composer (separate path)
├── data/award/              # technique library JSON
├── skills/promptforge/      # installable agent skill
├── examples/award/          # award-tier sample specs
├── docs/evaluation-award-level.md
└── vercel.json
```

### Main routes

| Route | Purpose |
| --- | --- |
| `/` | Landing |
| `/playground` | Zero-setup forge; share with `?q=` and `?tier=` |
| `/showcase` | Real engine outputs for standard, mega, and award |
| `/forge` | Twelve-section website build-spec forge |
| `/score` | Local prompt quality linter (0–100) |
| `/eval` | BYOK before/after eval |
| `/skillforge` | Skill-package composer |
| `/promptforge` | Body prompt after a SkillForge handoff |
| `/library` | Saved specifications |
| `/spec/[id]` | Spec page (memory or Postgres) |
| `POST /api/enhance` | Generate + persist a spec |

### MCP (Cursor / Claude)

```json
{
  "mcpServers": {
    "prompt-forge": {
      "command": "npx",
      "args": ["-y", "prompt-forge", "mcp"]
    }
  }
}
```

The `npx` snippet works after `prompt-forge` is published. Until then, use the local checkout config in [docs/mcp.md](docs/mcp.md). Full snippets for Cursor, Claude Code, and Claude Desktop are in that doc. Publishing steps: [docs/publishing.md](docs/publishing.md).

## Roadmap

See [ROADMAP.md](ROADMAP.md). Short version: ship npm `1.0.0`, deploy the demo, grow industry profiles and the award technique bank — without requiring an LLM inside the forge.

## Star history

If this forge saves you a prompt-engineering afternoon, a star helps other builders find it.

[![Star History Chart](https://api.star-history.com/svg?repos=Jithin-J-Nair/Prompt-Forge&type=Date)](https://star-history.com/#Jithin-J-Nair/Prompt-Forge&Date)

## Contributing

Contributions welcome — especially new industry profiles and docs polish.

1. Read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md)
2. Open an issue or grab one from [docs/good-first-issues.md](docs/good-first-issues.md)
3. Fork → branch → PR

Security reports go through a private GitHub Security Advisory ([SECURITY.md](SECURITY.md)), not a public issue.

See the December 2026 adoption audit: [docs/audit-2026-12.md](docs/audit-2026-12.md). Changelog: [CHANGELOG.md](CHANGELOG.md).

## License

Released under the [MIT License](LICENSE).

Copyright (c) 2026 Jithin J Nair

## Author

Built by [Jithin J Nair](https://github.com/Jithin-J-Nair).

---

<div align="center">

**PromptForge** · one sentence in, a build contract out.

</div>
