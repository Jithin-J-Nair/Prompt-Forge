/**
 * Judge rubric + parsing. Pure functions except the optional LLM call wrapper.
 */

import type { ChatFn } from "./llm-client";
import type {
  AgreementResult,
  JudgeDimension,
  JudgeDimensionId,
  JudgeVerdict,
} from "./types";

export const JUDGE_DIMENSIONS: {
  id: JudgeDimensionId;
  label: string;
  weight: number;
}[] = [
  { id: "specificity", label: "Specificity", weight: 0.2 },
  { id: "actionability", label: "Actionability", weight: 0.25 },
  { id: "completeness", label: "Completeness", weight: 0.2 },
  { id: "constraints", label: "Constraints", weight: 0.2 },
  { id: "verifiability", label: "Verifiability", weight: 0.15 },
];

export const JUDGE_SYSTEM = `You are a strict evaluator of website-build plans produced by an AI coding agent.
Score the OUTPUT (not the prompt) from 0–100 on each dimension. Be concrete. Never invent user metrics, testimonials, or popularity claims in your notes.

Dimensions:
- specificity: concrete brand/pages/components vs vague fluff
- actionability: can an engineer build from this without guessing
- completeness: covers structure, design, content, SEO/a11y, done criteria
- constraints: hard rules (stack, a11y, no-fake-content) are present and clear
- verifiability: tests, Lighthouse, or checklists an agent can run

Reply with ONLY valid JSON (no markdown fences):
{
  "dimensions": {
    "specificity": { "score": 0-100, "notes": "..." },
    "actionability": { "score": 0-100, "notes": "..." },
    "completeness": { "score": 0-100, "notes": "..." },
    "constraints": { "score": 0-100, "notes": "..." },
    "verifiability": { "score": 0-100, "notes": "..." }
  },
  "summary": "one or two sentences"
}`;

function clamp(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(100, Math.round(n)));
}

function extractJsonObject(text: string): unknown {
  const trimmed = text.trim();
  try {
    return JSON.parse(trimmed);
  } catch {
    const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fenced?.[1]) {
      return JSON.parse(fenced[1].trim());
    }
    const start = trimmed.indexOf("{");
    const end = trimmed.lastIndexOf("}");
    if (start >= 0 && end > start) {
      return JSON.parse(trimmed.slice(start, end + 1));
    }
    throw new Error("Judge response was not valid JSON.");
  }
}

export function weightedJudgeScore(dimensions: JudgeDimension[]): number {
  let total = 0;
  let weightSum = 0;
  for (const meta of JUDGE_DIMENSIONS) {
    const dim = dimensions.find((d) => d.id === meta.id);
    if (!dim) continue;
    total += dim.score * meta.weight;
    weightSum += meta.weight;
  }
  if (weightSum <= 0) return 0;
  return clamp(total / weightSum);
}

/**
 * Parse a judge model response into a structured verdict.
 * Exported for unit tests with mocked model text.
 */
export function parseJudgeResponse(rawText: string): JudgeVerdict {
  const parsed = extractJsonObject(rawText) as {
    dimensions?: Record<string, { score?: unknown; notes?: unknown }>;
    summary?: unknown;
  };

  const dimensions: JudgeDimension[] = JUDGE_DIMENSIONS.map((meta) => {
    const cell = parsed.dimensions?.[meta.id];
    const score = clamp(Number(cell?.score ?? 0));
    const notes =
      typeof cell?.notes === "string" && cell.notes.trim()
        ? cell.notes.trim()
        : "No notes.";
    return { id: meta.id, label: meta.label, score, notes };
  });

  const summary =
    typeof parsed.summary === "string" && parsed.summary.trim()
      ? parsed.summary.trim()
      : "Judge summary unavailable.";

  return {
    score: weightedJudgeScore(dimensions),
    dimensions,
    summary,
    rawText,
  };
}

export function computeAgreement(
  localRaw: number,
  localForged: number,
  judgeRaw: number,
  judgeForged: number,
): AgreementResult {
  const localDelta = localForged - localRaw;
  const judgeDelta = judgeForged - judgeRaw;
  const localPrefersForged = localDelta > 0;
  const judgePrefersForged = judgeDelta > 0;
  const localTie = localDelta === 0;
  const judgeTie = judgeDelta === 0;

  // Ties: agree only if both sides also tie, or both prefer the same side.
  let agrees: boolean;
  let reason: string;
  if (localTie && judgeTie) {
    agrees = true;
    reason = "Local score and judge both tied raw vs forged.";
  } else if (localTie || judgeTie) {
    agrees = false;
    reason = localTie
      ? "Local score tied, but judge preferred one side."
      : "Judge tied, but local score preferred one side.";
  } else if (localPrefersForged === judgePrefersForged) {
    agrees = true;
    reason = localPrefersForged
      ? "Local score and judge both prefer the forged prompt."
      : "Local score and judge both prefer the raw prompt.";
  } else {
    agrees = false;
    reason = localPrefersForged
      ? "Local score prefers forged, but judge prefers raw output."
      : "Local score prefers raw, but judge prefers forged output.";
  }

  return {
    agrees,
    localPrefersForged,
    judgePrefersForged,
    localDelta,
    judgeDelta,
    reason,
  };
}

export async function judgeOutput(
  chat: ChatFn,
  output: string,
  opts: { model: string; label: string },
): Promise<JudgeVerdict> {
  const clipped = output.length > 8000 ? `${output.slice(0, 8000)}\n…[truncated]` : output;
  const result = await chat(
    [
      { role: "system", content: JUDGE_SYSTEM },
      {
        role: "user",
        content: `Label: ${opts.label}\n\nOUTPUT TO GRADE:\n\n${clipped}`,
      },
    ],
    { model: opts.model, temperature: 0, maxTokens: 800 },
  );
  return parseJudgeResponse(result.text);
}
