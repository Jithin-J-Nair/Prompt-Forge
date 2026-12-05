import assert from "node:assert/strict";
import test from "node:test";
import {
  evalPromptTool,
  forgePromptTool,
  listIndustriesTool,
  scorePromptTool,
} from "./tools.ts";

test("forge_prompt standard returns deterministic mega prompt", () => {
  const a = forgePromptTool({ brief: "make a website for a gym", format: "mega" });
  const b = forgePromptTool({ brief: "make a website for a gym", format: "mega" });
  assert.equal(a.tier, "standard");
  assert.equal(a.format, "mega");
  assert.equal(a.industryId, "fitness");
  assert.ok(a.brandName.length > 1);
  assert.ok(a.prompt.length > 500);
  assert.equal(a.prompt, b.prompt);
});

test("forge_prompt award tier emits immersive contract", () => {
  const r = forgePromptTool({
    brief: "immersive portfolio for a creative studio",
    tier: "award",
    format: "mega",
  });
  assert.equal(r.tier, "award");
  assert.match(r.prompt, /AWARD-TIER|storyboard|WebGL|shader/i);
});

test("forge_prompt rejects short briefs", () => {
  assert.throws(() => forgePromptTool({ brief: "ab" }), /at least 3/);
});

test("forge_prompt rejects bad format", () => {
  assert.throws(
    () => forgePromptTool({ brief: "make a gym website", format: "pdf" }),
    /format must be/,
  );
});

test("list_industries returns labeled profiles", () => {
  const r = listIndustriesTool();
  assert.ok(r.count >= 18);
  assert.ok(r.industries.every((i) => i.id && i.label));
  assert.ok(r.industries.some((i) => i.id === "fitness"));
  assert.ok(!r.industries.some((i) => i.id === "generic"));
});

test("score_prompt wraps the linter", () => {
  const r = scorePromptTool({
    prompt: "## Role\nYou are a senior engineer.\n## Definition of Done\n- [ ] build passes\n",
  });
  assert.ok(r.score >= 0 && r.score <= 100);
  assert.match(r.report, /Score:/);
});

test("eval_prompt requires BYOK env when no key passed", async () => {
  const prev = {
    PROMPT_FORGE_API_KEY: process.env.PROMPT_FORGE_API_KEY,
    OPENAI_API_KEY: process.env.OPENAI_API_KEY,
    ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY,
  };
  delete process.env.PROMPT_FORGE_API_KEY;
  delete process.env.OPENAI_API_KEY;
  delete process.env.ANTHROPIC_API_KEY;
  try {
    await assert.rejects(
      () => evalPromptTool({ brief: "make a website for a gym" }),
      /API key required/i,
    );
  } finally {
    if (prev.PROMPT_FORGE_API_KEY != null) {
      process.env.PROMPT_FORGE_API_KEY = prev.PROMPT_FORGE_API_KEY;
    }
    if (prev.OPENAI_API_KEY != null) process.env.OPENAI_API_KEY = prev.OPENAI_API_KEY;
    if (prev.ANTHROPIC_API_KEY != null) {
      process.env.ANTHROPIC_API_KEY = prev.ANTHROPIC_API_KEY;
    }
  }
});
