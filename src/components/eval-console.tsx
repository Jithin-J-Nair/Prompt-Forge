"use client";

import { useState } from "react";
import clsx from "clsx";
import type { AgreementResult, LlmProvider } from "@/lib/eval/types";

type EvalApiResult = {
  brief: string;
  industryId: string;
  brandName: string;
  local: {
    raw: number;
    forged: number;
    prefersForged: boolean;
    delta: number;
  };
  judge: {
    raw: { score: number; summary: string };
    forged: { score: number; summary: string };
    prefersForged: boolean;
    delta: number;
  };
  agreement: AgreementResult;
  models: { runner: string; judge: string; provider: LlmProvider };
  rawOutput: string;
  forgedOutput: string;
  forgedPromptChars: number;
  forgedPromptPreview: string;
};

const SAMPLE = "make a website for a neighborhood gym with class booking";

export function EvalConsole() {
  const [brief, setBrief] = useState(SAMPLE);
  const [apiKey, setApiKey] = useState("");
  const [provider, setProvider] = useState<LlmProvider>("openai");
  const [model, setModel] = useState("");
  const [baseUrl, setBaseUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<EvalApiResult | null>(null);

  const run = async () => {
    setBusy(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/eval", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          brief,
          apiKey,
          provider,
          model: model.trim() || undefined,
          baseUrl: baseUrl.trim() || undefined,
        }),
      });
      const data = (await res.json()) as {
        error?: string;
        result?: EvalApiResult;
      };
      if (!res.ok || !data.result) {
        setError(data.error ?? `Request failed (${res.status})`);
        return;
      }
      setResult(data.result);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
      // Drop key from React state after a successful mental model: user asked never store.
      // Keep in the input so they can re-run without re-pasting during the session; never persist.
    }
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="space-y-5">
        <div className="alert alert-info text-sm">
          Bring-your-own-key. The key is sent only with this request — never logged,
          never stored, never committed. There is no server default key.
        </div>

        <label className="form-control w-full">
          <span className="label-text font-display font-semibold">Raw brief</span>
          <textarea
            className="textarea mt-2 h-28 w-full font-body"
            value={brief}
            maxLength={400}
            onChange={(e) => setBrief(e.target.value)}
            placeholder="One lazy sentence…"
          />
        </label>

        <label className="form-control w-full">
          <span className="label-text font-display font-semibold">API key</span>
          <input
            type="password"
            autoComplete="off"
            className="input mt-2 w-full font-mono text-sm"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="sk-… or sk-ant-…"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="form-control w-full">
            <span className="label-text font-display font-semibold">Provider</span>
            <select
              className="select mt-2 w-full"
              value={provider}
              onChange={(e) => setProvider(e.target.value as LlmProvider)}
            >
              <option value="openai">OpenAI-compatible</option>
              <option value="anthropic">Anthropic-compatible</option>
            </select>
          </label>
          <label className="form-control w-full">
            <span className="label-text font-display font-semibold">
              Model (optional)
            </span>
            <input
              className="input mt-2 w-full font-mono text-sm"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder={
                provider === "anthropic"
                  ? "claude-3-5-haiku-latest"
                  : "gpt-4o-mini"
              }
            />
          </label>
        </div>

        <label className="form-control w-full">
          <span className="label-text font-display font-semibold">
            Base URL (optional)
          </span>
          <input
            className="input mt-2 w-full font-mono text-sm"
            value={baseUrl}
            onChange={(e) => setBaseUrl(e.target.value)}
            placeholder="https://api.openai.com/v1"
          />
        </label>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="btn btn-primary"
            disabled={busy || !apiKey.trim() || brief.trim().length < 3}
            onClick={() => void run()}
          >
            {busy ? (
              <span className="loading loading-spinner loading-sm" />
            ) : null}
            Run before/after eval
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            disabled={busy}
            onClick={() => setBrief(SAMPLE)}
          >
            Load sample brief
          </button>
        </div>

        <p className="text-sm text-base-content/60">
          CLI:{" "}
          <code className="font-mono text-xs">
            prompt-forge eval &quot;…&quot;
          </code>{" "}
          · Bench:{" "}
          <code className="font-mono text-xs">npm run bench</code> · see{" "}
          <code className="font-mono text-xs">benchmarks/README.md</code>
        </p>

        {error ? (
          <div className="alert alert-error text-sm" role="alert">
            {error}
          </div>
        ) : null}
      </div>

      <div className="rounded-box border border-base-300 bg-base-100 p-6">
        {!result ? (
          <div className="space-y-3 text-base-content/65">
            <h2 className="font-display text-xl font-semibold text-base-content">
              Empty — no eval yet
            </h2>
            <p>
              Paste a key and run an eval to compare the raw brief vs the forged
              mega prompt. Results are live from your model; nothing is fabricated
              or cached here.
            </p>
            <ol className="list-decimal space-y-1 pl-5 text-sm">
              <li>Forge the brief locally (no LLM).</li>
              <li>Score raw vs forged with the 0–100 linter.</li>
              <li>Run both prompts through your model.</li>
              <li>Judge both outputs; check agreement with the linter.</li>
            </ol>
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <p className="font-mono text-[11px] tracking-[0.14em] text-primary uppercase">
                {result.brandName} · {result.industryId}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em]">
                {result.agreement.agrees ? "Score agrees with judge" : "Score disagrees with judge"}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-base-content/70">
                {result.agreement.reason}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <ScoreCard
                title="Local prompt score"
                raw={result.local.raw}
                forged={result.local.forged}
                delta={result.local.delta}
              />
              <ScoreCard
                title="Judge on outputs"
                raw={result.judge.raw.score}
                forged={result.judge.forged.score}
                delta={result.judge.delta}
              />
            </div>

            <div className="grid gap-4">
              <OutputBlock
                title="Judge · raw output"
                score={result.judge.raw.score}
                summary={result.judge.raw.summary}
                body={result.rawOutput}
              />
              <OutputBlock
                title="Judge · forged output"
                score={result.judge.forged.score}
                summary={result.judge.forged.summary}
                body={result.forgedOutput}
              />
            </div>

            <p className="font-mono text-xs text-base-content/50">
              {result.models.provider} · runner {result.models.runner} · judge{" "}
              {result.models.judge} · forged prompt {result.forgedPromptChars} chars
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function ScoreCard(props: {
  title: string;
  raw: number;
  forged: number;
  delta: number;
}) {
  return (
    <div className="rounded-box border border-base-300 p-4">
      <p className="text-sm font-medium">{props.title}</p>
      <p className="mt-3 font-mono text-sm tabular-nums">
        raw {props.raw} → forged {props.forged}
      </p>
      <p
        className={clsx(
          "mt-1 font-mono text-xs tabular-nums",
          props.delta > 0
            ? "text-success"
            : props.delta < 0
              ? "text-error"
              : "text-base-content/60",
        )}
      >
        Δ {props.delta >= 0 ? "+" : ""}
        {props.delta}
      </p>
    </div>
  );
}

function OutputBlock(props: {
  title: string;
  score: number;
  summary: string;
  body: string;
}) {
  return (
    <details className="rounded-box border border-base-300 p-4">
      <summary className="cursor-pointer font-display font-semibold">
        {props.title}{" "}
        <span className="font-mono text-sm font-normal text-base-content/60">
          {props.score}/100
        </span>
      </summary>
      <p className="mt-3 text-sm text-base-content/70">{props.summary}</p>
      <pre className="mt-3 max-h-64 overflow-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-base-content/80">
        {props.body}
      </pre>
    </details>
  );
}
