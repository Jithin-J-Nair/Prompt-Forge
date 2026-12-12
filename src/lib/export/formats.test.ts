import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { enhancePrompt } from "@/lib/engine/enhancer";
import {
  defaultFilename,
  isExportFormat,
  renderExport,
  toAgentsMd,
  toBuildSpecMd,
  toClaudeMd,
  toCursorRule,
} from "@/lib/export/formats";

describe("export formats", () => {
  const spec = enhancePrompt('booking site for nine off-grid cabins in Iceland called "Nordlight"');

  it("recognizes supported format ids", () => {
    assert.equal(isExportFormat("mega"), true);
    assert.equal(isExportFormat("claude"), true);
    assert.equal(isExportFormat("agents"), true);
    assert.equal(isExportFormat("cursor"), true);
    assert.equal(isExportFormat("pdf"), false);
  });

  it("names files for each agent target", () => {
    assert.equal(defaultFilename(spec, "claude"), "CLAUDE.md");
    assert.equal(defaultFilename(spec, "agents"), "AGENTS.md");
    assert.match(defaultFilename(spec, "cursor"), /\.mdc$/);
    assert.match(defaultFilename(spec, "mega"), /-build-spec\.md$/);
  });

  it("wraps mega prompt for Claude / Agents / Cursor", () => {
    const claude = toClaudeMd(spec);
    const agents = toAgentsMd(spec);
    const cursor = toCursorRule(spec);

    assert.match(claude, /^---\n/);
    assert.match(claude, /Claude Code/);
    assert.match(claude, /MEGA PROMPT/);
    assert.match(agents, /AGENTS|coding agents/i);
    assert.match(cursor, /alwaysApply: true/);
    assert.match(cursor, /MEGA PROMPT/);
  });

  it("downloads the unchanged prompt with brand and industry metadata", () => {
    const [header, prompt] = toBuildSpecMd(spec).split("\n---\n\n", 2);
    assert.equal(header, [
      "---",
      `brand: ${JSON.stringify(spec.brand.name)}`,
      `industry: ${JSON.stringify(spec.industryId)}`,
    ].join("\n"));
    assert.equal(prompt, spec.megaPrompt);
  });

  it("renderExport returns mega by default without inventing LLM claims", () => {
    const mega = renderExport(spec, "mega");
    assert.match(mega, /Deterministic template engine/);
    assert.doesNotMatch(mega, /OpenAI|Anthropic API key/i);
  });
});
