import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import type { AwardSpec } from "./types";
import { buildQaChecklistMarkdown } from "./wow-audit";

function agentRules(spec: AwardSpec): string {
  const brand = spec.base.brand.name;
  return `# Project: ${brand} — award-tier immersive site

Read before every task: \`BUILD_PROMPT.md\` (master contract), \`DECISIONS.md\`.

Skills: \`.claude/skills/*\` (Cursor mirror: \`.cursor/rules/*.mdc\`).
- Before GSAP: gsap-core, gsap-scrolltrigger, gsap-react, gsap-performance
- Before 3D: threejs-react-three-fiber, threejs-shaders, threejs-postprocessing, threejs-performance
- Before UI: frontend-design, web-design-guidelines
- Before tests: webapp-testing

Rules:
- One persistent R3F \`<Canvas>\` in the root layout. Never unmount it.
- Custom ShaderMaterials for hero visuals. Shared chunks in \`src/gl/shaders/chunks\`.
- All animation: GSAP (\`useGSAP\` + context cleanup). Lenis via \`gsap.ticker\`.
- No lorem. No fake metrics. No secrets in git.
- \`prefers-reduced-motion\` and low GPU tier must always work.
- Commit after each phase: \`phase-N: <summary>\`.
- Never ask the user questions; use Decision Defaults in BUILD_PROMPT.md.
`;
}

function cursorRule(spec: AwardSpec): string {
  return [
    "---",
    `description: Award-tier build contract for ${spec.base.brand.name}`,
    "alwaysApply: true",
    "---",
    "",
    agentRules(spec),
    "",
    "Full contract: see BUILD_PROMPT.md / MASTER_PROMPT.md in this workspace.",
    "",
  ].join("\n");
}

/**
 * Write a full agent workspace folder for award-tier execution.
 */
export function writeAwardWorkspace(spec: AwardSpec, outDir: string): string {
  const root = resolve(outDir);
  mkdirSync(root, { recursive: true });
  mkdirSync(join(root, "scripts"), { recursive: true });
  mkdirSync(join(root, "qa"), { recursive: true });
  mkdirSync(join(root, ".cursor", "rules"), { recursive: true });
  mkdirSync(join(root, ".claude", "skills"), { recursive: true });

  const rules = agentRules(spec);
  writeFileSync(join(root, "MASTER_PROMPT.md"), spec.masterPrompt.endsWith("\n") ? spec.masterPrompt : `${spec.masterPrompt}\n`);
  writeFileSync(join(root, "BUILD_PROMPT.md"), spec.masterPrompt.endsWith("\n") ? spec.masterPrompt : `${spec.masterPrompt}\n`);
  writeFileSync(join(root, "CLAUDE.md"), rules);
  writeFileSync(join(root, "AGENTS.md"), rules);
  writeFileSync(join(root, ".cursor", "rules", "award-build.mdc"), cursorRule(spec));
  writeFileSync(join(root, "scripts", "install-award-skills.sh"), spec.bootstrapScript);
  writeFileSync(join(root, "qa", "CHECKLIST.md"), buildQaChecklistMarkdown());
  writeFileSync(
    join(root, "DECISIONS.md"),
    `# Decisions log\n\nAppend-only. Concept selected: \`${spec.concept.id}\` — ${spec.concept.title}.\n`,
  );
  writeFileSync(
    join(root, ".env.example"),
    `# Optional BYO LLM keys — never required for the site to run\nOPENAI_API_KEY=\nANTHROPIC_API_KEY=\nLLM_MODEL=\n`,
  );
  writeFileSync(
    join(root, "CREDITS.md"),
    `# Credits\n\nSkill sources and libraries will be listed here after Phase 0.\nSee MASTER_PROMPT.md §6 for verified repos and packages.\n`,
  );

  return root;
}
