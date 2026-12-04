import type { MotionToken, PerfTierBudget } from "./types";

export function buildMotionTokens(): MotionToken[] {
  return [
    {
      name: "ease.light.out",
      value: "M0,0 C0.16,1 0.3,1 1,1",
      usage: "Text reveals, UI settles, preloader snap",
    },
    {
      name: "ease.light.inOut",
      value: "M0,0 C0.7,0 0.3,1 1,1",
      usage: "Route transitions, panel slides",
    },
    {
      name: "ease.snap",
      value: "M0,0 C0.5,0 0.1,1 1,1",
      usage: "Loader collapse, stamp press",
    },
    {
      name: "dur.micro",
      value: "0.25s",
      usage: "Hovers, toggles",
    },
    {
      name: "dur.ui",
      value: "0.6s",
      usage: "Panels, chips",
    },
    {
      name: "dur.text",
      value: "1.1s",
      usage: "SplitText line reveals",
    },
    {
      name: "dur.section",
      value: "1.6s",
      usage: "Non-scrubbed section morphs",
    },
    {
      name: "dur.route",
      value: "1.4s",
      usage: "WebGL page transition",
    },
    {
      name: "stagger.char",
      value: "0.018s",
      usage: "Character reveals",
    },
    {
      name: "stagger.line",
      value: "0.08s",
      usage: "Line reveals",
    },
    {
      name: "scrub.master",
      value: "1.2",
      usage: "ScrollTrigger scrub on the camera timeline",
    },
    {
      name: "damp.cursor",
      value: "λ=8 (maath damp)",
      usage: "DOM cursor ring follow",
    },
  ];
}

export function buildPerfBudgets(): PerfTierBudget[] {
  return [
    {
      tier: "high",
      dpr: "min(devicePixelRatio, 2)",
      particles: "512×512 GPGPU texture when selected (scale down to 256×256 / 128×128 on mid/low)",
      fluid: "128² when fluid-cursor selected",
      post: "full selective bloom + optional god rays",
      fps: "≥ 50 discrete GPU; laptop fans stay quiet",
    },
    {
      tier: "mid",
      dpr: "1.5",
      particles: "256×256 GPGPU texture when selected",
      fluid: "64² or ripple fallback",
      post: "bloom half-res; no god rays",
      fps: "60 sustained on 2020+ iGPU",
    },
    {
      tier: "low",
      dpr: "1.25",
      particles: "128×128 GPGPU texture when selected",
      fluid: "off — radial ripple uniform only",
      post: "bloom quarter-res",
      fps: "≥ 30 mid-range phone",
    },
    {
      tier: "static",
      dpr: "n/a",
      particles: "0",
      fluid: "off",
      post: "off",
      fps: "n/a — pre-rendered poster + full DOM content",
    },
  ];
}

export function buildSoundDesign(brandName: string): string[] {
  return [
    `Audio is OFF by default. Create AudioContext only on explicit sound-toggle click for ${brandName}.`,
    "Ambient bed: two detuned oscillators + brown-noise hum through a low-pass mapped to scroll progress.",
    "Spatial: HRTF PannerNodes on interactive POIs / nodes; listener position tracks the camera each frame.",
    "UI cues: soft FM ticks on hover/stamp; filtered whoosh tied to camera speed (disabled under reduced-motion).",
    "Pause graph on document visibility hidden; persist toggle in localStorage; fade 0.4s.",
    "Prefer procedural Web Audio. Add Howler only if sprite playback becomes necessary (default: do not).",
  ];
}
