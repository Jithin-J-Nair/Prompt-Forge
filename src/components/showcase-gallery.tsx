"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import clsx from "clsx";
import type { ShowcaseSample, ShowcaseTier } from "@/lib/showcase/samples";

function downloadText(filename: string, body: string) {
  const blob = new Blob([body], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function ShowcaseGallery({ samples }: { samples: ShowcaseSample[] }) {
  const [tier, setTier] = useState<ShowcaseTier>("mega");
  const [copied, setCopied] = useState(false);
  const active = useMemo(
    () => samples.find((s) => s.tier === tier) ?? samples[0],
    [samples, tier],
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(active.prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
      <div role="tablist" aria-label="Forge tier" className="flex flex-row gap-2 lg:flex-col">
        {samples.map((s) => (
          <button
            key={s.tier}
            type="button"
            role="tab"
            aria-selected={s.tier === tier}
            className={clsx(
              "rounded-field border px-4 py-3 text-left transition-colors",
              s.tier === tier
                ? "border-primary bg-primary/10 text-base-content"
                : "border-base-300 hover:bg-base-200/70",
            )}
            onClick={() => setTier(s.tier)}
          >
            <span className="block font-display text-lg font-semibold">{s.label}</span>
            <span className="mt-1 block text-sm text-base-content/65">{s.blurb}</span>
          </button>
        ))}
      </div>

      <div>
        <div className="flex flex-col gap-4 border-b border-base-300 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] tracking-[0.12em] text-primary uppercase">
              {active.label} · real engine output
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">
              {active.brandName}
            </h2>
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-base-content/70">
              Brief: “{active.brief}”
            </p>
            <p className="mt-2 font-mono text-xs text-base-content/55">
              {active.wordCount.toLocaleString()} words · {active.title}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-primary gap-2" onClick={() => void copy()}>
              {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
              {copied ? "Copied" : "Copy prompt"}
            </button>
            <button
              type="button"
              className="btn btn-outline gap-2"
              onClick={() =>
                downloadText(
                  `promptforge-${active.tier}-${active.brandName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.md`,
                  active.prompt,
                )
              }
            >
              <Download className="size-4" />
              Download
            </button>
          </div>
        </div>

        <pre
          className="spec-markdown mt-6 max-h-[70vh] overflow-auto rounded-box border border-base-300 bg-base-200/50 p-5"
          tabIndex={0}
          aria-label={`${active.label} generated prompt`}
        >
          {active.prompt}
        </pre>
      </div>
    </div>
  );
}
