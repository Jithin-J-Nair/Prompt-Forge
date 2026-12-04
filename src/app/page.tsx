import type { Metadata } from "next";
import { Nav, Footer, Atmosphere } from "@/components/chrome";
import { HomeView } from "@/components/home-view";

export const metadata: Metadata = {
  title: "PromptForge — one lazy sentence in, a twelve-section build spec out",
  description:
    "Deterministic website build specs for AI coding agents. WebGL showcase, zero-setup playground, no API keys required.",
  openGraph: {
    title: "PromptForge",
    description:
      "One lazy sentence in. A twelve-section website build spec out — deterministic, no LLM inside the forge.",
  },
};

export default function HomePage() {
  return (
    <>
      <Atmosphere />
      <Nav />
      <main className="relative z-10">
        <HomeView />
      </main>
      <Footer />
    </>
  );
}
