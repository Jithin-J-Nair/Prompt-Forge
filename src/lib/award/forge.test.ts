import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import { forgeAward, isAwardTier, writeAwardWorkspace } from "./index";
import { detectMoods, loadTechniqueLibrary, selectTechniques } from "./techniques";
import { VERIFIED_NPM_RUNTIME, VERIFIED_SKILL_REPOS } from "./bootstrap";

describe("award tier forge", () => {
  it("isAwardTier recognizes award aliases", () => {
    assert.equal(isAwardTier("award"), true);
    assert.equal(isAwardTier("experience"), true);
    assert.equal(isAwardTier("standard"), false);
  });

  it("loads a non-empty technique library", () => {
    const lib = loadTechniqueLibrary();
    assert.ok(lib.techniques.length >= 10);
    assert.ok(lib.techniques.every((t) => t.id && t.recipe.pipeline));
  });

  it("selects different technique sets for different briefs", () => {
    const studio = selectTechniques({
      brief: "immersive portfolio for a creative studio",
      industryId: "agency",
      seed: 1,
    });
    const headphone = selectTechniques({
      brief: "product launch site for a sci-fi headphone",
      industryId: "ecommerce",
      seed: 2,
    });
    const gym = selectTechniques({
      brief: "a gym website",
      industryId: "fitness",
      seed: 3,
    });

    const ids = (list: typeof studio) => list.map((t) => t.id).sort().join(",");
    // Not required to all differ, but studio vs headphone should diverge in practice
    assert.notEqual(ids(studio), ids(headphone));
    assert.ok(studio.some((t) => t.id === "scroll-camera-spline"));
    assert.ok(gym.some((t) => t.id === "preloader-seed"));
    assert.ok(detectMoods("sci-fi headphone", "ecommerce").includes("sci-fi"));
  });

  it("forges a director-style master prompt with required sections", () => {
    const award = forgeAward("immersive portfolio for a creative studio");
    const md = award.masterPrompt;

    assert.equal(award.tier, "award");
    assert.ok(award.concept.title.length > 5);
    assert.ok(award.shots.length >= 6);
    assert.ok(award.techniques.length >= 5);
    assert.match(md, /PHASE 0/i);
    assert.match(md, /STORYBOARD/i);
    assert.match(md, /SHADER & TECHNIQUE/i);
    assert.match(md, /WOW AUDIT/i);
    assert.match(md, /TRANSITION GRAMMAR/i);
    assert.match(md, /PERFORMANCE BUDGETS/i);
    assert.match(md, /@react-three\/fiber/);
    assert.match(md, /greensock\/gsap-skills/);
    assert.match(md, /CloudAI-X\/threejs-skills/);
    assert.ok(md.includes("Never invent metrics"));

    // Deterministic
    const again = forgeAward("immersive portfolio for a creative studio");
    assert.equal(again.masterPrompt, award.masterPrompt);
    assert.equal(again.concept.id, award.concept.id);
  });

  it("keeps client-specific uploaded concepts out of output", () => {
    const award = forgeAward("immersive portfolio for a creative studio");
    const blob = `${award.masterPrompt}\n${award.concept.title}\n${award.concept.world}`;
    assert.doesNotMatch(blob, /boldright/i);
    assert.doesNotMatch(blob, /platinumaps/i);
    assert.doesNotMatch(blob, /roppongi/i);
    assert.doesNotMatch(blob, /東京|tokyo,? mapped/i);
  });

  it("writes an award workspace folder", () => {
    const dir = mkdtempSync(join(tmpdir(), "pf-award-"));
    try {
      const award = forgeAward("a gym website");
      const root = writeAwardWorkspace(award, dir);
      assert.ok(readFileSync(join(root, "MASTER_PROMPT.md"), "utf8").includes("WOW AUDIT"));
      assert.ok(readFileSync(join(root, "CLAUDE.md"), "utf8").includes("persistent"));
      assert.ok(readFileSync(join(root, "AGENTS.md"), "utf8").includes("GSAP"));
      assert.ok(
        readFileSync(join(root, "scripts", "install-award-skills.sh"), "utf8").includes(
          "git clone --depth 1 https://github.com/greensock/gsap-skills.git",
        ),
      );
      assert.ok(readFileSync(join(root, "qa", "CHECKLIST.md"), "utf8").includes("Wow Audit"));
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it("only lists verified skill repos and runtime packages in bootstrap constants", () => {
    assert.ok(VERIFIED_SKILL_REPOS.length >= 4);
    assert.ok(VERIFIED_NPM_RUNTIME.includes("three"));
    assert.ok(VERIFIED_NPM_RUNTIME.includes("gsap"));
    assert.ok(VERIFIED_NPM_RUNTIME.includes("lenis"));
  });
});
