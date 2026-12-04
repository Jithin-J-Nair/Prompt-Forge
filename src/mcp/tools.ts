/**
 * MCP tool handlers — pure functions, unit-tested without stdio transport.
 */

import { forgeAward, isAwardTier } from "../lib/award";
import { enhancePrompt } from "../lib/engine/enhancer";
import { INDUSTRIES } from "../lib/engine/industries";
import {
  isExportFormat,
  renderExport,
  type ExportFormat,
} from "../lib/export/formats";
import {
  formatPromptScoreReport,
  scorePrompt,
  type PromptScoreResult,
} from "../lib/score/prompt-score";

export type ForgePromptArgs = {
  brief: string;
  tier?: string;
  format?: string;
};

export type ForgePromptResult = {
  tier: "standard" | "award";
  format: ExportFormat;
  industryId: string;
  brandName: string;
  prompt: string;
  stats: { words: number; chars: number };
};

export type ListIndustriesResult = {
  count: number;
  industries: { id: string; label: string }[];
};

export type ScorePromptArgs = {
  prompt: string;
};

export function forgePromptTool(args: ForgePromptArgs): ForgePromptResult {
  const brief = (args.brief ?? "").trim();
  if (brief.length < 3) {
    throw new Error("brief must be at least 3 characters");
  }
  if (brief.length > 400) {
    throw new Error("brief must be at most 400 characters");
  }

  const formatRaw = args.format ?? "mega";
  if (!isExportFormat(formatRaw)) {
    throw new Error("format must be mega|claude|agents|cursor");
  }
  const format: ExportFormat = formatRaw;

  const awardMode = isAwardTier(args.tier ?? null);

  if (awardMode) {
    const award = forgeAward(brief);
    const prompt =
      format === "mega"
        ? award.masterPrompt
        : renderExport(award.base, format);
    return {
      tier: "award",
      format,
      industryId: award.base.industryId,
      brandName: award.base.brand.name,
      prompt: prompt.endsWith("\n") ? prompt : `${prompt}\n`,
      stats: {
        words: award.stats.words,
        chars: award.stats.chars,
      },
    };
  }

  const spec = enhancePrompt(brief);
  const prompt = renderExport(spec, format);
  return {
    tier: "standard",
    format,
    industryId: spec.industryId,
    brandName: spec.brand.name,
    prompt: prompt.endsWith("\n") ? prompt : `${prompt}\n`,
    stats: {
      words: spec.stats.words,
      chars: spec.stats.chars,
    },
  };
}

export function listIndustriesTool(): ListIndustriesResult {
  const industries = INDUSTRIES.filter((i) => i.id !== "generic").map((i) => ({
    id: i.id,
    label: i.label,
  }));
  return { count: industries.length, industries };
}

export function scorePromptTool(args: ScorePromptArgs): PromptScoreResult & {
  report: string;
} {
  const prompt = args.prompt ?? "";
  const result = scorePrompt(prompt);
  return {
    ...result,
    report: formatPromptScoreReport(result),
  };
}
