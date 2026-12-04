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
