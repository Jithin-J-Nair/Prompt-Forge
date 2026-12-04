import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "PromptForge — one lazy sentence in, a twelve-section build spec out";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 64,
          background: "linear-gradient(155deg, #1a2a4a 0%, #0f1a30 55%, #2a1810 100%)",
          color: "#f4f6fa",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 420,
            height: 420,
            borderRadius: 999,
            background: "radial-gradient(circle, rgba(232,110,40,0.55), transparent 70%)",
            right: 80,
            top: 40,
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 820 }}>
          <div style={{ fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "#f09a52" }}>
            PromptForge
          </div>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.05, letterSpacing: -1.5 }}>
            One lazy sentence in. A twelve-section build spec out.
          </div>
          <div style={{ fontSize: 26, color: "rgba(244,246,250,0.75)", lineHeight: 1.35 }}>
            Deterministic forge for AI coding agents — no LLM calls inside.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
