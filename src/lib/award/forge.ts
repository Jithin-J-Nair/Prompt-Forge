import { enhancePrompt, hashSeed } from "@/lib/engine/enhancer";
import { bootstrapMarkdownSection, buildBootstrapScript } from "./bootstrap";
import { synthesizeCreativeConcept } from "./concept";
import { buildMotionTokens, buildPerfBudgets, buildSoundDesign } from "./motion";
import { buildStoryboard } from "./storyboard";
import { selectTechniques } from "./techniques";
import type { AwardSpec, Technique } from "./types";
import { buildWowAuditSection } from "./wow-audit";

function brandSlug(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "award-site"
  );
}

/** Render tierCounts; GPGPU uses texture edge length (e.g. high=512×512 texture). */
function formatTierScale(t: Technique): string {
  const entries = Object.entries(t.recipe.tierCounts);
  if (t.id === "gpgpu-particles") {
    return entries
      .map(([k, v]) => (v === 0 ? `${k}=off` : `${k}=${v}×${v} texture`))
      .join(", ");
  }
  if (t.id === "fluid-cursor") {
    return entries
      .map(([k, v]) => (v === 0 ? `${k}=off` : `${k}=${v}² sim`))
      .join(", ");
  }
  return entries.map(([k, v]) => `${k}=${v}`).join(", ");
}

function techniqueBlock(t: Technique): string {
  return [
    `### \`${t.id}\` — ${t.name}`,
    t.summary,
    `- **Cost tier:** ${t.cost}`,
    `- **Pipeline:** ${t.recipe.pipeline}`,
    `- **Uniforms:** ${t.recipe.uniforms.map((u) => `\`${u}\``).join(", ") || "(none)"}`,
    `- **Tier scale:** ${formatTierScale(t)}`,
    t.recipe.glslChunks.length
      ? `- **GLSL chunks to author:** ${t.recipe.glslChunks.map((c) => `\`${c}\``).join(", ")}`
      : null,
    t.references.length ? `- **Refs:** ${t.references.join("; ")}` : null,
    "",
  ]
    .filter((line) => line !== null)
    .join("\n");
}

function buildMasterPrompt(spec: AwardSpec): string {
  const s = spec.base;
  const c = spec.concept;
  const L: string[] = [];
  const push = (...lines: string[]) => L.push(...lines);

  push(
    "════════════════════════════════════════════════════════════════",
    `  AWARD-TIER MASTER BUILD PROMPT — ${s.brand.name}`,
    `  ${c.title}`,
    `  Forged by PromptForge (--tier award) from: "${s.rawPrompt}"`,
    "  Deterministic · no LLM was called · paste into Claude Code / Cursor / Codex",
    "════════════════════════════════════════════════════════════════",
    "",
    "## 0 · HOW TO READ THIS CONTRACT",
    "",
    "You are executing a numbered build contract for an **award-level immersive website**",
    "(full-screen WebGL, custom shaders, scroll-driven camera, seamless transitions, sound,",
    "micro-interactions, 60fps on mid devices). Execute sections in order, end to end.",
    "",
    "- Never stop to ask questions. Use §4 Decision Defaults; log choices in `DECISIONS.md`.",
    "- Prefer procedural assets in code. Do not block on missing downloads besides npm + Phase 0 skills.",
    "- Never invent metrics, fake testimonials, or award claims.",
    "- Never use lorem ipsum. Mark unverified facts `[PLACEHOLDER]` in code comments only.",
    "- Done only when §18 Definition of Done passes **and** every Wow Audit scene scores ≥ 9/10.",
    "",
    "## 1 · ROLE AND MISSION",
    "",
    "Role: senior creative developer — real-time graphics (GLSL, three.js), motion (GSAP),",
    "and product engineering (Next.js, TypeScript, a11y, performance).",
    "",
    `Mission: Build **${c.title}** for brand **${s.brand.name}** from the brief “${s.rawPrompt}”.`,
    `Metaphor: ${c.metaphor}`,
    `World: ${c.world}`,
    `Quality target: Active Theory–class craft / Awwwards Site-of-the-Day bar on Design, Usability, Creativity, Content — without claiming any award was won.`,
    `Audience feel within 5 seconds: this was directed, not templated.`,
    "",
    "## 2 · QUALITY BAR (non-negotiable)",
    "",
    "1. One persistent full-screen WebGL `<Canvas>` for the session; never unmount between routes.",
    "2. Custom GLSL for hero visuals — no stock `MeshStandardMaterial` as the hero look.",
    "3. Scroll-driven camera path (spline + look-at) with Lenis + GSAP ScrollTrigger scrub.",
    "4. Seamless WebGL page/scene transitions (noise-mask / displacement) with no white flash.",
    "5. At least one signature interactive field (fluid cursor, GPGPU particles, or SDF hero) from §9.",
    "6. Spatial or procedural audio OFF by default; starts only after explicit toggle.",
    "7. Progress-tied preloader that becomes the first frame of the story.",
    "8. Kinetic type in DOM; keep body copy readable for a11y/SEO — canvas is `aria-hidden`.",
    "9. Fallbacks: `prefers-reduced-motion`, low-GPU tier, no-WebGL poster path, keyboard navigation.",
    "10. 60fps target on mid-tier laptop (see §14); drop post → particles → DPR under pressure.",
    "",
    "## 3 · BRIEF FACTS (from PromptForge industry forge)",
    "",
    `- Industry: ${s.industry} (\`${s.industryId}\`, confidence ${Math.round(s.confidence * 100)}%)`,
    `- Brand: ${s.brand.name} — “${s.brand.slogan}”`,
    `- Tone: ${s.brand.tone.join(" · ")}`,
    `- Mission: ${s.brand.mission}`,
    `- Palette “${s.brand.paletteName}”:`,
  );
  for (const sw of s.brand.palette) {
    push(`  - ${sw.role}: \`${sw.hex}\` — ${sw.note}`);
  }
  push(
    `- Type: display ${s.brand.typography.display}; body ${s.brand.typography.body}; mono ${s.brand.typography.mono}`,
    "",
    "## 4 · DECISION DEFAULTS",
    "",
    "| Question | Default |",
    "| --- | --- |",
    `| Concept | \`${c.id}\` — ${c.title} |`,
    "| Package manager | `pnpm` if installed, else `npm` |",
    "| Node | ≥ 20 LTS |",
    "| Framework | Next.js latest stable, App Router, TypeScript strict, `src/`, Tailwind |",
    "| 3D | `three` + `@react-three/fiber` + `@react-three/drei` + `@react-three/postprocessing` |",
    "| Motion | `gsap` + `@gsap/react` (ScrollTrigger, CustomEase; SplitText when available) |",
    "| Smooth scroll | `lenis` driven from `gsap.ticker` |",
    "| Audio | Web Audio API procedural; OFF by default |",
    "| Theatre.js | Skip unless Wow Audit round 2 needs keyframe studio |",
    "| LLM features | Optional BYO key in `.env.local` only; mock/deterministic fallback required |",
    "| Unknowns | Prefer (1) accessible (2) faster (3) more cinematic — log in `DECISIONS.md` |",
    "",
    "### Error recovery",
    "1. Command fails → fix root cause; max 3 attempts, then documented fallback.",
    "2. Package peer conflict → pin compatible versions; no `--force`; `--legacy-peer-deps` last resort (logged).",
    "3. Shader compile fail → print GLSL log, fix, add render smoke test.",
    "4. No `// @ts-ignore` / `any` silence except typed shim for GLSL imports.",
    "5. Headless WebGL blank → Chromium ANGLE/SwiftShader flags; wait for `window.__SCENE_READY__`.",
    "6. FPS miss → drop post → particle count → DPR; never drop a11y/reduced-motion paths.",
    "",
    "## 5 · CREATIVE CONCEPT",
    "",
    `**Selected:** ${c.title} (\`${c.id}\`)`,
    "",
    `**Why:** ${c.whyThis}`,
    "",
    "**Narrative arc:**",
  );
  c.narrativeArc.forEach((beat, i) => push(`${i}. ${beat}`));
  push("", "**Rejected options (do not build unless audit forces a swap):**");
  for (const r of c.rejected) {
    push(`- \`${r.id}\` — ${r.title}: ${r.whyNot}`);
  }
  push(
    "",
    "### Art direction",
    `- Palette story: ${c.artDirection.paletteStory}`,
    `- Type: ${c.artDirection.typePairing}`,
    `- Materials: ${c.artDirection.materialLanguage}`,
    "- Forbidden:",
  );
  for (const f of c.artDirection.forbidden) push(`  - ${f}`);
  push("");
  push(bootstrapMarkdownSection());

  push(
    "## 7 · STACK AND ARCHITECTURE",
    "",
    "```",
    "src/",
    "  app/                 # routes; root layout mounts persistent <Experience/>",
    "  gl/",
    "    Experience.tsx     # Canvas + tier gate + Scene + Post",
    "    Scene.tsx          # camera rig + objects",
    "    systems/           # cameraRig, tiers, picking, optional fluid/gpgpu",
    "    objects/           # scene meshes",
    "    shaders/           # *.vert/*.frag + chunks/",
    "    post/              # EffectComposer stack + custom Effects",
    "    worker/            # procedural generation when needed",
    "  motion/              # lenis + ScrollTrigger master timeline + eases",
    "  audio/               # Web Audio graph (lazy)",
    "  ui/                  # Preloader, Cursor, Nav, SoundToggle, Section",
    "  content/             # copy modules (no lorem)",
    "  lib/                 # zustand store, a11y helpers",
    "qa/                    # playwright, screens, wow-audit.md, lighthouse",
    "```",
    "",
    "Global store fields: `progress`, `act`, `tier`, `reducedMotion`, `soundOn`, `route`, `transition`.",
    "Scroll: Lenis → ScrollTrigger.update; one scrubbed master timeline writes `progress` into a ref read in `useFrame` (no React setState per frame).",
    "",
    "## 8 · DESIGN SYSTEM + MOTION TOKENS",
    "",
    "Use the forged CSS variables from §3 palette. Spacing: 4/8/12/16/24/32/48/64/96/144.",
    "Grid: 12-col desktop / 4-col mobile; content max 1440px.",
    "",
    "### Motion tokens (register CustomEase names)",
    "",
    "| Token | Value | Usage |",
    "| --- | --- | --- |",
  );
  for (const t of spec.motionTokens) {
    push(`| \`${t.name}\` | ${t.value} | ${t.usage} |`);
  }
  push(
    "",
    "Nothing linear except progress bars. Nothing bouncy. Scroll-driven motion is scrubbed; cursor response is damped.",
    "",
    "## 9 · SHADER & TECHNIQUE RECIPES (selected for this brief)",
    "",
    "Implement **all** of the following. Different briefs select different techniques from the library.",
    "",
  );
  for (const t of spec.techniques) push(techniqueBlock(t));

  push(
    "### Post-processing order (adapt to selected techniques)",
    "scene → custom fluid/distort (if any) → selective bloom → optional god-rays (high only) →",
    "velocity-scaled chromatic (tiny) → film grain → vignette → transition effect → ACES tonemap.",
    "Multisampling 0; SMAA only on high tier.",
    "",
    "## 10 · STORYBOARD / SHOT LIST",
    "",
    "Total scroll journey ≈ 600–800vh. `progress` ranges below. Camera = position spline + look-at spline.",
    "",
  );
  for (const shot of spec.shots) {
    push(
      `### Shot ${shot.act}: ${shot.name}  ·  progress ${shot.progress[0]}–${shot.progress[1]}`,
      `- **Camera:** ${shot.camera.move}; from ${shot.camera.from} → ${shot.camera.to}; lookAt ${shot.camera.lookAt}; FOV ${shot.camera.fov[0]}→${shot.camera.fov[1]}; bank ±${shot.camera.bankDeg}°; ease ${shot.camera.ease}`,
      `- **Scene:** ${shot.scene}`,
      `- **Techniques:** ${shot.techniques.map((id) => `\`${id}\``).join(", ")}`,
      `- **DOM:** ${shot.dom}`,
      `- **Audio:** ${shot.audio}`,
      `- **Reduced motion:** ${shot.reducedMotion}`,
      `- **Perf:** ${shot.perfBudget.targetFps}fps target; ≤${shot.perfBudget.maxDrawCalls} draw calls; ${shot.perfBudget.notes}`,
      "",
    );
  }

  push("## 11 · TRANSITION GRAMMAR", "");
  for (const tr of spec.transitions) {
    push(
      `- **${tr.from} → ${tr.to}:** \`${tr.techniqueId}\` · ${tr.durationSec}s · ${tr.ease}`,
      `  ${tr.notes}`,
    );
  }
  push(
    "",
    "## 12 · SOUND DESIGN",
    "",
  );
  for (const line of spec.soundDesign) push(`- ${line}`);

  push(
    "",
    "## 13 · CONTENT DIRECTION",
    "",
    "Headlines (use / adapt; no lorem):",
  );
  for (const h of s.copy.headlines.slice(0, 5)) push(`- ${h}`);
  push("", "CTAs:");
  for (const cta of s.copy.ctas.slice(0, 4)) push(`- ${cta}`);
  push(
    "",
    "Keep primary conversion obvious in the hero DOM layer. Do not invent statistics.",
    "",
    "## 14 · PERFORMANCE BUDGETS + FALLBACKS",
    "",
    "| Tier | DPR | Particles | Fluid | Post | FPS |",
    "| --- | --- | --- | --- | --- | --- |",
  );
  for (const b of spec.perfBudgets) {
    push(`| ${b.tier} | ${b.dpr} | ${b.particles} | ${b.fluid} | ${b.post} | ${b.fps} |`);
  }
  push(
    "",
    "- Draw calls ≤ 60/frame. Detect tier with `detect-gpu` + `prefers-reduced-motion` + WebGL2.",
    "- Runtime: step down on decline (DPR first). LCP is DOM text, not the canvas.",
    "- JS: dynamic-import three/R3F after first paint of DOM headline when possible.",
    "",
    "## 15 · ACCESSIBILITY & SEO",
    "",
  );
  for (const a of s.seo.a11y) push(`- ${a}`);
  push(
    `- Meta title pattern: ${s.seo.metaTitle}`,
    "- Skip link to plain content summary. Canvas `aria-hidden`. Real text in DOM for every act.",
    "",
    "## 16 · BUILD PHASES (commit after each)",
    "",
    "| Phase | Deliverable | Gate |",
    "| --- | --- | --- |",
    "| 0 | Bootstrap + skills + CLAUDE.md/AGENTS.md + this prompt saved as BUILD_PROMPT.md | `SKILLS OK`; empty app builds |",
    "| 1 | Tokens, chrome, content modules, sound/lang toggles | axe 0 serious |",
    "| 2 | Persistent Canvas, tiers, Lenis+ScrollTrigger, camera splines | scroll moves camera; reduced-motion stills |",
    "| 3 | Hero techniques (particles/SDF/product) + preloader | preloader→hero; ≥55fps mid |",
    "| 4 | Remaining shots + post stack + cursor field | screenshots for each shot |",
    "| 5 | Transitions + secondary routes | no white flash |",
    "| 6 | Audio + SEO/OG + static poster | audio off by default |",
    "| 7 | QA loop + Wow Audit to ≥9/10 | §18 green |",
    "",
    buildWowAuditSection(),
    "## 18 · DEFINITION OF DONE",
    "",
    "- [ ] Persistent full-screen WebGL canvas across routes",
    "- [ ] Custom shaders for hero visuals; selected techniques from §9 implemented",
    "- [ ] Scroll-driven camera storyboard §10 complete",
    "- [ ] Seamless transitions §11; audio §12 off by default",
    "- [ ] Reduced-motion + low + static tiers work",
    "- [ ] Wow Audit: every shot ≥ 9/10 in `qa/wow-audit.md`",
    "- [ ] Playwright green; Lighthouse targets in §17.3",
    "- [ ] No lorem, no fake metrics, no secrets",
    "- [ ] README explains run, tiers, credits for skills/libraries",
    "",
    "## 19 · EXECUTE",
    "",
    "Do not ask questions. Run Phase 0 → Phases 1–7. Loop §17 until §18 is checked.",
    "Begin now.",
    "",
  );

  return L.join("\n");
}

export function forgeAward(rawPrompt: string): AwardSpec {
  const base = enhancePrompt(rawPrompt);
  const seed = hashSeed(rawPrompt.trim().toLowerCase());
  const techniques = selectTechniques({
    brief: rawPrompt,
    industryId: base.industryId,
    seed,
    count: 8,
  });
  const concept = synthesizeCreativeConcept({
    brief: rawPrompt,
    brandName: base.brand.name,
    subject: base.subject,
    industryId: base.industryId,
    seed,
    paletteNote: base.brand.paletteName,
  });
  const { shots, transitions } = buildStoryboard({
    brandName: base.brand.name,
    conceptTitle: concept.title,
    narrativeArc: concept.narrativeArc,
    techniques,
    seed,
  });
  const motionTokens = buildMotionTokens();
  const perfBudgets = buildPerfBudgets();
  const soundDesign = buildSoundDesign(base.brand.name);
  const slug = brandSlug(base.brand.name);
  const bootstrapScript = buildBootstrapScript(slug);

  const award: AwardSpec = {
    tier: "award",
    rawPrompt: rawPrompt.trim(),
    base,
    concept,
    techniques,
    shots,
    transitions,
    motionTokens,
    soundDesign,
    perfBudgets,
    bootstrapScript,
    wowAuditRubric: buildWowAuditSection(),
    masterPrompt: "",
    stats: { words: 0, chars: 0, shots: shots.length, techniques: techniques.length },
  };
  award.masterPrompt = buildMasterPrompt(award);
  award.stats.words = award.masterPrompt.split(/\s+/).filter(Boolean).length;
  award.stats.chars = award.masterPrompt.length;

  // Mirror into base.megaPrompt so existing exporters can wrap award output
  award.base = {
    ...base,
    megaPrompt: award.masterPrompt,
    title: `${base.brand.name} — Award-Tier Build Spec`,
    stats: {
      ...base.stats,
      words: award.stats.words,
      chars: award.stats.chars,
      sections: 19,
    },
  };

  return award;
}

export function isAwardTier(value: string | undefined | null): boolean {
  return value === "award" || value === "experience";
}
