import assert from "node:assert/strict";
import test from "node:test";
import {
  computeAgreement,
  parseJudgeResponse,
  weightedJudgeScore,
} from "./judge.ts";
import { redactSecrets, safeErrorMessage } from "./redact.ts";
import { formatEvalReport, runEval } from "./run-eval.ts";
import type { ChatFn } from "./llm-client.ts";
import type { ChatMessage } from "./types.ts";

test("parseJudgeResponse reads dimension JSON", () => {
  const raw = JSON.stringify({
    dimensions: {
      specificity: { score: 80, notes: "Concrete pages" },
      actionability: { score: 70, notes: "Mostly actionable" },
      completeness: { score: 60, notes: "Missing SEO" },
      constraints: { score: 90, notes: "Hard rules present" },
      verifiability: { score: 50, notes: "Weak checks" },
    },
    summary: "Solid mid-tier plan.",
  });
  const v = parseJudgeResponse(raw);
  assert.equal(v.dimensions.length, 5);
  assert.equal(v.dimensions[0]?.score, 80);
  assert.match(v.summary, /Solid/);
  assert.ok(v.score >= 50 && v.score <= 90);
});

test("parseJudgeResponse tolerates fenced JSON", () => {
  const raw = `Here you go:\n\`\`\`json\n${JSON.stringify({
    dimensions: {
      specificity: { score: 40, notes: "vague" },
      actionability: { score: 40, notes: "vague" },
      completeness: { score: 40, notes: "vague" },
      constraints: { score: 40, notes: "vague" },
      verifiability: { score: 40, notes: "vague" },
    },
    summary: "Weak",
  })}\n\`\`\``;
  const v = parseJudgeResponse(raw);
  assert.equal(v.score, 40);
});

test("weightedJudgeScore uses rubric weights", () => {
  const dims = [
    { id: "specificity" as const, label: "Specificity", score: 100, notes: "" },
    { id: "actionability" as const, label: "Actionability", score: 0, notes: "" },
    { id: "completeness" as const, label: "Completeness", score: 0, notes: "" },
    { id: "constraints" as const, label: "Constraints", score: 0, notes: "" },
    { id: "verifiability" as const, label: "Verifiability", score: 0, notes: "" },
  ];
  // specificity weight 0.2 → 20
  assert.equal(weightedJudgeScore(dims), 20);
});

test("computeAgreement detects matching preference", () => {
  const a = computeAgreement(20, 80, 30, 70);
  assert.equal(a.agrees, true);
  assert.equal(a.localPrefersForged, true);
  assert.equal(a.judgePrefersForged, true);
});

test("computeAgreement detects disagreement", () => {
  const a = computeAgreement(20, 80, 70, 30);
  assert.equal(a.agrees, false);
  assert.match(a.reason, /judge prefers raw/i);
});

test("computeAgreement handles double tie", () => {
  const a = computeAgreement(50, 50, 40, 40);
  assert.equal(a.agrees, true);
});

test("redactSecrets strips API key shapes", () => {
  const s = redactSecrets("Bearer sk-abc123456789 and sk-ant-xyz987654321");
  assert.equal(s.includes("sk-abc"), false);
  assert.match(s, /REDACTED/);
  assert.match(safeErrorMessage(new Error("auth sk-ant-abcdefghij fail")), /REDACTED/);
  assert.equal(safeErrorMessage(new Error("auth sk-ant-abcdefghij fail")).includes("abcdefghij"), false);
});

test("runEval with mocked chat prefers forged locally and reports agreement", async () => {
  const calls: string[] = [];
  const chat: ChatFn = async (messages: ChatMessage[], opts) => {
    const blob = messages.map((m) => m.content).join("\n");
    calls.push(blob.slice(0, 80));
    const isJudge = blob.includes("OUTPUT TO GRADE") || blob.includes("strict evaluator");
    if (isJudge) {
      const forgedish = blob.includes("forged-output") || /Page blueprints|Definition of Done/i.test(blob);
      const score = forgedish ? 85 : 35;
      return {
        text: JSON.stringify({
          dimensions: {
            specificity: { score, notes: "n" },
            actionability: { score, notes: "n" },
            completeness: { score, notes: "n" },
            constraints: { score, notes: "n" },
            verifiability: { score, notes: "n" },
          },
          summary: forgedish ? "Forged plan is stronger." : "Raw plan is thin.",
        }),
        model: opts?.model ?? "mock-judge",
        provider: "openai",
      };
    }
    const isForged = /Prompt label: forged/i.test(blob);
    return {
      text: isForged
        ? "## Brand\nFORGEFIT\n## Pages\nHome, Pricing, Contact\n## Definition of Done\n- build passes\n- Lighthouse ≥ 90"
        : "## Idea\nMaybe a gym site with nice colors.",
      model: opts?.model ?? "mock-runner",
      provider: "openai",
    };
  };

  const result = await runEval({
    brief: "make a website for a gym",
    config: {
      provider: "openai",
      apiKey: "sk-test-key-not-real-0000",
      model: "mock-runner",
      judgeModel: "mock-judge",
    },
    chat,
  });

  assert.equal(result.industryId, "fitness");
  assert.ok(result.local.forged > result.local.raw);
  assert.ok(result.judge.forged.score > result.judge.raw.score);
  assert.equal(result.agreement.agrees, true);
  assert.equal(calls.length, 4);

  const report = formatEvalReport(result);
  assert.match(report, /AGREES/);
  assert.equal(report.includes("sk-test"), false);
});

test("runEval rejects short briefs", async () => {
  await assert.rejects(
    () =>
      runEval({
        brief: "ab",
        config: {
          provider: "openai",
          apiKey: "sk-test-key-not-real-0000",
          model: "x",
        },
        chat: async () => {
          throw new Error("should not call");
        },
      }),
    /at least 3/,
  );
});
