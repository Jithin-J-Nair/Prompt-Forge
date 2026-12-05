/**
 * Types for BYOK before/after prompt evaluation.
 * API keys must never appear in these result objects.
 */

export type LlmProvider = "openai" | "anthropic";

export type LlmConfig = {
  provider: LlmProvider;
  apiKey: string;
  /** OpenAI-compatible or Anthropic-compatible base URL (no trailing slash). */
  baseUrl?: string;
  model: string;
  /** Optional second model for judging; defaults to `model`. */
  judgeModel?: string;
};

export type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export type LlmCallResult = {
  text: string;
  model: string;
  provider: LlmProvider;
};

export type JudgeDimensionId =
  | "specificity"
  | "actionability"
  | "completeness"
  | "constraints"
  | "verifiability";

export type JudgeDimension = {
  id: JudgeDimensionId;
  label: string;
  score: number;
  notes: string;
};

export type JudgeVerdict = {
  score: number;
  dimensions: JudgeDimension[];
  summary: string;
  /** Raw judge model text (parsed or fallback). */
  rawText: string;
};

export type LocalScorePair = {
  raw: number;
  forged: number;
  prefersForged: boolean;
  delta: number;
};

export type JudgeScorePair = {
  raw: JudgeVerdict;
  forged: JudgeVerdict;
  prefersForged: boolean;
  delta: number;
};

export type AgreementResult = {
  /** Whether local score and judge agree on which prompt is better. */
  agrees: boolean;
  localPrefersForged: boolean;
  judgePrefersForged: boolean;
  localDelta: number;
  judgeDelta: number;
  reason: string;
};

export type EvalRunResult = {
  brief: string;
  industryId: string;
  brandName: string;
  rawPrompt: string;
  forgedPrompt: string;
  local: LocalScorePair;
  rawOutput: string;
  forgedOutput: string;
  judge: JudgeScorePair;
  agreement: AgreementResult;
  models: {
    runner: string;
    judge: string;
    provider: LlmProvider;
  };
};

export type BenchmarkCase = {
  id: string;
  industryId: string;
  brief: string;
};

export type BenchmarkCaseResult = EvalRunResult & {
  id: string;
  ok: true;
} | {
  id: string;
  industryId: string;
  brief: string;
  ok: false;
  error: string;
};

export type BenchmarkReport = {
  generatedAt: string;
  provider: LlmProvider;
  runnerModel: string;
  judgeModel: string;
  caseCount: number;
  succeeded: number;
  failed: number;
  agreementRate: number | null;
  localWinRate: number | null;
  judgeWinRate: number | null;
  cases: BenchmarkCaseResult[];
};
