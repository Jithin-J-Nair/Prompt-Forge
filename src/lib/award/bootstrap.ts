/**
 * Phase 0 agent toolchain bootstrap.
 * Only includes GitHub repos and npm packages verified to exist at authoring time.
 */

export const VERIFIED_SKILL_REPOS = [
  {
    repo: "greensock/gsap-skills",
    url: "https://github.com/greensock/gsap-skills",
    skills: [
      "gsap-core",
      "gsap-timeline",
      "gsap-scrolltrigger",
      "gsap-plugins",
      "gsap-react",
      "gsap-performance",
      "gsap-utils",
    ],
  },
  {
    repo: "anthropics/skills",
    url: "https://github.com/anthropics/skills",
    cloneAs: "anthropic",
    skillsPrefix: "skills",
    skills: ["frontend-design", "webapp-testing"],
  },
  {
    repo: "CloudAI-X/threejs-skills",
    url: "https://github.com/CloudAI-X/threejs-skills",
    skills: [
      "threejs-fundamentals",
      "threejs-shaders",
      "threejs-geometry",
      "threejs-react-three-fiber",
      "threejs-postprocessing",
      "threejs-performance",
      "threejs-interaction",
      "threejs-animation",
      "threejs-textures",
    ],
  },
  {
    repo: "vercel-labs/agent-skills",
    url: "https://github.com/vercel-labs/agent-skills",
    skills: ["react-best-practices", "web-design-guidelines", "composition-patterns"],
  },
] as const;

export const VERIFIED_NPM_RUNTIME = [
  "three",
  "@react-three/fiber",
  "@react-three/drei",
  "@react-three/postprocessing",
  "postprocessing",
  "gsap",
  "@gsap/react",
  "lenis",
  "maath",
  "detect-gpu",
  "zustand",
  "clsx",
  "zod",
] as const;

export const VERIFIED_NPM_OPTIONAL = [
  "@theatre/core",
  "@theatre/r3f",
  "lygia",
] as const;

export const VERIFIED_NPM_DEV = [
  "@types/three",
  "@playwright/test",
  "@axe-core/playwright",
  "@next/bundle-analyzer",
  "lighthouse",
  "prettier",
] as const;

export function buildBootstrapScript(projectSlug: string): string {
  const gsapSkills = VERIFIED_SKILL_REPOS[0].skills.map((s) => s).join(" ");
  const threeSkills = VERIFIED_SKILL_REPOS[2].skills.join(" ");
  const vercelSkills = VERIFIED_SKILL_REPOS[3].skills.join(" ");

  return `#!/usr/bin/env bash
# PromptForge Award Mode — Phase 0 toolchain bootstrap
# Verified GitHub skill repos + npm packages. Run from an empty parent folder.
set -euo pipefail

PROJECT="${projectSlug}"
npx create-next-app@latest "$PROJECT" --ts --app --tailwind --eslint --src-dir --import-alias "@/*" --use-npm --yes
cd "$PROJECT"
git init -q 2>/dev/null || true

npm i ${VERIFIED_NPM_RUNTIME.join(" ")}
npm i -D ${VERIFIED_NPM_DEV.join(" ")}
# Optional (install if camera keyframing needs Theatre after Wow Audit round 2):
# npm i ${VERIFIED_NPM_OPTIONAL.join(" ")}

npx playwright install --with-deps chromium || npx playwright install chromium

mkdir -p .claude/skills .cursor/rules /tmp/promptforge-skills-src
cd /tmp/promptforge-skills-src
git clone --depth 1 https://github.com/greensock/gsap-skills.git || echo "WARN gsap-skills"
git clone --depth 1 https://github.com/anthropics/skills.git anthropic || echo "WARN anthropic skills"
git clone --depth 1 https://github.com/CloudAI-X/threejs-skills.git || echo "WARN threejs-skills"
git clone --depth 1 https://github.com/vercel-labs/agent-skills.git || echo "WARN agent-skills"
cd - >/dev/null

for s in ${gsapSkills}; do
  cp -R /tmp/promptforge-skills-src/gsap-skills/skills/$s .claude/skills/ 2>/dev/null || echo "missing $s"
done
for s in frontend-design webapp-testing; do
  cp -R /tmp/promptforge-skills-src/anthropic/skills/$s .claude/skills/ 2>/dev/null || echo "missing $s"
done
for s in ${threeSkills}; do
  cp -R /tmp/promptforge-skills-src/threejs-skills/skills/$s .claude/skills/ 2>/dev/null || echo "missing $s"
done
for s in ${vercelSkills}; do
  cp -R /tmp/promptforge-skills-src/agent-skills/skills/$s .claude/skills/ 2>/dev/null || echo "missing $s"
done

# Mirror each SKILL.md into a Cursor agent-requested rule
for d in .claude/skills/*/; do
  n=$(basename "$d")
  {
    echo "---"
    echo "description: Skill $n (mirrored from .claude/skills/$n/SKILL.md). Apply when the task touches $n."
    echo "alwaysApply: false"
    echo "---"
    awk 'NR==1&&/^---$/{fm=1;next} fm&&/^---$/{fm=0;next} !fm' "$d/SKILL.md"
  } > ".cursor/rules/$n.mdc"
done

echo "Installed skills:"; ls .claude/skills
test -f .claude/skills/gsap-scrolltrigger/SKILL.md \\
  && test -f .claude/skills/threejs-shaders/SKILL.md \\
  && test -f .claude/skills/frontend-design/SKILL.md \\
  && echo "SKILLS OK"

# Reference libraries (read docs when stuck; do not vendor blindly):
# three.js · R3F · drei · postprocessing · Lenis · Theatre.js · LYGIA (check license)
`;
}

export function bootstrapMarkdownSection(): string {
  const skillLines = VERIFIED_SKILL_REPOS.map((r) => {
    const skills = r.skills.join(", ");
    return `- **${r.repo}** — ${r.url}\n  Skills: \`${skills}\``;
  }).join("\n");

  return [
    "## 6 · PHASE 0 — AGENT TOOLCHAIN BOOTSTRAP",
    "",
    "Run the install script `scripts/install-award-skills.sh` (written by `promptforge award`) **or** the equivalent commands embedded in that script.",
    "",
    "### Verified skill sources (do not invent repos)",
    skillLines,
    "",
    "### Verified npm runtime",
    `\`${VERIFIED_NPM_RUNTIME.join("`, `")}\``,
    "",
    "### Verified npm optional",
    `\`${VERIFIED_NPM_OPTIONAL.join("`, `")}\` — Theatre only if camera keyframes need a studio after Wow Audit round 2; lygia only after checking its license for any copied function.`,
    "",
    "### Verified npm dev",
    `\`${VERIFIED_NPM_DEV.join("`, `")}\``,
    "",
    "### Rules",
    "- If a skill clone fails (network), continue: copy the equivalent rules from this contract into `CLAUDE.md` and log the miss in `DECISIONS.md`.",
    "- Keep each skill repo's LICENSE with copied skill folders. List sources in `CREDITS.md`.",
    "- Never commit `/tmp/promptforge-skills-src`.",
    "",
  ].join("\n");
}
