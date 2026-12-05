import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { detectIndustry } from "./enhancer";

describe("detectIndustry", () => {
  const cases = [
    { brief: "Build a CrossFit gym website", expected: "fitness" },
    { brief: "Create an espresso coffee roastery website", expected: "coffee" },
    { brief: "Build a pizzeria ordering website", expected: "restaurant" },
    { brief: "Create a CRM dashboard for business teams", expected: "saas" },
    { brief: "Build a streetwear sneakers online store", expected: "ecommerce" },
    { brief: "Create a creative branding agency website", expected: "agency" },
    { brief: "Build a photography portfolio", expected: "portfolio" },
    { brief: "Create a realtor property listings website", expected: "realestate" },
    { brief: "Build a dentist clinic website", expected: "health" },
    { brief: "Create an online bootcamp for coding", expected: "education" },
    { brief: "Build a crypto trading platform", expected: "fintech" },
    { brief: "Create a glamping cabin booking website", expected: "travel" },
    { brief: "Build a barbershop appointment website", expected: "beauty" },
    { brief: "Create a wedding venue website", expected: "events" },
    { brief: "Build an AI chatbot platform", expected: "ai" },
    { brief: "Create a DJ and band music website", expected: "music" },
    { brief: "Build a charity donation website", expected: "nonprofit" },
    { brief: "Create a lawyer website", expected: "legal" },
  ];

  for (const { brief, expected } of cases) {
    it("maps " + brief + " to " + expected, () => {
      const result = detectIndustry(brief);

      assert.equal(result.industry.id, expected);
      assert.ok(result.matched.length > 0);
      assert.ok(result.confidence > 0);
      assert.ok(result.confidence <= 0.99);
    });
  }

  it("falls back to generic when no industry keywords match", () => {
    const result = detectIndustry(
      "Build something neat for my Tuesday afternoon hobby",
    );

    assert.equal(result.industry.id, "generic");
    assert.deepEqual(result.matched, []);
    assert.equal(result.confidence, 0.42);
  });

  it("matches industry aliases", () => {
    assert.equal(detectIndustry("Create a yoga website").industry.id, "fitness");
    assert.equal(detectIndustry("Build a realtor website").industry.id, "realestate");
    assert.equal(detectIndustry("Create a chatbot").industry.id, "ai");
  });

  it("returns unique matched keywords", () => {
    const result = detectIndustry(
      "Build a gym and fitness training website",
    );

    assert.equal(result.industry.id, "fitness");
    assert.equal(result.matched.length, new Set(result.matched).size);
  });

  it("limits matched keywords to five", () => {
    const result = detectIndustry(
      "Build a gym fitness yoga pilates CrossFit training website",
    );

    assert.ok(result.matched.length <= 5);
  });
});
