"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import clsx from "clsx";
import { useReducedMotion } from "framer-motion";
import { HeroWebGL } from "@/components/hero-webgl";
import { Magnetic } from "@/components/magnetic";
import { TypedForgeDemo } from "@/components/typed-forge-demo";
import { HERO_ROTATIONS } from "@/lib/templates";
import { useLocale } from "@/lib/i18n";

const h2 =
  "font-display text-4xl leading-[1.05] font-bold tracking-[-0.025em] text-balance md:text-5xl lg:text-[3.25rem]";

export function HomeView() {
  const router = useRouter();
  const { t } = useLocale();
  const [quick, setQuick] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(
      () => setPhraseIndex((i) => (i + 1) % HERO_ROTATIONS.length),
      3200,
    );
    return () => window.clearInterval(id);
  }, [reduce]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = quick.trim();
    router.push(q ? `/playground?q=${encodeURIComponent(q)}` : "/playground");
  };

  return (
    <>
      {/* Hero: one composition — brand, headline, support, CTA, full-bleed WebGL */}
      <section
        data-theme="forge-night"
        className="relative -mt-16 min-h-[100dvh] overflow-hidden pt-16"
        aria-labelledby="hero-h"
      >
        <HeroWebGL className="pointer-events-none absolute inset-0 z-0" />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-base-100/25 via-transparent to-base-100/80" />

        <div className="relative z-10 mx-auto flex min-h-[calc(100dvh-4rem)] max-w-[1200px] flex-col justify-end px-5 pb-16 md:px-8 md:pb-24">
          <div className={clsx("max-w-2xl", !reduce && "hero-enter-copy")}>
            <h1
              id="hero-h"
              className="font-display text-5xl leading-[0.98] font-bold tracking-[-0.035em] text-balance sm:text-6xl lg:text-[4.75rem]"
            >
              PromptForge
            </h1>
            <p className="mt-5 max-w-[32rem] text-lg leading-relaxed text-base-content/80">
              Industry templates, an explainable 0–100 score, and a BYOK eval that
              proves it — plus MCP and CLI where you already work.
            </p>

            <form
              onSubmit={submit}
              className="pointer-events-auto mt-9 flex w-full max-w-xl flex-col gap-3 sm:flex-row sm:items-stretch"
              role="search"
            >
              <label htmlFor="quick-brief" className="sr-only">
                {t("home.quickLabel")}
              </label>
              <input
                id="quick-brief"
                value={quick}
                onChange={(e) => setQuick(e.target.value)}
                placeholder={HERO_ROTATIONS[phraseIndex]}
                maxLength={200}
                className="input input-lg w-full flex-1 border-white/25 bg-white/10 font-body text-base placeholder:text-base-content/50"
              />
              <Magnetic>
                <button type="submit" className="btn btn-primary btn-lg shrink-0">
                  Open playground
                </button>
              </Magnetic>
            </form>

            <p className="pointer-events-auto mt-4 text-sm text-base-content/65">
              Or explore the{" "}
              <Link href="/showcase" className="link link-hover font-medium text-base-content">
                showcase
              </Link>{" "}
              of real forged prompts.
            </p>
          </div>
        </div>
      </section>

      <section id="demo" className="border-t border-base-300 px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-[1200px]">
          <TypedForgeDemo />
        </div>
      </section>

      <section
        data-theme="forge-night"
        className="blueprint border-t border-white/10 px-5 py-20 md:px-8 md:py-28"
      >
        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-2 lg:items-end">
          <div>
            <h2 className={`${h2} max-w-xl`}>Built with the techniques award mode teaches.</h2>
            <p className="mt-5 max-w-md text-[17px] leading-relaxed text-base-content/70">
              This site is the proof: WebGL hero, custom shader, scroll camera,
              route transitions, magnetic CTAs, typed forge demo — with reduced-motion
              and no-WebGL fallbacks.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Magnetic>
              <Link href="/playground" className="btn btn-primary btn-lg">
                Try the playground
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href="/showcase" className="btn btn-outline btn-lg gap-2">
                View showcase
                <ArrowRight className="size-4" />
              </Link>
            </Magnetic>
          </div>
        </div>
      </section>

      <section className="border-t border-base-300 px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-[1200px]">
          <h2 className={`${h2} max-w-2xl`}>Three ways to forge.</h2>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-base-content/70">
            Same engine. Different depth. Zero API keys required on the live demo.
          </p>
          <ul className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                href: "/showcase",
                title: "Standard",
                body: "Structured brand, palette, and page pack from a one-line brief.",
              },
              {
                href: "/showcase",
                title: "Mega",
                body: "Full twelve-section mega prompt — mission through definition of done.",
              },
              {
                href: "/playground?tier=award&q=immersive%20portfolio%20for%20a%20creative%20studio",
                title: "Award",
                body: "Director-grade immersive contract: storyboard, shaders, perf budgets.",
              },
            ].map((item) => (
              <li key={item.title} className="border-t-2 border-primary/40 pt-5">
                <h3 className="font-display text-2xl font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-base-content/70">{item.body}</p>
                <Link href={item.href} className="link link-primary mt-4 inline-flex text-sm">
                  See an example
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        data-theme="forge-night"
        className="blueprint -mb-px px-5 py-24 md:px-8 md:py-32"
      >
        <div className="mx-auto flex max-w-[1200px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="max-w-3xl font-display text-5xl leading-[1.02] font-bold tracking-[-0.03em] text-balance md:text-7xl">
              Forge something.
            </h2>
            <p className="mt-5 max-w-md text-lg text-base-content/75">
              No account. No database. Share the URL when you are done.
            </p>
          </div>
          <Magnetic>
            <Link href="/playground" className="btn btn-primary btn-lg">
              Open playground
            </Link>
          </Magnetic>
        </div>
      </section>
    </>
  );
}
