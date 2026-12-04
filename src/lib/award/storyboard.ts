import type { CameraMove, Shot, Technique, TransitionRule } from "./types";

const EASES = [
  "light.out (CustomEase M0,0 C0.16,1 0.3,1 1,1)",
  "light.inOut (CustomEase M0,0 C0.7,0 0.3,1 1,1)",
  "scrub:1.2 (ScrollTrigger)",
];

function moveForAct(act: number, seed: number): CameraMove {
  const moves: CameraMove[] = [
    "static-still",
    "orbit",
    "dolly-in",
    "fly-through",
    "push-through",
    "crane-up",
    "top-down-settle",
    "crane-down",
    "truck",
    "dolly-out",
  ];
  return moves[(act + seed) % moves.length];
}

export function buildStoryboard(opts: {
  brandName: string;
  conceptTitle: string;
  narrativeArc: string[];
  techniques: Technique[];
  seed: number;
}): { shots: Shot[]; transitions: TransitionRule[] } {
  const techIds = opts.techniques.map((t) => t.id);
  const has = (id: string) => techIds.includes(id);
  const arc = opts.narrativeArc;
  const n = Math.max(arc.length, 6);
  const shots: Shot[] = [];

  for (let i = 0; i < n; i++) {
    const start = i / n;
    const end = (i + 1) / n;
    const actTechs = techIds.filter((_, idx) => (idx + i + opts.seed) % 3 !== 2).slice(0, 4);
    if (i === 0 && has("preloader-seed")) actTechs.unshift("preloader-seed");
    if (has("scroll-camera-spline") && i > 0) actTechs.push("scroll-camera-spline");
    if (has("fluid-cursor") && (i === 1 || i === 2)) actTechs.push("fluid-cursor");
    if (has("godrays-lite") && i === n - 1) actTechs.push("godrays-lite");

    const move = i === 0 ? "static-still" : moveForAct(i, opts.seed);
    shots.push({
      id: `shot-${i}`,
      act: i,
      name: arc[i]?.split(":")[0]?.trim() || `Act ${i}`,
      progress: [round(start), round(end)],
      durationHintSec: i === 0 ? 4.5 : 0,
      camera: {
        move,
        from: cameraAnchor(i, "from", opts.seed),
        to: cameraAnchor(i, "to", opts.seed),
        lookAt: cameraAnchor(i, "look", opts.seed),
        ease: i === 0 ? EASES[0] : EASES[2],
        fov: i === 0 ? [40, 40] : ([42 - (i % 3) * 4, 35 + (i % 2) * 6] as [number, number]),
        bankDeg: i === 0 ? 0 : 4 + (i % 4) * 2,
      },
      scene: arc[i] || `Scene ${i} for ${opts.conceptTitle}`,
      techniques: [...new Set(actTechs)],
      dom:
        i === 0
          ? "Mono progress 000–100 tied to real load; skip on key/click."
          : i === 1
            ? `Brand ${opts.brandName} as hero type; one headline; one support line; one primary CTA; scroll cue.`
            : "Section headline + ≤2 short paragraphs; never cover the visual plane with cards.",
      audio:
        i === 0
          ? "Silent by default; optional sub-bass swell only if sound already on."
          : "Ambient bed filter opens with progress; spatial tick on interactive hits.",
      reducedMotion:
        "Replace camera flight with a still composition + 0.6s crossfade; keep content order identical.",
      perfBudget: {
        targetFps: i === 0 ? 60 : 60,
        maxDrawCalls: 60,
        notes:
          i > n - 2
            ? "Finale may enable god rays on high tier only; drop first under pressure."
            : "Prefer lowering DPR before removing the hero technique.",
      },
    });
  }

  const transitions: TransitionRule[] = [
    {
      from: "journey-home",
      to: "detail-or-secondary-route",
      techniqueId: has("displacement-transition")
        ? "displacement-transition"
        : "displacement-transition",
      durationSec: 1.4,
      ease: EASES[1],
      notes:
        "Intercept internal links. Canvas stays mounted. DOM may use View Transitions API when supported; WebGL noise-mask covers the swap.",
    },
    {
      from: "any-route",
      to: "reduced-motion",
      techniqueId: "opacity-crossfade",
      durationSec: 0.3,
      ease: "none",
      notes: "If prefers-reduced-motion or static tier: 0.3s opacity only — no displacement.",
    },
  ];

  return { shots, transitions };
}

function round(n: number): number {
  return Math.round(n * 1000) / 1000;
}

function cameraAnchor(act: number, kind: "from" | "to" | "look", seed: number): string {
  const y = 40 + act * 30 + (seed % 17);
  const z = 900 - act * 110;
  if (kind === "look") return `[0, ${Math.max(10, y - 80)}, 0] world focus`;
  if (kind === "from") return `[${(act % 2 === 0 ? -1 : 1) * 40}, ${y + 40}, ${z}]`;
  return `[${(act % 2 === 0 ? 1 : -1) * 20}, ${Math.max(20, y - 20)}, ${Math.max(40, z - 160)}]`;
}
