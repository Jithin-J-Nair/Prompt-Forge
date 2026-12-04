"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";
import {
  scorePrompt,
  type PromptScoreResult,
} from "@/lib/score/prompt-score";

const SAMPLE = `# Role
You are a senior product engineer.

## Mission
Build a calm dental clinic site with online booking.

## Non-negotiables
- MUST use Next.js + TypeScript
- NEVER invent testimonials or metrics

## Definition of Done
- [ ] Booking flow works
- [ ] Lighthouse Performance ≥ 90

## Verification
Run \`npm run build\` and fix until green.
`;

export function ScoreConsole() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<PromptScoreResult | null>(null);

  const run = () => {
    setResult(scorePrompt(text));
  };

  const gradeClass = useMemo(() => {
    if (!result) return "";
    if (result.score >= 80) return "text-success";
    if (result.score >= 55) return "text-warning";
    return "text-error";
  }, [result]);

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div>
        <label htmlFor="score-prompt" className="font-display text-lg font-semibold">
          Paste a prompt
        </label>
        <textarea
          id="score-prompt"
          className="textarea mt-3 h-80 w-full font-mono text-sm"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste AGENTS.md, CLAUDE.md, or any build prompt…"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className="btn btn-primary" onClick={run}>
            Score prompt
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setText(SAMPLE);
              setResult(scorePrompt(SAMPLE));
            }}
          >
            Load sample
          </button>
        </div>
        <p className="mt-3 text-sm text-base-content/60">
          Local heuristics only — no network, no API keys.
        </p>
      </div>

      <div className="rounded-box border border-base-300 bg-base-100 p-6">
        {!result ? (
          <p className="text-base-content/60">
            Score a prompt to see dimension breakdown and fix suggestions.
          </p>
        ) : (
          <>
            <p className={clsx("font-display text-5xl font-bold tabular-nums", gradeClass)}>
              {result.score}
              <span className="text-2xl text-base-content/50">/100</span>
            </p>
            <p className="mt-1 font-mono text-sm text-base-content/60">
              Grade {result.grade} · {result.stats.words} words
            </p>

            <ul className="mt-6 space-y-3">
              {result.dimensions.map((d) => (
                <li key={d.id}>
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="font-medium">{d.label}</span>
                    <span className="font-mono tabular-nums">{d.score}</span>
                  </div>
                  <progress
                    className="progress progress-primary mt-1 w-full"
                    value={d.score}
                    max={100}
                  />
                </li>
              ))}
            </ul>

            {result.suggestions.length > 0 ? (
              <div className="mt-8">
                <h2 className="font-display text-lg font-semibold">Fixes</h2>
                <ul className="mt-3 space-y-3">
                  {result.suggestions.slice(0, 8).map((s, i) => (
                    <li key={`${s.dimension}-${i}`} className="text-sm leading-relaxed">
                      <span className="badge badge-outline badge-sm mr-2">{s.severity}</span>
                      <span className="font-medium">{s.message}</span>
                      <p className="mt-1 text-base-content/65">{s.fix}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="mt-8 text-sm text-success">No high-priority suggestions.</p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
