"use client";

import dynamic from "next/dynamic";
import { HeroFallback } from "./hero-canvas";

const HeroCanvas = dynamic(
  () => import("./hero-canvas").then((m) => m.HeroCanvas),
  {
    ssr: false,
    loading: () => <HeroFallback className="absolute inset-0" />,
  },
);

export function HeroWebGL({ className }: { className?: string }) {
  return <HeroCanvas className={className} />;
}

export { HeroFallback };
