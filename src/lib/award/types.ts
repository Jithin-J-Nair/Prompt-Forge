import type { EnhancedSpec } from "@/lib/engine/enhancer";

export type ForgeTier = "standard" | "award";

export type TechniqueCost = "low" | "mid" | "high";

export type TechniqueRecipe = {
  pipeline: string;
  uniforms: string[];
  tierCounts: Record<string, number>;
  glslChunks: string[];
};

export type Technique = {
  id: string;
  name: string;
  summary: string;
  moods: string[];
  industries: string[];
  cost: TechniqueCost;
  recipe: TechniqueRecipe;
  references: string[];
};

export type CameraMove =
  | "dolly-in"
  | "dolly-out"
  | "orbit"
  | "fly-through"
  | "crane-up"
  | "crane-down"
  | "truck"
  | "push-through"
  | "top-down-settle"
  | "static-still";

export type Shot = {
  id: string;
  act: number;
  name: string;
  progress: [number, number];
  durationHintSec: number;
  camera: {
    move: CameraMove;
    from: string;
    to: string;
    lookAt: string;
    ease: string;
    fov: [number, number];
    bankDeg: number;
  };
  scene: string;
  techniques: string[];
  dom: string;
  audio: string;
  reducedMotion: string;
  perfBudget: {
    targetFps: number;
    maxDrawCalls: number;
    notes: string;
  };
};

export type CreativeConcept = {
  id: string;
  title: string;
  metaphor: string;
  world: string;
  narrativeArc: string[];
  whyThis: string;
  rejected: { id: string; title: string; whyNot: string }[];
  artDirection: {
    paletteStory: string;
    typePairing: string;
    materialLanguage: string;
    forbidden: string[];
  };
};

export type TransitionRule = {
  from: string;
  to: string;
  techniqueId: string;
  durationSec: number;
  ease: string;
  notes: string;
};

export type MotionToken = {
  name: string;
  value: string;
  usage: string;
};

export type PerfTierBudget = {
  tier: "high" | "mid" | "low" | "static";
  dpr: string;
  particles: string;
  fluid: string;
  post: string;
  fps: string;
};

export type AwardSpec = {
  tier: "award";
  rawPrompt: string;
  base: EnhancedSpec;
  concept: CreativeConcept;
  techniques: Technique[];
  shots: Shot[];
  transitions: TransitionRule[];
  motionTokens: MotionToken[];
  soundDesign: string[];
  perfBudgets: PerfTierBudget[];
  bootstrapScript: string;
  wowAuditRubric: string;
  masterPrompt: string;
  stats: {
    words: number;
    chars: number;
    shots: number;
    techniques: number;
  };
};
