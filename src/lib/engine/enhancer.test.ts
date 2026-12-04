import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { enhancePrompt } from "@/lib/engine/enhancer";

describe("enhancePrompt quality upgrades", () => {
  it("keeps named brands and strips them from the subject", () => {
    const spec = enhancePrompt(
      "booking site for nine off-grid cabins in Iceland called Nordlight",
    );
    assert.equal(spec.brand.name, "NORDLIGHT");
    assert.equal(spec.industryId, "travel");
    assert.match(spec.subject, /cabin/i);
    assert.doesNotMatch(spec.subject, /called Nordlight/i);
  });

  it("injects brief constraints and an agent handoff into the mega prompt", () => {
    const spec = enhancePrompt(
      "booking site for nine off-grid cabins in Iceland called Nordlight",
    );
    assert.match(spec.megaPrompt, /Agent handoff/);
    assert.match(spec.megaPrompt, /Brief-derived constraints|Honor the stated quantity|Iceland/i);
    assert.match(spec.megaPrompt, /Deterministic template engine/);
    assert.doesNotMatch(spec.megaPrompt, /Awwwards Site of the Day/);
  });

  it("is deterministic for the same brief", () => {
    const a = enhancePrompt("make a website for a gym");
    const b = enhancePrompt("make a website for a gym");
    assert.equal(a.megaPrompt, b.megaPrompt);
    assert.equal(a.brand.name, b.brand.name);
  });

  it("personalizes page purposes with brand context", () => {
    const spec = enhancePrompt("make a website for a gym");
    assert.ok(spec.pages.every((p) => p.purpose.includes(spec.brand.name)));
  });
});
