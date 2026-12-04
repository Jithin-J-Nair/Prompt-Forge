════════════════════════════════════════════════════════════════
  AWARD-TIER MASTER BUILD PROMPT — SIGNATURE
  SIGNATURE: The Signal Object
  Forged by PromptForge (--tier award) from: "product launch site for a sci-fi headphone"
  Deterministic · no LLM was called · paste into Claude Code / Cursor / Codex
════════════════════════════════════════════════════════════════

## 0 · HOW TO READ THIS CONTRACT

You are executing a numbered build contract for an **award-level immersive website**
(full-screen WebGL, custom shaders, scroll-driven camera, seamless transitions, sound,
micro-interactions, 60fps on mid devices). Execute sections in order, end to end.

- Never stop to ask questions. Use §4 Decision Defaults; log choices in `DECISIONS.md`.
- Prefer procedural assets in code. Do not block on missing downloads besides npm + Phase 0 skills.
- Never invent metrics, fake testimonials, or award claims.
- Never use lorem ipsum. Mark unverified facts `[PLACEHOLDER]` in code comments only.
- Done only when §18 Definition of Done passes **and** every Wow Audit scene scores ≥ 9/10.

## 1 · ROLE AND MISSION

Role: senior creative developer — real-time graphics (GLSL, three.js), motion (GSAP),
and product engineering (Next.js, TypeScript, a11y, performance).

Mission: Build **SIGNATURE: The Signal Object** for brand **SIGNATURE** from the brief “product launch site for a sci-fi headphone”.
Metaphor: The product is a singular artifact in a black-box volume — light, sound and camera treat it like a spacecraft, not a shop photo.
World: A sealed chamber with infinite floor grid fading to fog. The sci-fi headphone floats center stage; scroll peels layers, materials, and engineering.
Quality target: Active Theory–class craft / Awwwards Site-of-the-Day bar on Design, Usability, Creativity, Content — without claiming any award was won.
Audience feel within 5 seconds: this was directed, not templated.

## 2 · QUALITY BAR (non-negotiable)

1. One persistent full-screen WebGL `<Canvas>` for the session; never unmount between routes.
2. Custom GLSL for hero visuals — no stock `MeshStandardMaterial` as the hero look.
3. Scroll-driven camera path (spline + look-at) with Lenis + GSAP ScrollTrigger scrub.
4. Seamless WebGL page/scene transitions (noise-mask / displacement) with no white flash.
5. At least one signature interactive field (fluid cursor, GPGPU particles, or SDF hero) from §9.
6. Spatial or procedural audio OFF by default; starts only after explicit toggle.
7. Progress-tied preloader that becomes the first frame of the story.
8. Kinetic type in DOM; keep body copy readable for a11y/SEO — canvas is `aria-hidden`.
9. Fallbacks: `prefers-reduced-motion`, low-GPU tier, no-WebGL poster path, keyboard navigation.
10. 60fps target on mid-tier laptop (see §14); drop post → particles → DPR under pressure.

## 3 · BRIEF FACTS (from PromptForge industry forge)

- Industry: Modern Digital Product (`generic`, confidence 42%)
- Brand: SIGNATURE — “Details considered. Twice.”
- Tone: considered · premium · clear · modern · quietly confident
- Mission: SIGNATURE is built like a product that expects to be copied — obsessive craft, honest copy, and an interface that teaches itself.
- Palette “Gallery Day”:
  - Background: `#F6F5F1` — gallery day (light-first)
  - Surface: `#FFFFFF` — card
  - Primary: `#141416` — carbon
  - Secondary: `#4D5BFF` — cobalt
  - Text: `#1E1E22` — soft black
- Type: display Space Grotesk; body Inter; mono JetBrains Mono

## 4 · DECISION DEFAULTS

| Question | Default |
| --- | --- |
| Concept | `signal-object` — SIGNATURE: The Signal Object |
| Package manager | `pnpm` if installed, else `npm` |
| Node | ≥ 20 LTS |
| Framework | Next.js latest stable, App Router, TypeScript strict, `src/`, Tailwind |
| 3D | `three` + `@react-three/fiber` + `@react-three/drei` + `@react-three/postprocessing` |
| Motion | `gsap` + `@gsap/react` (ScrollTrigger, CustomEase; SplitText when available) |
| Smooth scroll | `lenis` driven from `gsap.ticker` |
| Audio | Web Audio API procedural; OFF by default |
| Theatre.js | Skip unless Wow Audit round 2 needs keyframe studio |
| LLM features | Optional BYO key in `.env.local` only; mock/deterministic fallback required |
| Unknowns | Prefer (1) accessible (2) faster (3) more cinematic — log in `DECISIONS.md` |

### Error recovery
1. Command fails → fix root cause; max 3 attempts, then documented fallback.
2. Package peer conflict → pin compatible versions; no `--force`; `--legacy-peer-deps` last resort (logged).
3. Shader compile fail → print GLSL log, fix, add render smoke test.
4. No `// @ts-ignore` / `any` silence except typed shim for GLSL imports.
5. Headless WebGL blank → Chromium ANGLE/SwiftShader flags; wait for `window.__SCENE_READY__`.
6. FPS miss → drop post → particle count → DPR; never drop a11y/reduced-motion paths.

## 5 · CREATIVE CONCEPT

**Selected:** SIGNATURE: The Signal Object (`signal-object`)

**Why:** Hardware launches win awards when the object is the world. Keeps commerce secondary to craft. Palette cue: Gallery Day

**Narrative arc:**
0. Preloader: silhouette outline draws itself to real load progress.
1. Hero: slow orbit; headline as kinetic type beside the object.
2. Act I: material theater — coatings / mesh / driver (or equivalent) explode on scrub.
3. Act II: sound-reactive wireframe / field responds to a muted demo tone (user-gated).
4. Act III: specs as holographic callouts anchored in 3D.
5. Finale: object reassemble + CTA; chamber lights warm.

**Rejected options (do not build unless audit forces a swap):**
- `vessel-through-system` — SIGNATURE: Vessel Through the System: Strong, but less specific to this brief's dominant mood signals.
- `liquid-archive` — SIGNATURE: Liquid Archive: Viable alternate — kept as foil; do not build unless Wow Audit forces a concept swap.

### Art direction
- Palette story: Cold chamber blacks, silver speculars, one iridescent accent tied to product signal color.
- Type: Wide technical sans for display; mono for measurements. Huge scale hierarchy.
- Materials: Custom PBR-ish shader with iridescence + clearcoat fakes; SDF callout pins; no stock stock-photo hero.
- Forbidden:
  - Purple-on-white / purple-to-indigo gradient themes
  - Warm cream (#F4F1EA-ish) + terracotta serif 'premium' default
  - Card-grid heroes and floating badge stickers on media
  - Stock MeshStandardMaterial as the hero look
  - Lorem ipsum, fake metrics, fake testimonials
  - Emoji clusters and glow soup

## 6 · PHASE 0 — AGENT TOOLCHAIN BOOTSTRAP

Run the install script `scripts/install-award-skills.sh` (written by `promptforge award`) **or** the equivalent commands embedded in that script.

### Verified skill sources (do not invent repos)
- **greensock/gsap-skills** — https://github.com/greensock/gsap-skills
  Skills: `gsap-core, gsap-timeline, gsap-scrolltrigger, gsap-plugins, gsap-react, gsap-performance, gsap-utils`
- **anthropics/skills** — https://github.com/anthropics/skills
  Skills: `frontend-design, webapp-testing`
- **CloudAI-X/threejs-skills** — https://github.com/CloudAI-X/threejs-skills
  Skills: `threejs-fundamentals, threejs-shaders, threejs-geometry, threejs-react-three-fiber, threejs-postprocessing, threejs-performance, threejs-interaction, threejs-animation, threejs-textures`
- **vercel-labs/agent-skills** — https://github.com/vercel-labs/agent-skills
  Skills: `react-best-practices, web-design-guidelines, composition-patterns`

### Verified npm runtime
`three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`, `postprocessing`, `gsap`, `@gsap/react`, `lenis`, `maath`, `detect-gpu`, `zustand`, `clsx`, `zod`

### Verified npm optional
`@theatre/core`, `@theatre/r3f`, `lygia` — Theatre only if camera keyframes need a studio after Wow Audit round 2; lygia only after checking its license for any copied function.

### Verified npm dev
`@types/three`, `@playwright/test`, `@axe-core/playwright`, `@next/bundle-analyzer`, `lighthouse`, `prettier`

### Rules
- If a skill clone fails (network), continue: copy the equivalent rules from this contract into `CLAUDE.md` and log the miss in `DECISIONS.md`.
- Keep each skill repo's LICENSE with copied skill folders. List sources in `CREDITS.md`.
- Never commit `/tmp/promptforge-skills-src`.

## 7 · STACK AND ARCHITECTURE

```
src/
  app/                 # routes; root layout mounts persistent <Experience/>
  gl/
    Experience.tsx     # Canvas + tier gate + Scene + Post
    Scene.tsx          # camera rig + objects
    systems/           # cameraRig, tiers, picking, optional fluid/gpgpu
    objects/           # scene meshes
    shaders/           # *.vert/*.frag + chunks/
    post/              # EffectComposer stack + custom Effects
    worker/            # procedural generation when needed
  motion/              # lenis + ScrollTrigger master timeline + eases
  audio/               # Web Audio graph (lazy)
  ui/                  # Preloader, Cursor, Nav, SoundToggle, Section
  content/             # copy modules (no lorem)
  lib/                 # zustand store, a11y helpers
qa/                    # playwright, screens, wow-audit.md, lighthouse
```

Global store fields: `progress`, `act`, `tier`, `reducedMotion`, `soundOn`, `route`, `transition`.
Scroll: Lenis → ScrollTrigger.update; one scrubbed master timeline writes `progress` into a ref read in `useFrame` (no React setState per frame).

## 8 · DESIGN SYSTEM + MOTION TOKENS

Use the forged CSS variables from §3 palette. Spacing: 4/8/12/16/24/32/48/64/96/144.
Grid: 12-col desktop / 4-col mobile; content max 1440px.

### Motion tokens (register CustomEase names)

| Token | Value | Usage |
| --- | --- | --- |
| `ease.light.out` | M0,0 C0.16,1 0.3,1 1,1 | Text reveals, UI settles, preloader snap |
| `ease.light.inOut` | M0,0 C0.7,0 0.3,1 1,1 | Route transitions, panel slides |
| `ease.snap` | M0,0 C0.5,0 0.1,1 1,1 | Loader collapse, stamp press |
| `dur.micro` | 0.25s | Hovers, toggles |
| `dur.ui` | 0.6s | Panels, chips |
| `dur.text` | 1.1s | SplitText line reveals |
| `dur.section` | 1.6s | Non-scrubbed section morphs |
| `dur.route` | 1.4s | WebGL page transition |
| `stagger.char` | 0.018s | Character reveals |
| `stagger.line` | 0.08s | Line reveals |
| `scrub.master` | 1.2 | ScrollTrigger scrub on the camera timeline |
| `damp.cursor` | λ=8 (maath damp) | DOM cursor ring follow |

Nothing linear except progress bars. Nothing bouncy. Scroll-driven motion is scrubbed; cursor response is damped.

## 9 · SHADER & TECHNIQUE RECIPES (selected for this brief)

Implement **all** of the following. Different briefs select different techniques from the library.

### `scroll-camera-spline` — Scroll-driven CatmullRom camera
Lenis + ScrollTrigger scrub a camera position spline and look-at spline with banking and FOV breathing.
- **Cost tier:** low
- **Pipeline:** progress 0..1 → CatmullRom.getPoint → lookAt + bank from tangent × up → FOV map
- **Uniforms:** `uProgress`, `uBank`, `uFov`
- **Tier scale:** high=1, mid=1, low=1, static=0
- **Refs:** scroll-scrubbed camera splines (Lenis + GSAP ScrollTrigger)

### `displacement-transition` — Noise-mask displacement transition
Route/scene change covered by a light-sweep dissolve driven by a noise mask; canvas never unmounts.
- **Cost tier:** mid
- **Pipeline:** custom Effect: mix(sceneA, sceneB, smoothstep(noise - band))
- **Uniforms:** `uProgress`, `uBand`, `uNoiseScale`, `uTint`
- **Tier scale:** high=1, mid=1, low=1, static=0
- **GLSL chunks to author:** `valueNoise`, `lightSweep`
- **Refs:** noise-mask dissolve transitions (custom EffectComposer passes)

### `preloader-seed` — Progress-tied preloader seed
Loader is the first frame of the story (a point, glyph, or product silhouette) tied to real compile/worker progress.
- **Cost tier:** low
- **Pipeline:** track worker+shader+font progress → animate seed → explode/morph into hero scene
- **Uniforms:** `uLoad`, `uBloomSpike`
- **Tier scale:** high=1, mid=1, low=1, static=1
- **Refs:** award-site preloaders as first act

### `product-orbit-hero` — Product orbit with material theater
Hero product mesh (procedural or compressed GLB) with custom materials, slow orbit, scroll-driven explode-to-parts.
- **Cost tier:** mid
- **Pipeline:** R3F mesh + custom ShaderMaterial → scroll progress drives explode offsets + material params
- **Uniforms:** `uExplode`, `uMetal`, `uRough`, `uIridescence`
- **Tier scale:** high=1, mid=1, low=1, static=0
- **GLSL chunks to author:** `fresnel`, `iridescence`
- **Refs:** hardware launch microsites

### `selective-bloom-stack` — Selective bloom + film grain stack
Post stack: scene → custom effects → selective bloom → chromatic (velocity-scaled) → grain → vignette → ACES.
- **Cost tier:** mid
- **Pipeline:** EffectComposer order with mobile drop list
- **Uniforms:** `uBloomThreshold`, `uBloomIntensity`, `uGrain`, `uVignette`
- **Tier scale:** high=1, mid=0.5, low=0.25, static=0
- **GLSL chunks to author:** `aces`, `filmGrain`
- **Refs:** pmndrs/postprocessing

### `spatial-audio-bed` — Procedural spatial audio bed
Web Audio ambient oscillators + brown noise; HRTF PannerNodes on POIs; OFF by default until explicit toggle.
- **Cost tier:** low
- **Pipeline:** AudioContext on gesture → master → compressor → destination; listener tracks camera
- **Uniforms:** (none)
- **Tier scale:** high=1, mid=1, low=1, static=0
- **Refs:** Web Audio HRTF

### `gpgpu-particles` — GPGPU particle constellation
FBO ping-pong position/velocity textures driving Points with soft additive sprites; morph between ≥4 target shapes.
- **Cost tier:** high
- **Pipeline:** FBO A/B (high: 512×512 GPGPU texture; mid: 256×256; low: 128×128) → velocity integrate → position integrate → Points render (additive, depthWrite false)
- **Uniforms:** `uTime`, `uMorph`, `uCurlAmp`, `uFluidVel`, `uDPR`
- **Tier scale:** high=512×512 texture, mid=256×256 texture, low=128×128 texture, static=off
- **GLSL chunks to author:** `curlNoise`, `hash21`, `softSprite`
- **Refs:** GPU Gems FBO particle patterns; ping-pong FBO GPGPU tutorials

### `sdf-raymarch` — SDF raymarch hero
Fullscreen fragment raymarch of a signed-distance world (product silhouette, architecture, abstract monument).
- **Cost tier:** high
- **Pipeline:** ray origin/dir from camera → sphere-trace SDF → soft shadow + AO + fresnel rim
- **Uniforms:** `uCamPos`, `uCamMat`, `uSoftShadow`, `uAO`, `uAccent`
- **Tier scale:** high=96, mid=64, low=32, static=0
- **GLSL chunks to author:** `sdCapsule`, `opSmoothUnion`, `ao`, `softShadow`
- **Refs:** Inigo Quilez SDF primitives

### Post-processing order (adapt to selected techniques)
scene → custom fluid/distort (if any) → selective bloom → optional god-rays (high only) →
velocity-scaled chromatic (tiny) → film grain → vignette → transition effect → ACES tonemap.
Multisampling 0; SMAA only on high tier.

## 10 · STORYBOARD / SHOT LIST

Total scroll journey ≈ 600–800vh. `progress` ranges below. Camera = position spline + look-at spline.

### Shot 0: Preloader  ·  progress 0–0.167
- **Camera:** static-still; from [-40, 84, 900] → [20, 24, 740]; lookAt [0, 10, 0] world focus; FOV 40→40; bank ±0°; ease light.out (CustomEase M0,0 C0.16,1 0.3,1 1,1)
- **Scene:** Preloader: silhouette outline draws itself to real load progress.
- **Techniques:** `preloader-seed`, `scroll-camera-spline`, `product-orbit-hero`, `spatial-audio-bed`
- **DOM:** Mono progress 000–100 tied to real load; skip on key/click.
- **Audio:** Silent by default; optional sub-bass swell only if sound already on.
- **Reduced motion:** Replace camera flight with a still composition + 0.6s crossfade; keep content order identical.
- **Perf:** 60fps target; ≤60 draw calls; Prefer lowering DPR before removing the hero technique.

### Shot 1: Hero  ·  progress 0.167–0.333
- **Camera:** static-still; from [40, 114, 790] → [-20, 54, 630]; lookAt [0, 10, 0] world focus; FOV 38→41; bank ±6°; ease scrub:1.2 (ScrollTrigger)
- **Scene:** Hero: slow orbit; headline as kinetic type beside the object.
- **Techniques:** `displacement-transition`, `preloader-seed`, `selective-bloom-stack`, `spatial-audio-bed`, `scroll-camera-spline`
- **DOM:** Brand SIGNATURE as hero type; one headline; one support line; one primary CTA; scroll cue.
- **Audio:** Ambient bed filter opens with progress; spatial tick on interactive hits.
- **Reduced motion:** Replace camera flight with a still composition + 0.6s crossfade; keep content order identical.
- **Perf:** 60fps target; ≤60 draw calls; Prefer lowering DPR before removing the hero technique.

### Shot 2: Act I  ·  progress 0.333–0.5
- **Camera:** orbit; from [-40, 144, 680] → [20, 84, 520]; lookAt [0, 24, 0] world focus; FOV 34→35; bank ±8°; ease scrub:1.2 (ScrollTrigger)
- **Scene:** Act I: material theater — coatings / mesh / driver (or equivalent) explode on scrub.
- **Techniques:** `scroll-camera-spline`, `displacement-transition`, `product-orbit-hero`, `selective-bloom-stack`
- **DOM:** Section headline + ≤2 short paragraphs; never cover the visual plane with cards.
- **Audio:** Ambient bed filter opens with progress; spatial tick on interactive hits.
- **Reduced motion:** Replace camera flight with a still composition + 0.6s crossfade; keep content order identical.
- **Perf:** 60fps target; ≤60 draw calls; Prefer lowering DPR before removing the hero technique.

### Shot 3: Act II  ·  progress 0.5–0.667
- **Camera:** dolly-in; from [40, 174, 570] → [-20, 114, 410]; lookAt [0, 54, 0] world focus; FOV 42→41; bank ±10°; ease scrub:1.2 (ScrollTrigger)
- **Scene:** Act II: sound-reactive wireframe / field responds to a muted demo tone (user-gated).
- **Techniques:** `scroll-camera-spline`, `preloader-seed`, `product-orbit-hero`, `spatial-audio-bed`
- **DOM:** Section headline + ≤2 short paragraphs; never cover the visual plane with cards.
- **Audio:** Ambient bed filter opens with progress; spatial tick on interactive hits.
- **Reduced motion:** Replace camera flight with a still composition + 0.6s crossfade; keep content order identical.
- **Perf:** 60fps target; ≤60 draw calls; Prefer lowering DPR before removing the hero technique.

### Shot 4: Act III  ·  progress 0.667–0.833
- **Camera:** fly-through; from [-40, 204, 460] → [20, 144, 300]; lookAt [0, 84, 0] world focus; FOV 38→35; bank ±4°; ease scrub:1.2 (ScrollTrigger)
- **Scene:** Act III: specs as holographic callouts anchored in 3D.
- **Techniques:** `displacement-transition`, `preloader-seed`, `selective-bloom-stack`, `spatial-audio-bed`, `scroll-camera-spline`
- **DOM:** Section headline + ≤2 short paragraphs; never cover the visual plane with cards.
- **Audio:** Ambient bed filter opens with progress; spatial tick on interactive hits.
- **Reduced motion:** Replace camera flight with a still composition + 0.6s crossfade; keep content order identical.
- **Perf:** 60fps target; ≤60 draw calls; Prefer lowering DPR before removing the hero technique.

### Shot 5: Finale  ·  progress 0.833–1
- **Camera:** push-through; from [40, 234, 350] → [-20, 174, 190]; lookAt [0, 114, 0] world focus; FOV 34→41; bank ±6°; ease scrub:1.2 (ScrollTrigger)
- **Scene:** Finale: object reassemble + CTA; chamber lights warm.
- **Techniques:** `scroll-camera-spline`, `displacement-transition`, `product-orbit-hero`, `selective-bloom-stack`
- **DOM:** Section headline + ≤2 short paragraphs; never cover the visual plane with cards.
- **Audio:** Ambient bed filter opens with progress; spatial tick on interactive hits.
- **Reduced motion:** Replace camera flight with a still composition + 0.6s crossfade; keep content order identical.
- **Perf:** 60fps target; ≤60 draw calls; Finale may enable god rays on high tier only; drop first under pressure.

## 11 · TRANSITION GRAMMAR

- **journey-home → detail-or-secondary-route:** `displacement-transition` · 1.4s · light.inOut (CustomEase M0,0 C0.7,0 0.3,1 1,1)
  Intercept internal links. Canvas stays mounted. DOM may use View Transitions API when supported; WebGL noise-mask covers the swap.
- **any-route → reduced-motion:** `opacity-crossfade` · 0.3s · none
  If prefers-reduced-motion or static tier: 0.3s opacity only — no displacement.

## 12 · SOUND DESIGN

- Audio is OFF by default. Create AudioContext only on explicit sound-toggle click for SIGNATURE.
- Ambient bed: two detuned oscillators + brown-noise hum through a low-pass mapped to scroll progress.
- Spatial: HRTF PannerNodes on interactive POIs / nodes; listener position tracks the camera each frame.
- UI cues: soft FM ticks on hover/stamp; filtered whoosh tied to camera speed (disabled under reduced-motion).
- Pause graph on document visibility hidden; persist toggle in localStorage; fade 0.4s.
- Prefer procedural Web Audio. Add Howler only if sprite playback becomes necessary (default: do not).

## 13 · CONTENT DIRECTION

Headlines (use / adapt; no lorem):
- SIGNATURE — obvious choice, once you've seen it.
- Ruthlessly simple. Relentlessly good — built for sci-fi headphone.
- Everything included. Nothing decoration.
- Built to be impossible to copy badly.

CTAs:
- Get started
- See how it works
- Talk to us
- Read the details

Keep primary conversion obvious in the hero DOM layer. Do not invent statistics.

## 14 · PERFORMANCE BUDGETS + FALLBACKS

| Tier | DPR | Particles | Fluid | Post | FPS |
| --- | --- | --- | --- | --- | --- |
| high | min(devicePixelRatio, 2) | 512×512 GPGPU texture when selected (scale down to 256×256 / 128×128 on mid/low) | 128² when fluid-cursor selected | full selective bloom + optional god rays | ≥ 50 discrete GPU; laptop fans stay quiet |
| mid | 1.5 | 256×256 GPGPU texture when selected | 64² or ripple fallback | bloom half-res; no god rays | 60 sustained on 2020+ iGPU |
| low | 1.25 | 128×128 GPGPU texture when selected | off — radial ripple uniform only | bloom quarter-res | ≥ 30 mid-range phone |
| static | n/a | 0 | off | off | n/a — pre-rendered poster + full DOM content |

- Draw calls ≤ 60/frame. Detect tier with `detect-gpu` + `prefers-reduced-motion` + WebGL2.
- Runtime: step down on decline (DPR first). LCP is DOM text, not the canvas.
- JS: dynamic-import three/R3F after first paint of DOM headline when possible.

## 15 · ACCESSIBILITY & SEO

- WCAG 2.2 AA: every text/background pair ≥ 4.5:1 (verify the two accent-on-background pairs first)
- One h1 per page; logical h2→h3 ladder; landmarks: header/nav/main/footer on every route
- Full keyboard operation: nav menus, dialogs (focus-trapped), carousels, calendars, slot grids
- Form labels associated; errors announced via aria-live='polite'; no placeholder-as-label
- Skip-to-content link as the very first focusable element
- Meaningful alt text policy: descriptive for content imagery, empty alt only for pure decoration
- Motion: global prefers-reduced-motion media query collapse
- Meta title pattern: SIGNATURE — Details considered. Twice.
- Skip link to plain content summary. Canvas `aria-hidden`. Real text in DOM for every act.

## 16 · BUILD PHASES (commit after each)

| Phase | Deliverable | Gate |
| --- | --- | --- |
| 0 | Bootstrap + skills + CLAUDE.md/AGENTS.md + this prompt saved as BUILD_PROMPT.md | `SKILLS OK`; empty app builds |
| 1 | Tokens, chrome, content modules, sound/lang toggles | axe 0 serious |
| 2 | Persistent Canvas, tiers, Lenis+ScrollTrigger, camera splines | scroll moves camera; reduced-motion stills |
| 3 | Hero techniques (particles/SDF/product) + preloader | preloader→hero; ≥55fps mid |
| 4 | Remaining shots + post stack + cursor field | screenshots for each shot |
| 5 | Transitions + secondary routes | no white flash |
| 6 | Audio + SEO/OG + static poster | audio off by default |
| 7 | QA loop + Wow Audit to ≥9/10 | §18 green |

## 17 · SELF-QA LOOP + WOW AUDIT (mandatory gate)

The work is **not done** when the pages render. The agent must run this loop until every scored scene is ≥ **9/10**.

### 17.1 Build & run
```bash
npm run build && npm run start -- -p 3100
# wait until http://localhost:3100 returns 200
```

### 17.2 Playwright capture (per scene)
- Projects: **desktop** 1440×900 DPR 2, **mobile** 390×844, **reduced-motion**, **no-webgl** (block context creation).
- Launch Chromium with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader` (or `--enable-gpu`) when headless WebGL is blank.
- Expose `window.__SCENE_READY__` and `window.__setProgress(p)` behind `?qa=1`.
- Screenshot each storyboard shot at start / mid / end progress → `qa/screens/{project}-{shot}-{p}.png`.
- Record a short scroll video of the full journey → `qa/video/journey.webm` when feasible.
- Functional: keyboard path, sound OFF until toggle, axe 0 serious/critical, no console errors.
- Shader smoke: compile every custom ShaderMaterial; fail on GLSL errors.

### 17.3 Performance & Lighthouse
- Auto-scroll 0→1 over ~12s; fail if p95 frame time > 22ms on a real GPU mid-tier run (swiftshader: log only).
- Lighthouse mobile: Performance ≥ 85, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.
- Lighthouse desktop Performance ≥ 95.
- Store JSON under `qa/lighthouse/`.

### 17.4 Wow Audit rubric (Awwwards-shaped)
Score **each shot** plus Cursor, Audio, Page transition, Mobile, Reduced-motion from 1–10:

| Score | Meaning |
| --- | --- |
| 10 | Indistinguishable from a top Active Theory SOTD moment; other developers would inspect the frame. |
| 9 | Studio quality; cinematic and intentional; only nitpicks left. |
| 7–8 | Impressive but has a giveaway (stiff ease, hitch, generic layout, flat light, text fighting the scene). |
| ≤ 6 | Tutorial / template energy. Stop and redesign that shot. |

Weight the critique like an Awwwards jury:
- **Design (40%)** — composition, hierarchy, type, color restraint, negative space
- **Usability (30%)** — readability over the scene, mobile, speed, obvious next action
- **Creativity (20%)** — a moment worth screen-recording; concept carried through
- **Content (10%)** — story clear, no fake metrics, honest claims

### 17.5 Fix loop
For every item < 9/10, list the **3 highest-impact fixes** (prefer: motion curves → lighting/bloom → composition/type → micro-interactions → sound), implement, rebuild, re-screenshot, re-score.
Record rounds as a table in `qa/wow-audit.md`. Max **6** rounds; if still < 9, simplify that shot's ambition until it can honestly score 9, and log why.
Be a harsh critic: score as a jury, not as the author.

## 18 · DEFINITION OF DONE

- [ ] Persistent full-screen WebGL canvas across routes
- [ ] Custom shaders for hero visuals; selected techniques from §9 implemented
- [ ] Scroll-driven camera storyboard §10 complete
- [ ] Seamless transitions §11; audio §12 off by default
- [ ] Reduced-motion + low + static tiers work
- [ ] Wow Audit: every shot ≥ 9/10 in `qa/wow-audit.md`
- [ ] Playwright green; Lighthouse targets in §17.3
- [ ] No lorem, no fake metrics, no secrets
- [ ] README explains run, tiers, credits for skills/libraries

## 19 · EXECUTE

Do not ask questions. Run Phase 0 → Phases 1–7. Loop §17 until §18 is checked.
Begin now.
