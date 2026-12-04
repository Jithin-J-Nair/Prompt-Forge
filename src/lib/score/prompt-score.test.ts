import assert from "node:assert/strict";
import test from "node:test";
import { formatPromptScoreReport, scorePrompt } from "./prompt-score.ts";

const WEAK = "make a nice modern website somehow";

const STRONG = `# Role
You are a senior product engineer.

## Mission
Build the marketing site for brand NORTHLINE.

## Non-negotiables
- MUST use Next.js App Router + TypeScript
- MUST implement design tokens for palette, spacing, radius
- NEVER use lorem ipsum
- NEVER invent metrics or fake testimonials
- Require keyboard navigation and prefers-reduced-motion

## Pages
1. Home
2. Pricing
3. Docs
4. Contact

## Components
- Hero
- Pricing table
- CTA band

## Definition of Done
- [ ] Lighthouse Performance ≥ 90
- [ ] Accessibility = 100
- [ ] 0 axe serious/critical
- [ ] All routes render 360px → 1920px

## Verification loop
Run until pass (max 3 rounds):
\`\`\`bash
npm run lint && npm run typecheck && npm run build
\`\`\`
Fix failures, re-run, then screenshot the keyboard path.
`;

test("empty prompt scores 0", () => {
  const r = scorePrompt("   ");
  assert.equal(r.score, 0);
  assert.equal(r.grade, "F");
  assert.ok(r.suggestions.length >= 1);
});

test("weak vague prompt scores below a structured contract", () => {
  const weak = scorePrompt(WEAK);
  const strong = scorePrompt(STRONG);
  assert.ok(weak.score < 55, `weak=${weak.score}`);
  assert.ok(strong.score >= 80, `strong=${strong.score}`);
  assert.ok(strong.score > weak.score + 25);
});

test("strong prompt earns acceptance and verification dimensions", () => {
  const r = scorePrompt(STRONG);
  const acceptance = r.dimensions.find((d) => d.id === "acceptance");
  const verification = r.dimensions.find((d) => d.id === "verification");
  assert.ok(acceptance && acceptance.score >= 70);
  assert.ok(verification && verification.score >= 70);
  assert.match(formatPromptScoreReport(r), /Score: \d+\/100/);
});

test("scoring is deterministic", () => {
  const a = scorePrompt(STRONG);
  const b = scorePrompt(STRONG);
  assert.deepEqual(a, b);
});

test("suggestions are actionable and severity-ordered", () => {
  const r = scorePrompt(WEAK);
  assert.ok(r.suggestions.length >= 2);
  const ranks = { high: 0, medium: 1, low: 2 } as const;
  for (let i = 1; i < r.suggestions.length; i++) {
    assert.ok(ranks[r.suggestions[i - 1].severity] <= ranks[r.suggestions[i].severity]);
  }
  for (const s of r.suggestions) {
    assert.ok(s.fix.length > 10);
  }
});
