import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const brief = (searchParams.get("q") ?? searchParams.get("brief") ?? "").trim().slice(0, 120);
  const tier = searchParams.get("tier") === "award" ? "Award" : "Standard";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background: "linear-gradient(155deg, #1a2a4a 0%, #0f1a30 60%, #241810 100%)",
          color: "#f4f6fa",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div style={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
          <div style={{ fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "#f09a52" }}>
            PromptForge · Playground
          </div>
          <div style={{ fontSize: 20, color: "rgba(244,246,250,0.65)" }}>{tier} tier</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 920 }}>
          <div style={{ fontSize: 52, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1 }}>
            {brief ? "Shared forge brief" : "Zero-setup playground"}
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.35,
              color: "rgba(244,246,250,0.82)",
              padding: "20px 24px",
              borderRadius: 12,
              border: "1px solid rgba(255,255,255,0.15)",
              background: "rgba(255,255,255,0.06)",
            }}
          >
            {brief
              ? `“${brief}${brief.length >= 120 ? "…" : ""}”`
              : "No database. No API keys. Share the URL."}
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
