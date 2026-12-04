import type { Metadata } from "next";
import { Suspense } from "react";
import { Nav, Footer, Atmosphere } from "@/components/chrome";
import { ForgeConsole } from "@/components/forge-console";
import { ForgePageIntro } from "@/components/forge-page-intro";

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams;
  const raw = params.q ?? params.brief;
  const brief = (Array.isArray(raw) ? raw[0] : raw)?.trim() ?? "";
  const tierRaw = params.tier;
  const tier = (Array.isArray(tierRaw) ? tierRaw[0] : tierRaw) === "award" ? "award" : "standard";

  const ogQuery = new URLSearchParams();
  if (brief) ogQuery.set("q", brief.slice(0, 120));
  if (tier === "award") ogQuery.set("tier", "award");
  const ogPath = `/api/og${ogQuery.toString() ? `?${ogQuery.toString()}` : ""}`;

  const title = brief
    ? `Forge: ${brief.slice(0, 48)}${brief.length > 48 ? "…" : ""}`
    : "Playground — forge a prompt with zero setup";
  const description = brief
    ? `Shared PromptForge brief (${tier} tier). Open to forge the full build spec — no API keys required.`
    : "Run PromptForge in the browser with no database and no API keys. Share forged briefs via URL.";

  return {
    title,
    description,
    openGraph: {
      title: brief ? `PromptForge · ${brief.slice(0, 60)}` : "PromptForge Playground",
      description,
      images: [{ url: ogPath, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: brief ? `PromptForge · ${brief.slice(0, 60)}` : "PromptForge Playground",
      description,
      images: [ogPath],
    },
  };
}

export default function PlaygroundPage() {
  return (
    <>
      <Atmosphere />
      <Nav />
      <main className="relative z-10 mx-auto max-w-[1200px] px-5 pt-16 pb-24 md:px-8 md:pt-20">
        <ForgePageIntro
          title="Playground"
          body="Zero setup. No database. No API keys. The forge runs in-memory on this deployment — share a URL with your brief encoded in the query string."
        />
        <Suspense fallback={<div className="skeleton h-[420px] rounded-box" />}>
          <ForgeConsole shareBasePath="/playground" />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
