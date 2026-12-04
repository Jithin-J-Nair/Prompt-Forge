import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "PromptForge Playground — forge a prompt with zero setup";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default playground card; shared briefs use `/api/og?q=…` via generateMetadata. */
export default function PlaygroundOgImage() {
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
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "#f09a52" }}>
          PromptForge · Playground
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 900 }}>
          <div style={{ fontSize: 54, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1 }}>
            Zero-setup playground
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.35,
              color: "rgba(244,246,250,0.8)",
              padding: "20px 24px",
              borderRadius: 12,
              border: "1px solid rgba(255,255,255,0.15)",
              background: "rgba(255,255,255,0.06)",
            }}
          >
            No database. No API keys. Share the URL.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
