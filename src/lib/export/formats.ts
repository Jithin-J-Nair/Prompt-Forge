import type { EnhancedSpec } from "@/lib/engine/enhancer";

export type ExportFormat = "mega" | "claude" | "agents" | "cursor";

export const EXPORT_FORMATS: ExportFormat[] = ["mega", "claude", "agents", "cursor"];

export function isExportFormat(value: string): value is ExportFormat {
  return (EXPORT_FORMATS as string[]).includes(value);
}

export function brandSlug(spec: EnhancedSpec): string {
  return spec.brand.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function defaultFilename(spec: EnhancedSpec, format: ExportFormat): string {
  const slug = brandSlug(spec) || "promptforge";
  switch (format) {
    case "claude":
      return "CLAUDE.md";
    case "agents":
      return "AGENTS.md";
    case "cursor":
      return `${slug}-build.mdc`;
    case "mega":
    default:
      return `${slug}-build-spec.md`;
  }
}

function frontMatter(spec: EnhancedSpec): string {
  return [
    "---",
    `title: ${spec.title}`,
    `brand: ${spec.brand.name}`,
    `industry: ${spec.industryId}`,
    `brief: ${JSON.stringify(spec.rawPrompt)}`,
    `generated_by: PromptForge`,
    `deterministic: true`,
    "---",
    "",
  ].join("\n");
}

function agentPreamble(spec: EnhancedSpec, audience: string): string {
  return [
    `# ${spec.brand.name} — build contract for ${audience}`,
    "",
    `You are implementing a production website from a **PromptForge** build specification.`,
    `Treat every section below as a contract. Do not invent a different brand, palette, or page set.`,
    "",
    "## How to execute",
    "",
    "1. Scaffold the stack listed in **§8 Technical Stack**.",
    "2. Encode design tokens from **§2** before building UI chrome.",
    "3. Implement components in **§5**, then pages in **§4** order.",
    "4. Wire backend tables/endpoints from **§10** last.",
    "5. Stop when **§11 Definition of Done** passes (including Lighthouse targets).",
    "",
    `Raw brief: “${spec.rawPrompt}”`,
    `Industry: ${spec.industry} (\`${spec.industryId}\`) · confidence ${Math.round(spec.confidence * 100)}%`,
    "",
    "---",
    "",
  ].join("\n");
}

/** Export the generated build specification as a standalone Markdown document. */
export function toMegaMd(spec: EnhancedSpec): string {
  const megaPrompt = spec.megaPrompt.endsWith("\n")
    ? spec.megaPrompt
    : `${spec.megaPrompt}\n`;

  return (
    frontMatter(spec) +
    `# ${spec.brand.name} — build specification\n\n` +
    megaPrompt
  );
}

/** Wrap a mega prompt for Claude Code as CLAUDE.md project instructions. */
export function toClaudeMd(spec: EnhancedSpec): string {
  return (
    frontMatter(spec) +
    agentPreamble(spec, "Claude Code") +
    spec.megaPrompt +
    "\n"
  );
}

/** Wrap a mega prompt for Cursor / Codex-style AGENTS.md. */
export function toAgentsMd(spec: EnhancedSpec): string {
  return (
    frontMatter(spec) +
    agentPreamble(spec, "coding agents (Cursor, Codex, and similar)") +
    spec.megaPrompt +
    "\n"
  );
}

/** Cursor project rule (.mdc) with alwaysApply front matter. */
export function toCursorRule(spec: EnhancedSpec): string {
  const header = [
    "---",
    `description: PromptForge build spec for ${spec.brand.name} (${spec.industry})`,
    "alwaysApply: true",
    "---",
    "",
  ].join("\n");

  return (
    header +
    agentPreamble(spec, "Cursor Agent") +
    spec.megaPrompt +
    "\n"
  );
}

export function renderExport(spec: EnhancedSpec, format: ExportFormat): string {
  switch (format) {
    case "claude":
      return toClaudeMd(spec);
    case "agents":
      return toAgentsMd(spec);
    case "cursor":
      return toCursorRule(spec);
    case "mega":
    default:
      return toMegaMd(spec);
  }
}
