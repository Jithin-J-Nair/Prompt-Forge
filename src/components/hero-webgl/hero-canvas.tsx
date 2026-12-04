"use client";

import { Canvas } from "@react-three/fiber";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";
import { ForgeScene } from "./forge-scene";

type HeroCanvasProps = {
  className?: string;
};

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

const emptySubscribe = () => () => undefined;

/** Static CSS fallback when WebGL is unavailable or motion is reduced. */
export function HeroFallback({ className }: { className?: string }) {
  return (
    <div
      className={className}
      aria-hidden
      style={{
        backgroundColor: "oklch(22% 0.07 255)",
        backgroundImage:
          "linear-gradient(oklch(100% 0 0 / 0.07) 1px, transparent 1px)," +
          "linear-gradient(90deg, oklch(100% 0 0 / 0.07) 1px, transparent 1px)," +
          "radial-gradient(ellipse 70% 55% at 50% 42%, oklch(55% 0.18 45 / 0.45), transparent 70%)",
        backgroundSize: "96px 96px, 96px 96px, auto",
      }}
    />
  );
}

export function HeroCanvas({ className }: HeroCanvasProps) {
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.5 });
  const [visible, setVisible] = useState(true);
  const webgl = useSyncExternalStore(emptySubscribe, supportsWebGL, () => false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce) return;
    const onScroll = () => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight * 0.35);
      const raw = Math.min(1, Math.max(0, -rect.top / total));
      setProgress(raw);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduce]);

  const showCanvas = webgl && !reduce;

  return (
    <div
      ref={wrapRef}
      className={className}
      onPointerMove={(e) => {
        if (reduce || !showCanvas) return;
        const r = e.currentTarget.getBoundingClientRect();
        setPointer({
          x: (e.clientX - r.left) / Math.max(1, r.width),
          y: 1 - (e.clientY - r.top) / Math.max(1, r.height),
        });
      }}
    >
      {showCanvas ? (
        <Canvas
          aria-hidden
          dpr={[1, 1.5]}
          frameloop={visible ? "always" : "never"}
          gl={{
            antialias: false,
            powerPreference: "high-performance",
            alpha: true,
          }}
          camera={{ position: [0, 0.05, 2.35], fov: 42, near: 0.1, far: 20 }}
          style={{ width: "100%", height: "100%" }}
        >
          <ForgeScene progress={progress} reduced={false} pointer={pointer} />
        </Canvas>
      ) : (
        <HeroFallback className="absolute inset-0" />
      )}
    </div>
  );
}
