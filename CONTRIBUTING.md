# Contributing to PromptForge

Thanks for helping. This project stays useful when specs stay concrete, industry profiles stay opinionated, and the forge remains **deterministic** (no external LLM calls in the enhancement path).

## Code of conduct

Participation is governed by [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Development setup

Prerequisites: **Node.js 20.9+**, **npm**. PostgreSQL is optional (in-memory store when `DATABASE_URL` is unset).

```bash
git clone https://github.com/Jithin-J-Nair/Prompt-Forge.git
cd Prompt-Forge
npm install
npm run forge -- "make a website for a gym"   # no DB required
npm run dev                                   # UI + API on memory store
```

For a durable library across restarts:

```bash
cp .env.example .env
# set DATABASE_URL to your local Postgres
npx drizzle-kit push
npm run dev
```

Useful checks before you open a PR:

```bash
npm run lint
npm run typecheck
npm test
npm run forge -- "make a website for a gym" | head
npm run build
```

App entry points you will touch most often:

| Path | Role |
| --- | --- |
| `src/lib/engine/industries.ts` | Industry profiles |
| `src/lib/engine/enhancer.ts` | Spec assembly + mega prompt |
| `src/lib/export/formats.ts` | CLAUDE.md / AGENTS.md / Cursor exports |
| `src/cli/promptforge.ts` | CLI |
| `src/lib/templates.ts` | Example briefs on `/forge` |
| `src/app/api/enhance/route.ts` | Forge API |
| `skills/promptforge/SKILL.md` | Offline agent skill (keep section contract in sync) |

## How to add a new industry profile

1. Open `src/lib/engine/industries.ts`.
2. Copy an existing `Industry` object that is close in shape (e.g. `coffee` for hospitality, `saas` for product sites).
3. Choose a short **`id`** (lowercase, no spaces) and a human **`label`**.
4. Fill every field the type requires:
   - `keywords` — words that should win keyword scoring for this industry
   - `brands`, `slogans`, `tones`, `mission`
   - `palettes` (at least one named 5-role palette with hex + notes)
   - `fonts`, `heroConcepts`, `pages`, `components`
   - `headlines`, `ctas`, `microcopy`
   - `schema` (JSON-LD type hint), `motion`, `tables`, `endpoints`
5. Add any short aliases in the `ALIASES` map in the same file if people will type nicknames (“roastery”, “clinic”, etc.).
6. Add a matching example brief to `EXAMPLE_PROMPTS` in `src/lib/templates.ts`.
7. Manually verify:
   ```bash
   curl -X POST http://localhost:3000/api/enhance \
     -H "Content-Type: application/json" \
     -d '{"prompt":"YOUR EXAMPLE BRIEF"}'
   ```
   Confirm `industryId` matches your new profile and the mega prompt sections look industry-specific.
8. If you changed the offline skill’s profile table, update `skills/promptforge/SKILL.md` too.
9. Prefer opening an issue first for brand-new industries (use the **New industry profile** issue template).

### Profile quality bar

- Palettes and copy should feel native to the industry, not generic SaaS leftovers.
- Pages and components must be buildable by an agent in one sitting — avoid vaporware features.
- Do not add runtime calls to OpenAI, Anthropic, or other model APIs in the forge path.

## Code style

- **TypeScript** throughout; prefer explicit types at module boundaries.
- Match existing formatting and naming in the file you edit.
- Keep UI copy human and short; avoid hype words.
- No secrets in the repo — use `.env` (see `.env.example`).
- New behavior should come with a focused unit test when it lands near `src/lib/**` pure logic.

## Pull request process

1. Branch from `main` with a focused name (`feat/industry-bookstore`, `docs/readme-screenshots`, …).
2. Keep the PR scoped — one concern per PR when possible.
3. Fill out the PR template: what changed, how you tested, screenshots for UI.
4. Ensure `lint`, `typecheck`, `test`, and `build` pass locally (CI runs the same).
5. Link related issues.
6. Be ready to iterate on review comments.

## Docs and assets

- README screenshots/GIF live under `docs/assets/`.
- Good first issue drafts: `docs/good-first-issues.md`.
- Do not claim the product uses an internal LLM — it does not.

## Questions

Open a GitHub issue. For industry ideas, the dedicated template is the fastest path.
