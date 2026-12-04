import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { enhancePrompt } from "@/lib/engine/enhancer";
import { createMemoryStore } from "@/lib/store/memory";
import { getStoreMode } from "@/lib/store";

describe("memory store", () => {
  it("defaults to memory mode when DATABASE_URL is unset", () => {
    const prev = process.env.DATABASE_URL;
    delete process.env.DATABASE_URL;
    try {
      assert.equal(getStoreMode(), "memory");
    } finally {
      if (prev === undefined) delete process.env.DATABASE_URL;
      else process.env.DATABASE_URL = prev;
    }
  });

  it("saves, lists, loads, and deletes prompts without Postgres", async () => {
    const store = createMemoryStore();
    const spec = enhancePrompt("make a website for a gym");

    const saved = await store.savePrompt({
      rawPrompt: spec.rawPrompt,
      title: spec.title,
      industry: spec.industry,
      industryId: spec.industryId,
      brandName: spec.brand.name,
      spec,
      megaPrompt: spec.megaPrompt,
      wordCount: spec.stats.words,
    });

    assert.ok(saved.id >= 1);
    const listed = await store.listPrompts(10);
    assert.ok(listed.total >= 1);
    assert.ok(listed.prompts.some((p) => p.id === saved.id));

    const loaded = await store.getPrompt(saved.id);
    assert.equal(loaded?.brandName, spec.brand.name);

    const deleted = await store.deletePrompt(saved.id);
    assert.equal(deleted, true);
    assert.equal(await store.getPrompt(saved.id), null);

    const health = await store.health();
    assert.equal(health.ok, true);
    assert.equal(health.mode, "memory");
  });
});
