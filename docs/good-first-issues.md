# Good first issue drafts

Concrete, well-scoped starters for PromptForge. Open these as GitHub issues when ready (copy title + body). Prefer labeling with `good first issue`.

---

## 1. Add a Bookstore & Publishing industry profile

**Title:** `[industry] Add bookstore / publishing profile`

**Body:**

### Context
PromptForge’s deterministic forge picks from industry profiles in `src/lib/engine/industries.ts`. Bookstores, indie presses, and reading clubs currently fall through to `generic`.

### Acceptance criteria
- [ ] New profile `id: "bookstore"` (label e.g. `Bookstore & Publishing`) with keywords, brands, slogans, tones, mission, ≥1 palette, fonts, hero concepts, pages, components, headlines, CTAs, microcopy, schema, motion, tables, endpoints
- [ ] Aliases added if useful (`bookshop`, `indie press`, …)
- [ ] Example brief added to `EXAMPLE_PROMPTS` in `src/lib/templates.ts`
- [ ] `POST /api/enhance` with that brief returns `industryId: "bookstore"`
- [ ] Mega prompt sections feel bookish (events calendar, staff picks, etc.) — not SaaS leftovers
- [ ] `skills/promptforge/SKILL.md` profile table updated

### Files to touch
- `src/lib/engine/industries.ts`
- `src/lib/templates.ts`
- `skills/promptforge/SKILL.md`

---

## 2. Add a Pet Care / Veterinary industry profile

**Title:** `[industry] Add pet care / veterinary profile`

**Body:**

### Context
Pet clinics, groomers, and boarding services are a common one-liner category with no dedicated profile today.

### Acceptance criteria
- [ ] Profile `id: "pets"` (or `veterinary`) with full `Industry` fields
- [ ] Example brief in `EXAMPLE_PROMPTS` (e.g. calm modern vet clinic with online booking)
- [ ] Keyword detection wins over `health` for pet-specific briefs (“dog”, “vet”, “groomer”)
- [ ] Pages include booking / services / care team patterns
- [ ] Skill profile table updated

### Files to touch
- `src/lib/engine/industries.ts`
- `src/lib/templates.ts`
- `skills/promptforge/SKILL.md`

---

## 3. Add a Coworking / Workspace industry profile

**Title:** `[industry] Add coworking / workspace profile`

**Body:**

### Context
Coworking and shared-studio briefs currently miss a dedicated profile. Memberships, desk maps, and community calendars need their own vocabulary.

### Acceptance criteria
- [ ] Profile `id: "coworking"` with membership-oriented pages and components
- [ ] Palette/fonts feel spatial and architectural (not neon gym defaults)
- [ ] Example brief + successful industry detection
- [ ] Skill table updated

### Files to touch
- `src/lib/engine/industries.ts`
- `src/lib/templates.ts`
- `skills/promptforge/SKILL.md`

---

## 4. Surface ephemeral-spec banner when DB save fails

**Title:** `[ui] Show a clear banner when a forged spec is ephemeral`

**Body:**

### Context
`POST /api/enhance` returns `{ ephemeral: true, id: null }` when Postgres insert fails (`src/app/api/enhance/route.ts`). The forge UI should make that failure obvious so users know the library will not list the spec.

### Acceptance criteria
- [ ] When `ephemeral` is true, show a non-blocking banner/message near the forged result explaining that the spec was generated but not saved
- [ ] Message includes a short hint to check `DATABASE_URL` / Postgres
- [ ] Saved specs (`id` present) do not show the banner
- [ ] No change to the enhancement engine itself

### Files to touch
- `src/components/forge-console.tsx` (and possibly `src/lib/i18n/messages.ts` for En/Jp strings)

---

## 5. Add Markdown download for the mega prompt

**Title:** `[feat] Download mega prompt as .md from the forge result`

**Body:**

### Context
Users paste specs into Claude Code / Cursor. A one-click `.md` download reduces friction versus copy-only.

### Acceptance criteria
- [ ] After a successful forge, a **Download .md** control exports `spec.megaPrompt` (and a short YAML/front-matter or title header with brand + industry)
- [ ] Filename like `{brand-slug}-build-spec.md`
- [ ] Works for both persisted and ephemeral results
- [ ] Does not require new dependencies if `Blob` + anchor download is enough

### Files to touch
- `src/components/forge-console.tsx` and/or `src/components/spec-renderer.tsx`

---

## 6. Unit tests for industry detection

**Title:** `[test] Add unit tests for detectIndustry keyword scoring`

**Body:**

### Context
Industry selection is central and currently under-tested relative to SkillForge modules. Lock in regressions as profiles grow.

### Acceptance criteria
- [ ] New test file (e.g. `src/lib/engine/industries.test.ts` or next to `enhancer`) covering ≥10 briefs → expected `industryId`s
- [ ] Includes at least one `generic` fallback case
- [ ] `npm test` runs the new file (update `package.json` `test` script if needed)
- [ ] No network / DB requirements

### Files to touch
- `src/lib/engine/*` (export `detectIndustry` if it is not already exported)
- `package.json` (test script globs)

---

## 7. Document SkillForge vs Legacy forge in an FAQ

**Title:** `[docs] Add FAQ clarifying SkillForge compose vs Legacy forge`

**Body:**

### Context
The home page leads with SkillForge compose; the twelve-section website mega prompt lives under **Legacy forge** (`/forge`). Newcomers confuse the two paths.

### Acceptance criteria
- [ ] Short FAQ section in `README.md` **or** new `docs/faq.md` linked from the README
- [ ] Explains: both are deterministic / no external model calls; `/forge` → 12-section website build spec + library; `/skillforge` → expertise COOK package path
- [ ] Honest, no hype; no claim of internal LLM usage

### Files to touch
- `README.md` and/or `docs/faq.md`

---

## 8. Add empty-state illustration copy polish on `/library`

**Title:** `[ui] Improve empty library state with a forge CTA`

**Body:**

### Context
A fresh database shows an empty library. A warmer empty state that deep-links to `/forge` with a sample query helps first-run UX.

### Acceptance criteria
- [ ] When `prompts.length === 0`, show a short empty state (headline + one sentence + CTA to `/forge`)
- [ ] CTA can prefill via existing query-param behavior if present, otherwise plain `/forge`
- [ ] En + Jp strings via i18n messages
- [ ] No layout regression when the library has items

### Files to touch
- `src/components/library-view.tsx`
- `src/lib/i18n/messages.ts`

---

## Recommended GitHub repository topics for PromptForge

Add these on the repo **About** topics field:

`nextjs` · `typescript` · `postgresql` · `drizzle-orm` · `prompt-engineering` · `ai-agents` · `claude-code` · `cursor` · `build-spec` · `developer-tools` · `tailwindcss` · `open-source`

---

# New drafts (December 2026 audit — not yet opened)

Issues **#28–#35** already cover the eight drafts above. These five are additional, scoped starters identified in [docs/audit-2026-12.md](./audit-2026-12.md) and left undone on purpose.

---

## 9. Rename “Legacy forge” nav label to the product’s real name

**Title:** `[ux] Stop calling the website forge “Legacy”`

**Body:**

### Context
The twelve-section website mega prompt is the product people star PromptForge for, but the nav still labels it **Legacy forge** (`nav.legacyForge` in `src/lib/i18n/messages.ts`). That reads like deprecated UI and sends people to SkillForge by mistake.

### Acceptance criteria
- [ ] En + Jp nav/copy no longer say “Legacy” for `/forge`
- [ ] Prefer a clear label such as “Website forge” / “Build spec” (keep SkillForge compose distinct)
- [ ] Landing or forge intro one-liner updated if it still says “legacy”
- [ ] No route renames required for this issue

### Files to touch
- `src/lib/i18n/messages.ts`
- Possibly `src/components/chrome.tsx` / forge intro copy only if needed

---

## 10. Persist memory-store specs across `next dev` restarts via local SQLite

**Title:** `[feat] Optional SQLite file store when DATABASE_URL is unset`

**Body:**

### Context
Zero-config mode currently uses an in-process Map (`src/lib/store/memory.ts`). Specs disappear when the Next process restarts. A file-backed SQLite fallback would keep try-it mode durable without requiring Postgres.

### Acceptance criteria
- [ ] When `DATABASE_URL` is unset, store prompts in a local SQLite file (e.g. `.data/promptforge.sqlite`, gitignored)
- [ ] `/library` and `/spec/[id]` survive `npm run dev` restarts
- [ ] Postgres path unchanged when `DATABASE_URL` is set
- [ ] Document the file path in README + `.gitignore`
- [ ] Unit test covers save → restart simulation (new store instance reading the same file)

### Files to touch
- `src/lib/store/*`
- `.gitignore`, `README.md`, `package.json` (sqlite driver if needed)

---

## 11. Accessibility pass on the forged spec mega block

**Title:** `[a11y] Improve landmarks and skip link inside SpecRenderer`

**Body:**

### Context
The mega prompt is a large `<pre>` inside `src/components/spec-renderer.tsx`. Keyboard and screen-reader users benefit from clearer section landmarks and a skip control past the long markdown preview.

### Acceptance criteria
- [ ] Each numbered section uses a consistent heading level / `aria-labelledby` pattern
- [ ] “Skip to mega prompt” or “Skip past mega prompt” control available when the result is shown
- [ ] Focus ring remains visible on copy/download/export controls
- [ ] No visual redesign required — behavior/semantics only
- [ ] Manual keyboard check notes in the PR description

### Files to touch
- `src/components/spec-renderer.tsx`

---

## 12. Document CLI exit codes and add `--stdout-json` schema note

**Title:** `[docs] CLI reference for formats, exit codes, and JSON shape`

**Body:**

### Context
`src/cli/promptforge.ts` supports `-o`, `--format`, and `--json`, but README only shows happy-path examples. Agent wrappers and scripts need a short contract.

### Acceptance criteria
- [ ] New `docs/cli.md` (or README subsection) lists formats `mega|claude|agents|cursor`
- [ ] Documents exit codes: `0` success, `1` usage/validation error
- [ ] Documents `--json` top-level keys (`format`, `filename`, `industryId`, `brandName`, `export`, `spec`, …)
- [ ] Links from README Quick start

### Files to touch
- `docs/cli.md` and/or `README.md`

---

## 13. Show store mode (memory vs postgres) in the forge UI chrome

**Title:** `[ui] Surface active store mode near the forge result`

**Body:**

### Context
`/api/health` and enhance responses already expose `store: "memory" | "postgres"`. The UI never says which mode is active, so users cannot tell whether library entries will survive a restart.

### Acceptance criteria
- [ ] After a successful forge (or on forge page load via `/api/health`), show a quiet status line: e.g. “Saving to session memory” vs “Saving to Postgres”
- [ ] En + Jp strings via i18n
- [ ] Does not implement the ephemeral-failure banner from issue #31 (separate concern)
- [ ] No new dependencies

### Files to touch
- `src/components/forge-console.tsx`
- `src/lib/i18n/messages.ts`


---

# New drafts (adoption track — owner will open)

Six additional well-scoped starters. Do **not** overlap issues #33 (detectIndustry unit tests) or #35 (empty library state).

---

## 14. Wire `/score` into primary nav

**Title:** `[ux] Add Prompt score to primary navigation`

**Body:**

### Context
`/score` exposes the local prompt quality linter, but newcomers may only find it via docs.

### Acceptance criteria
- [ ] Primary nav (En + Jp) includes a “Score” (or equivalent) link to `/score`
- [ ] Active state works like other nav items
- [ ] Footer Surfaces list includes the same link
- [ ] No layout overflow on mobile nav

### Files to touch
- `src/components/chrome.tsx`
- `src/lib/i18n/messages.ts`

---

## 15. CLI `--version` flag

**Title:** `[cli] Print package version with --version / -V`

**Body:**

### Context
Published CLIs should answer `prompt-forge --version` with the `package.json` version for support and MCP debugging.

### Acceptance criteria
- [ ] `-V` / `--version` prints the semver from `package.json` and exits 0
- [ ] Works via `npx prompt-forge --version` and `npm run forge -- --version`
- [ ] Documented in `docs/cli.md` or README CLI section
- [ ] Unit or smoke assertion in CI (optional one-liner in existing CLI smoke step)

### Files to touch
- `src/cli/promptforge.ts`
- `README.md` or `docs/cli.md`

---

## 16. MCP tool schema snapshot test

**Title:** `[test] Snapshot MCP tool names and required fields`

**Body:**

### Context
`src/mcp/server.ts` advertises tools to clients. A lightweight test should lock tool names and required argument keys so renames do not silently break Cursor/Claude configs.

### Acceptance criteria
- [ ] Test asserts tools include `forge_prompt`, `list_industries`, `score_prompt`
- [ ] Asserts `forge_prompt` requires `brief` and `score_prompt` requires `prompt`
- [ ] No stdio server boot required (export a `TOOLS` constant or inspect handlers module)
- [ ] Added to `npm test` script

### Files to touch
- `src/mcp/*`
- `package.json` (test script)

---

## 17. Score API route for the web UI (optional POST)

**Title:** `[api] Add POST /api/score for prompt linting`

**Body:**

### Context
The `/score` page runs the linter in the browser today. A tiny POST route helps non-JS clients and keeps parity with `/api/enhance`.

### Acceptance criteria
- [ ] `POST /api/score` with `{ "prompt": "..." }` returns `{ score, grade, dimensions, suggestions, stats }`
- [ ] Rejects empty bodies with 400
- [ ] No persistence, no network, no API keys
- [ ] Simple test or curl example in docs

### Files to touch
- `src/app/api/score/route.ts`
- Docs snippet in `README.md` or `docs/cli.md`

---

## 18. Document `min-score` examples for the prompt-lint Action

**Title:** `[docs] Expand prompt-lint Action recipes (warn vs gate)`

**Body:**

### Context
[docs/prompt-lint-action.md](./prompt-lint-action.md) shows one PR-comment workflow. Teams need a “warn only” recipe vs a hard gate.

### Acceptance criteria
- [ ] Add a workflow example with `min-score: "0"` (summary only)
- [ ] Add a workflow example with `min-score: "70"` (fail job)
- [ ] Note that this Action is not enabled on PromptForge’s own CI by default
- [ ] Keep copy free of invented metrics

### Files to touch
- `docs/prompt-lint-action.md`

---

## 19. Example golden prompts for the scorer fixtures

**Title:** `[test] Add golden weak/strong prompt fixtures for the scorer`

**Body:**

### Context
`src/lib/score/prompt-score.test.ts` inlines samples. Extracting fixtures makes it easier for contributors to add regression cases.

### Acceptance criteria
- [ ] Move weak/strong samples to `src/lib/score/fixtures/` (or similar)
- [ ] Existing tests still assert weak ≪ strong and determinism
- [ ] One extra fixture that scores mid-range (document expected band, not a fake absolute)
- [ ] No network

### Files to touch
- `src/lib/score/*`
