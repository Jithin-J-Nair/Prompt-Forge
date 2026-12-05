/**
 * Benchmark harness: load committed cases, run eval, write JSON + markdown.
 * Does not invent results — only reports what the models return.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import type { ChatFn } from "./llm-client";
import { runEval } from "./run-eval";
import { safeErrorMessage } from "./redact";
import type {
  BenchmarkCase,
  BenchmarkCaseResult,
  BenchmarkReport,
  LlmConfig,
} from "./types";

export function loadBenchmarkCases(path: string): BenchmarkCase[] {
  const raw = readFileSync(path, "utf8");
  const parsed = JSON.parse(raw) as { cases?: BenchmarkCase[] } | BenchmarkCase[];
  const cases = Array.isArray(parsed) ? parsed : parsed.cases;
  if (!Array.isArray(cases) || cases.length === 0) {
    throw new Error(`No benchmark cases found in ${path}`);
  }
  for (const c of cases) {
    if (!c.id || !c.brief || !c.industryId) {
      throw new Error(`Invalid benchmark case: ${JSON.stringify(c)}`);
    }
  }
  return cases;
}

export type RunBenchmarkOptions = {
  cases: BenchmarkCase[];
  config: LlmConfig;
  chat?: ChatFn;
  /** Cap how many cases to run (useful for smoke). */
  limit?: number;
  onProgress?: (info: {
    index: number;
    total: number;
    id: string;
    ok: boolean;
  }) => void;
};

export async function runBenchmark(
  options: RunBenchmarkOptions,
): Promise<BenchmarkReport> {
  const selected =
    options.limit && options.limit > 0
      ? options.cases.slice(0, options.limit)
      : options.cases;

  const results: BenchmarkCaseResult[] = [];

  for (let i = 0; i < selected.length; i++) {
    const c = selected[i]!;
    try {
      const evalResult = await runEval({
        brief: c.brief,
        config: options.config,
        chat: options.chat,
      });
      results.push({
        id: c.id,
        ok: true,
        ...evalResult,
      });
      options.onProgress?.({
        index: i + 1,
        total: selected.length,
        id: c.id,
        ok: true,
      });
    } catch (err) {
      results.push({
        id: c.id,
        industryId: c.industryId,
        brief: c.brief,
        ok: false,
        error: safeErrorMessage(err),
      });
      options.onProgress?.({
        index: i + 1,
        total: selected.length,
        id: c.id,
        ok: false,
      });
    }
  }

  const succeeded = results.filter((r) => r.ok);
  const failed = results.length - succeeded.length;
  const agreements = succeeded.filter((r) => r.ok && r.agreement.agrees);
  const localWins = succeeded.filter((r) => r.ok && r.local.prefersForged);
  const judgeWins = succeeded.filter((r) => r.ok && r.judge.prefersForged);

  return {
    generatedAt: new Date().toISOString(),
    provider: options.config.provider,
    runnerModel: options.config.model,
    judgeModel: options.config.judgeModel ?? options.config.model,
    caseCount: selected.length,
    succeeded: succeeded.length,
    failed,
    agreementRate:
      succeeded.length === 0 ? null : agreements.length / succeeded.length,
    localWinRate:
      succeeded.length === 0 ? null : localWins.length / succeeded.length,
    judgeWinRate:
      succeeded.length === 0 ? null : judgeWins.length / succeeded.length,
    cases: results,
  };
}

export function formatBenchmarkMarkdown(report: BenchmarkReport): string {
  const pct = (n: number | null) =>
    n == null ? "n/a (no successful runs)" : `${Math.round(n * 1000) / 10}%`;

  const lines: string[] = [
    "# PromptForge benchmark report",
    "",
    `Generated: ${report.generatedAt}`,
    `Provider: ${report.provider}`,
    `Runner model: ${report.runnerModel}`,
    `Judge model: ${report.judgeModel}`,
    "",
    "## Summary",
    "",
    `- Cases: ${report.caseCount}`,
    `- Succeeded: ${report.succeeded}`,
    `- Failed: ${report.failed}`,
    `- Local score prefers forged: ${pct(report.localWinRate)}`,
    `- Judge prefers forged output: ${pct(report.judgeWinRate)}`,
    `- Local ↔ judge agreement: ${pct(report.agreementRate)}`,
    "",
    "> Rates are computed only from successful BYOK runs. This file is not a marketing claim.",
    "",
    "## Cases",
    "",
    "| id | industry | local raw→forged | judge raw→forged | agrees | status |",
    "| --- | --- | --- | --- | --- | --- |",
  ];

  for (const c of report.cases) {
    if (!c.ok) {
      lines.push(
        `| ${c.id} | ${c.industryId} | — | — | — | error: ${c.error.replace(/\|/g, "/")} |`,
      );
      continue;
    }
    lines.push(
      `| ${c.id} | ${c.industryId} | ${c.local.raw}→${c.local.forged} (Δ${c.local.delta >= 0 ? "+" : ""}${c.local.delta}) | ${c.judge.raw.score}→${c.judge.forged.score} (Δ${c.judge.delta >= 0 ? "+" : ""}${c.judge.delta}) | ${c.agreement.agrees ? "yes" : "no"} | ok |`,
    );
  }

  lines.push("", "## Notes", "");
  lines.push(
    "- Raw = one-line brief; forged = PromptForge mega prompt.",
    "- Judge scores the *model outputs* produced from each prompt, not the prompts themselves.",
    "- Local 0–100 score is the deterministic PromptForge linter.",
    "- Bring-your-own-key only; keys are never written into this report.",
    "",
  );

  return `${lines.join("\n")}\n`;
}

export function writeBenchmarkOutputs(
  report: BenchmarkReport,
  outDir: string,
): { jsonPath: string; mdPath: string } {
  const dir = resolve(outDir);
  mkdirSync(dir, { recursive: true });
  const jsonPath = resolve(dir, "results.json");
  const mdPath = resolve(dir, "report.md");
  writeFileSync(jsonPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");
  writeFileSync(mdPath, formatBenchmarkMarkdown(report), "utf8");
  return { jsonPath, mdPath };
}

export function defaultBenchmarkPath(cwd = process.cwd()): string {
  return resolve(cwd, "benchmarks", "prompts.json");
}

/** Ensure parent exists when writing a custom path. */
export function ensureParentDir(filePath: string): void {
  mkdirSync(dirname(resolve(filePath)), { recursive: true });
}
