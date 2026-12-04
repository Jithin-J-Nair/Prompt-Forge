import type { Metadata } from "next";
import Link from "next/link";
import { Nav, Footer, Atmosphere } from "@/components/chrome";
import { ScoreConsole } from "@/components/score-console";

export const metadata: Metadata = {
  title: "Prompt score — local quality linter",
  description:
    "Paste any build prompt and get a deterministic 0–100 score with fix suggestions. No API keys.",
};

export default function ScorePage() {
  return (
    <>
      <Atmosphere />
      <Nav />
      <main className="relative z-10 mx-auto max-w-[1200px] px-5 pt-16 pb-24 md:px-8 md:pt-20">
        <header className="mb-10 max-w-2xl md:mb-14">
          <p className="font-mono text-[11px] tracking-[0.14em] text-primary uppercase">
            Prompt score
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.03em] md:text-5xl">
            Lint any prompt locally
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-base-content/70">
            Structure, constraints, acceptance criteria, verification loop, and
            clarity — scored 0–100 with actionable fixes. Same engine as{" "}
            <code className="font-mono text-sm">prompt-forge score</code> and the
            MCP <code className="font-mono text-sm">score_prompt</code> tool.
          </p>
          <p className="mt-3 text-sm text-base-content/60">
            Prefer forging first?{" "}
            <Link href="/forge" className="link link-primary">
              Open the forge
            </Link>
            .
          </p>
        </header>
        <ScoreConsole />
      </main>
      <Footer />
    </>
  );
}
