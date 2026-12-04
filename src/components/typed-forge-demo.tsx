"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import clsx from "clsx";
import { enhancePrompt } from "@/lib/engine/enhancer";

const DEMO_BRIEF = "make a website for a gym";

/**
 * Live brief → structured prompt demo. Runs the real enhance engine in-browser
 * (deterministic, no network). Respects prefers-reduced-motion.
 */
export function TypedForgeDemo() {
  const reduce = useReducedMotion();
  const spec = useMemo(() => enhancePrompt(DEMO_BRIEF), []);
  const preview = useMemo(() => {
    const lines = [
      `# ${spec.title}`,
      `Brand: ${spec.brand.name} — “${spec.brand.slogan}”`,
      `Industry: ${spec.industry}`,
      "",
      "## Mission",
      spec.brand.mission,
      "",
      "## Pages",
      ...spec.pages.slice(0, 4).map((p) => `- ${p.name} (${p.path})`),
      "",
      "## Palette",
      ...spec.brand.palette.slice(0, 4).map((sw) => `- ${sw.role}: ${sw.hex}`),
    ];
    return lines.join("\n");
  }, [spec]);

  const [briefShown, setBriefShown] = useState(reduce ? DEMO_BRIEF : "");
  const [promptShown, setPromptShown] = useState(reduce ? preview : "");
  const [phase, setPhase] = useState<"brief" | "forge" | "prompt">(
    reduce ? "prompt" : "brief",
  );
  const runId = useRef(0);

  useEffect(() => {
    if (reduce) return;
    const id = ++runId.current;
    let timer: ReturnType<typeof setTimeout>;

    const type = (
      full: string,
      setter: (s: string) => void,
      speed: number,
      done: () => void,
    ) => {
      let i = 0;
      const tick = () => {
        if (runId.current !== id) return;
        i += 1;
        setter(full.slice(0, i));
        if (i < full.length) {
          timer = setTimeout(tick, speed);
        } else {
          done();
        }
      };
      timer = setTimeout(tick, speed);
    };

    // Defer resets so the effect body stays subscription-only for the linter.
    timer = setTimeout(() => {
      if (runId.current !== id) return;
      setBriefShown("");
      setPromptShown("");
      setPhase("brief");
      type(DEMO_BRIEF, setBriefShown, 42, () => {
        if (runId.current !== id) return;
        setPhase("forge");
        timer = setTimeout(() => {
          if (runId.current !== id) return;
          setPhase("prompt");
          type(preview, setPromptShown, 8, () => undefined);
        }, 520);
      });
    }, 0);

    return () => {
      runId.current += 1;
      clearTimeout(timer);
    };
  }, [preview, reduce]);

  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
      <div>
        <p className="font-mono text-[11px] tracking-[0.14em] text-primary uppercase">
          Live forge · no API keys
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
          Brief in. Spec out.
        </h2>
        <p className="mt-4 max-w-md text-[17px] leading-relaxed text-base-content/70">
          Watch the real engine turn one lazy sentence into a structured build
          contract — same output every time, no LLM inside the forge.
        </p>
        <div className="mt-8 rounded-box border border-base-300 bg-base-200/70 p-5">
          <p className="font-mono text-[10px] tracking-wide text-base-content/55 uppercase">
            One-line brief
          </p>
          <p className="mt-3 font-display text-xl font-semibold tracking-tight">
            {briefShown}
            {phase === "brief" ? (
              <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.1em] bg-primary" aria-hidden />
            ) : null}
          </p>
          <p
            className={clsx(
              "mt-4 font-mono text-xs",
              phase === "forge" ? "text-primary" : "text-base-content/45",
            )}
            aria-live="polite"
          >
            {phase === "brief"
              ? "typing brief…"
              : phase === "forge"
                ? "forging brand · tokens · pages…"
                : `${spec.stats.words.toLocaleString()} words · ${spec.stats.pages} pages · deterministic`}
          </p>
        </div>
      </div>

      <div
        data-theme="forge-night"
        className="min-h-[320px] overflow-hidden rounded-box border border-white/15 bg-base-100"
      >
        <div className="border-b border-white/10 px-4 py-3 font-mono text-[10px] tracking-wide text-base-content/55 uppercase">
          Generated mega prompt · preview
        </div>
        <pre
          className="spec-markdown max-h-[420px] overflow-auto p-4 text-base-content/85"
          tabIndex={0}
          aria-label="Generated prompt preview"
        >
          {promptShown}
          {phase === "prompt" && promptShown.length < preview.length ? (
            <span className="inline-block h-[1em] w-[2px] bg-primary" aria-hidden />
          ) : null}
        </pre>
      </div>
    </div>
  );
}
