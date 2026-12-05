/**
 * Before/after evaluation: raw brief vs forged mega prompt → LLM outputs → judge → agreement.
 */

import { enhancePrompt } from "../engine/enhancer";
import { scorePrompt } from "../score/prompt-score";
import { type ChatFn, createChatClient } from "./llm-client";
import { computeAgreement, judgeOutput } from "./judge";
import type { EvalRunResult, LlmConfig } from "./types";

export const RUNNER_SYSTEM = `You are an AI coding agent planning a marketing website.
Given a prompt (raw brief or detailed build spec), produce a concrete build plan.
Include: brand name (if given), page list, key components, design tokens or visual direction, non-negotiable constraints, and a short definition of done.
Do not invent fake metrics, testimonials, star counts, or user counts.
Keep the response under 700 words. Use markdown headings.`;

function clipPrompt(prompt: string, max = 12000): string {
  if (prompt.length <= max) return prompt;
  return `${prompt.slice(0, max)}\n\n…[truncated for eval runner]`;
}

export async function runPromptThroughModel(
  chat: ChatFn,
  prompt: string,
  opts: { model: string; label: string },
): Promise<string> {
  const result = await chat(
    [
      { role: "system", content: RUNNER_SYSTEM },
      {
        role: "user",
        content: `Prompt label: ${opts.label}\n\nPROMPT:\n\n${clipPrompt(prompt)}`,
      },
    ],
    { model: opts.model, temperature: 0.2, maxTokens: 1200 },
  );
  return result.text;
}

export type RunEvalOptions = {
  brief: string;
  config: LlmConfig;
  /** Inject a chat client for tests. */
  chat?: ChatFn;
};

/**
 * Forge the brief, score raw vs forged locally, run both through the user-keyed
 * model, judge both outputs, and report whether the 0–100 score agrees with the judge.
 */
export async function runEval(options: RunEvalOptions): Promise<EvalRunResult> {
  const brief = options.brief.trim();
  if (brief.length < 3) {
    throw new Error("Brief must be at least 3 characters.");
  }
  if (brief.length > 400) {
    throw new Error("Brief must be at most 400 characters.");
  }

  const spec = enhancePrompt(brief);
  const rawPrompt = brief;
  const forgedPrompt = spec.megaPrompt;

  const rawLocal = scorePrompt(rawPrompt);
  const forgedLocal = scorePrompt(forgedPrompt);
  const localDelta = forgedLocal.score - rawLocal.score;

  const chat = options.chat ?? createChatClient(options.config);
  const runnerModel = options.config.model;
  const judgeModel = options.config.judgeModel ?? options.config.model;

  const rawOutput = await runPromptThroughModel(chat, rawPrompt, {
    model: runnerModel,
    label: "raw",
  });
  const forgedOutput = await runPromptThroughModel(chat, forgedPrompt, {
    model: runnerModel,
    label: "forged",
  });

  const rawJudge = await judgeOutput(chat, rawOutput, {
    model: judgeModel,
    label: "raw-output",
  });
  const forgedJudge = await judgeOutput(chat, forgedOutput, {
    model: judgeModel,
    label: "forged-output",
  });

  const agreement = computeAgreement(
    rawLocal.score,
    forgedLocal.score,
    rawJudge.score,
    forgedJudge.score,
  );

  return {
    brief,
    industryId: spec.industryId,
    brandName: spec.brand.name,
    rawPrompt,
    forgedPrompt,
    local: {
      raw: rawLocal.score,
      forged: forgedLocal.score,
      prefersForged: localDelta > 0,
      delta: localDelta,
    },
    rawOutput,
    forgedOutput,
    judge: {
      raw: rawJudge,
      forged: forgedJudge,
      prefersForged: forgedJudge.score - rawJudge.score > 0,
      delta: forgedJudge.score - rawJudge.score,
    },
    agreement,
    models: {
      runner: runnerModel,
      judge: judgeModel,
      provider: options.config.provider,
    },
  };
}

export function formatEvalReport(result: EvalRunResult): string {
  const lines = [
    `# PromptForge eval — ${result.brandName} (${result.industryId})`,
    "",
    `Brief: ${result.brief}`,
    `Provider: ${result.models.provider} · runner ${result.models.runner} · judge ${result.models.judge}`,
    "",
    "## Local 0–100 prompt score",
    `- Raw brief: ${result.local.raw}`,
    `- Forged mega prompt: ${result.local.forged} (Δ ${result.local.delta >= 0 ? "+" : ""}${result.local.delta})`,
    "",
    "## Judge scores on model outputs",
    `- Raw output: ${result.judge.raw.score} — ${result.judge.raw.summary}`,
    `- Forged output: ${result.judge.forged.score} — ${result.judge.forged.summary}`,
    `- Judge Δ: ${result.judge.delta >= 0 ? "+" : ""}${result.judge.delta}`,
    "",
    "## Agreement",
    `- ${result.agreement.agrees ? "AGREES" : "DISAGREES"}: ${result.agreement.reason}`,
    "",
  ];
  return `${lines.join("\n")}\n`;
}
