import type { Metadata } from "next";
import Link from "next/link";
import { Nav, Footer, Atmosphere } from "@/components/chrome";
import { EvalConsole } from "@/components/eval-console";

export const metadata: Metadata = {
  title: "Eval — before/after with your API key",
  description:
    "Run a raw brief and its forged mega prompt through your own OpenAI- or Anthropic-compatible key. Judge both outputs and check agreement with the local 0–100 score. Keys are never stored.",
};

export default function EvalPage() {
  return (
    <>
      <Atmosphere />
      <Nav />
      <main className="relative z-10 mx-auto max-w-[1200px] px-5 pt-16 pb-24 md:px-8 md:pt-20">
        <header className="mb-10 max-w-2xl md:mb-14">
          <p className="font-mono text-[11px] tracking-[0.14em] text-primary uppercase">
            Before / after eval
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.03em] md:text-5xl">
            Prove the forge with your key
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-base-content/70">
            Paste an OpenAI- or Anthropic-compatible API key, run a raw brief vs
            the forged mega prompt through a real model, and see whether the local
            0–100 score agrees with a judge rubric. Hosting costs stay at zero —
            bring-your-own-key only.
          </p>
          <p className="mt-3 text-sm text-base-content/60">
            Prefer local lint only?{" "}
            <Link href="/score" className="link link-primary">
              Open the prompt score
            </Link>
            . Batch harness:{" "}
            <code className="font-mono text-xs">npm run bench</code>.
          </p>
        </header>
        <EvalConsole />
      </main>
      <Footer />
    </>
  );
}
