# Evaluation: can PromptForge specs drive Active Theory–level sites?

Honest grading of whether a coding agent (Claude Code / Cursor / Codex), given **only** the forged spec, could reasonably produce an award-bar immersive site: full-screen WebGL, custom shaders, cinematic scroll camera, seamless transitions, sound, micro-interactions, ~60fps on mid devices.

**Scale:** 1 = marketing brochure spec; 5 = strong production website contract; 8 = director-ready immersive contract; 10 = hand-authored studio bible with verified client facts and shot-perfect choreography.

> A high score means the **spec is sufficient as a build contract**, not that the agent will automatically win a public award. Execution quality, taste iteration, and real-device profiling still sit with the agent and human.

Client-specific reference prompts were used only as a private quality bar for this evaluation. **No client names, products, or geographies from that reference appear in PromptForge outputs.**

---

## Briefs

1. `immersive portfolio for a creative studio`
2. `product launch site for a sci-fi headphone`
3. `a gym website`

---

## Part A — Before (standard CLI, `--tier` default)

Generated with current `npm run forge -- "<brief>"` on `main` (standard mega prompt).

| Brief | Score | Verdict |
| --- | --- | --- |
| Creative studio portfolio | **3 / 10** | Solid agency marketing site. Hero concept is DOM/CSS parallax thumbnails, Framer Motion stack, case index pages. Almost nothing an agent needs for persistent WebGL, shaders, or camera flight. |
| Sci-fi headphone launch | **2 / 10** | Fell through to `generic` industry. Brand/tokens/pages exist, but no product-orbit 3D, no material theater, no launch choreography. |
| Gym website | **3 / 10** | Strong fitness brochure + booking contract. Motion is template scroll-reveals. No energy/route metaphor, no WebGL, no perf tiers for GPU. |

### What’s missing (standard tier)

| Gap | Studio | Headphone | Gym |
| --- | --- | --- | --- |
| Art direction / metaphor / narrative arc | Partial hero one-liner only | Missing | Missing |
| 3D scene design | Missing | Missing | Missing |
| Camera choreography (dolly/orbit/fly-through, eases, durations) | Missing | Missing | Missing |
| Transition grammar (WebGL route dissolves) | Black wipe mention only | Missing | Missing |
| Shader / post-processing recipes | Missing (Framer Motion) | Missing | Missing |
| Asset / procedural pipeline | Missing | Missing | Missing |
| Audio (off-by-default spatial/procedural) | Missing | Missing | Missing |
| GPU perf budgets + reduced-motion / no-WebGL fallbacks | a11y reduced-motion only | Same | Same |
| Phase 0 skill/toolchain bootstrap (verified installs) | Missing | Missing | Missing |
| Autonomous QA / Wow Audit ≥9 loop | Lighthouse DoD only | Same | Same |

**Average before: ~2.7 / 10** — excellent for conventional sites; not a director’s brief for immersive craft.

---

## Part B — What we built

Award mode (`--tier award` and `npm run forge -- award "<brief>" -o <dir>`):

- Deterministic **creative concept** picker (metaphor, world, narrative arc, rejected foils, art-direction law)
- **Technique library** (`data/award/techniques.json`) — named recipes (GPGPU particles, curl noise, SDF raymarch, fluid cursor, displacement transitions, product orbit, energy ribbons, …) selected from brief mood/industry
- **Storyboard / shot list** with per-shot camera moves, FOV, bank, technique IDs, DOM/audio/reduced-motion notes, draw-call budgets
- **Transition grammar**, **motion tokens**, **sound design**, **GPU tier budgets**
- **Phase 0 bootstrap** with GitHub skill repos and npm packages that were HTTP/npm-verified at authoring time
- **Wow Audit** + Playwright/Lighthouse self-check loop (≥9/10 gate)
- Workspace writer: `MASTER_PROMPT.md`, `CLAUDE.md`, `AGENTS.md`, `.cursor/rules`, install script, QA checklist
- UI toggle on `/forge`; API `tier: "award"`
- Still deterministic; optional LLM remains out-of-band BYO only

---

## Part C — After (`--tier award`)

| Brief | Concept picked | Signature techniques | Score | Why |
| --- | --- | --- | --- | --- |
| Creative studio portfolio | `constellation-atelier` | GPGPU particles, fluid cursor, curl noise, kinetic type | **8 / 10** | Real art direction + shot list + shader recipes + Phase 0 + Wow Audit. Agent can build an immersive portfolio world without inventing the system. Still lacks hand-tuned client facts and frame-perfect timing only a human pass adds. |
| Sci-fi headphone launch | `signal-object` | product orbit, SDF raymarch, selective bloom, spatial audio | **8 / 10** | Product-as-artifact chamber with explode-on-scrub and material theater. Industry detection is still `generic`, so commerce tables are thinner than a dedicated hardware profile — award layer compensates visually. |
| Gym website | `body-as-circuit` | energy ribbon, kinetic type, godrays-lite, bloom | **7.5 / 10** | Training-as-circuit metaphor with route ribbons and booking CTA preserved. Less “otherworldly” than studio/product briefs by nature; still a credible immersive fitness experience contract. |

**Average after: ~7.8 / 10**

### What improved

- Art direction, scene metaphor, and narrative arc are first-class
- Camera choreography is explicit per shot
- Shaders/post are recipe-level (uniforms, tier counts, chunk names)
- Transitions, audio, and GPU fallbacks are specified
- Agent toolchain install commands are concrete and verified
- Mandatory self-QA / Wow Audit prevents “ships when it renders”

### What a spec still cannot guarantee

1. **Taste in the last 10%** — bloom balance, easing anticipation, type-over-scene contrast need human/jury eyes (the Wow Audit *asks* for that; it doesn’t replace it).
2. **Real-device FPS** — SwiftShader CI ≠ a 2020 iGPU; agents must profile on hardware.
3. **Original art direction beyond the bank** — concepts are deterministic combinations; a studio art director can still out-invent the bank.
4. **Verified domain research** — award mode does not scrape client sites; if the brief is thin, copy stays template-grade.
5. **Agent compliance** — a weak model can ignore Phase 0 or skip the audit; the contract cannot force obedience.

---

## CLI smoke (clean tree)

```bash
npm install
npm run forge -- "immersive portfolio for a creative studio" --tier award -o /tmp/studio-award.md
npm run forge -- award "a gym website" -o /tmp/gym-workspace
```

Examples checked in under `examples/award/`.
