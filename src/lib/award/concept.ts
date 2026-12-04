import type { CreativeConcept } from "./types";
import { detectMoods } from "./techniques";

type ConceptSeed = {
  id: string;
  title: (brand: string) => string;
  metaphor: (subject: string) => string;
  world: (subject: string) => string;
  arc: (brand: string, subject: string) => string[]; // brand/subject optional per concept
  why: string;
  moods: string[];
  industries: string[];
  paletteStory: string;
  typePairing: string;
  materialLanguage: string;
};

const CONCEPT_BANK: ConceptSeed[] = [
  {
    id: "constellation-atelier",
    title: (b) => `${b}: Atelier in Orbit`,
    metaphor: (s) =>
      `A creative studio as a zero-gravity atelier — case studies are planets the camera pilots between, not cards in a grid.`,
    world: (s) =>
      `A dark void workshop where unfinished frames and light rigs drift. ${s} work materializes as luminous objects you fly through.`,
    arc: (b, s) => [
      "Preloader: a single aperture iris opens.",
      "Hero: camera emerges inside the atelier; brand wordmark as light beams.",
      "Act I: orbit the first case planet — hover reveals craft process as particle trails.",
      "Act II: fly a ribbon path through three more works.",
      "Act III: capabilities as tool constellations you can rearrange.",
      "Finale: pull back to the full system; contact is a docking hatch.",
    ],
    why: "Maps portfolio browsing to exploration — Active Theory's 'pilot through a world' pattern — without fake award claims.",
    moods: ["portfolio", "immersive", "cinematic"],
    industries: ["agency", "portfolio"],
    paletteStory: "Near-void ink, warm paper highlights, one signal accent from the forged palette — no purple glow soup.",
    typePairing: "Tight grotesk display + restrained mono labels; no decorative serifs unless the brand already uses them.",
    materialLanguage: "Matte metal frames, emissive edges, soft volumetric dust; custom shaders only — no MeshStandardMaterial heroes.",
  },
  {
    id: "signal-object",
    title: (b) => `${b}: The Signal Object`,
    metaphor: () =>
      `The product is a singular artifact in a black-box volume — light, sound and camera treat it like a spacecraft, not a shop photo.`,
    world: (s) =>
      `A sealed chamber with infinite floor grid fading to fog. The ${s} floats center stage; scroll peels layers, materials, and engineering.`,
    arc: (b) => [
      "Preloader: silhouette outline draws itself to real load progress.",
      "Hero: slow orbit; headline as kinetic type beside the object.",
      "Act I: material theater — coatings / mesh / driver (or equivalent) explode on scrub.",
      "Act II: sound-reactive wireframe / field responds to a muted demo tone (user-gated).",
      "Act III: specs as holographic callouts anchored in 3D.",
      "Finale: object reassemble + CTA; chamber lights warm.",
    ],
    why: "Hardware launches win awards when the object is the world. Keeps commerce secondary to craft.",
    moods: ["product", "sci-fi", "launch", "premium", "hardware"],
    industries: ["ecommerce", "ai", "generic", "beauty", "music"],
    paletteStory: "Cold chamber blacks, platinum speculars, one iridescent accent tied to product signal color.",
    typePairing: "Wide technical sans for display; mono for measurements. Huge scale hierarchy.",
    materialLanguage: "Custom PBR-ish shader with iridescence + clearcoat fakes; SDF callout pins; no stock stock-photo hero.",
  },
  {
    id: "body-as-circuit",
    title: (b) => `${b}: Body as Circuit`,
    metaphor: () =>
      `Training is electricity through a living circuit — classes and PRs are nodes; the camera rides the current.`,
    world: () =>
      `An abstract gym-cathedral of light beams and force plates. Members don't appear as stock athletes; motion is the subject.`,
    arc: (b) => [
      "Preloader: a resting heart-line becomes a power meter.",
      "Hero: crane through the circuit; brand + one CTA to book a class.",
      "Act I: follow an energy ribbon through today's schedule nodes.",
      "Act II: descend into a training floor still — class detail without template cards.",
      "Act III: coaching / membership as switchgear you can throw (forms).",
      "Finale: cooldown — ambient dim, map + booking persist in DOM.",
    ],
    why: "Fitness sites usually look like template grids. A circuit metaphor forces cinematic motion and a single conversion path.",
    moods: ["fitness", "sport", "journey", "cinematic"],
    industries: ["fitness", "health"],
    paletteStory: "Deep charcoal, chalk-white type, one hot exertion accent (from palette secondary).",
    typePairing: "Condensed athletic display + readable body sans; mono for times and loads.",
    materialLanguage: "Emissive ribbons, rubber-mat ground shader, bloom on exertion peaks only.",
  },
  {
    id: "vessel-through-system",
    title: (b) => `${b}: Vessel Through the System`,
    metaphor: () =>
      `The product is a navigable system — the user pilots a vessel through stacked volumes of data, process, and proof.`,
    world: () =>
      `Layered volumetric chambers (abstract, non-geographic). Each chamber is a product surface; scroll flies a craft between them.`,
    arc: () => [
      "Preloader: navigation ring calibrates to real load progress.",
      "Hero: vessel emerges into the first chamber; brand as HUD type.",
      "Act I: fly through the core workflow volume.",
      "Act II: dock at a proof chamber (demo / case / metric-free evidence).",
      "Act III: open the control deck (pricing, signup, or primary CTA).",
      "Finale: pull back to the whole system silhouette; persist CTA in DOM.",
    ],
    why: "Exploration-as-narrative without copying any third-party microsite story. Good for platforms and tools.",
    moods: ["tech", "sci-fi", "immersive", "journey"],
    industries: ["ai", "saas", "fintech", "generic"],
    paletteStory: "Deep void, cool instrument lights, one signal accent from the forged palette — no purple glow soup.",
    typePairing: "Technical grotesk display + mono HUD labels; keep body copy in the DOM.",
    materialLanguage: "Instanced volumes, emissive edge shaders, GPGPU dust, fluid cursor optional.",
  },
  {
    id: "liquid-archive",
    title: (b) => `${b}: Liquid Archive`,
    metaphor: () =>
      `Memory as a fluid volume — cursor stirs stories; scroll settles them into readable strata.`,
    world: () =>
      `A volumetric tank of dye and archival frames. Content surfaces as sediment layers you can scrub.`,
    arc: (b) => [
      "Preloader: a drop hits the surface; ripples = load.",
      "Hero: camera half-submerged; brand refracted.",
      "Act I: stir to reveal featured work/products.",
      "Act II: settle into stratified case/detail reading.",
      "Act III: interactive filter as density controls.",
      "Finale: drain to clear glass; contact form remains.",
    ],
    why: "Gives fluid-sim + cursor distortion a narrative job instead of decoration.",
    moods: ["organic", "fluid", "creative", "immersive"],
    industries: ["agency", "beauty", "portfolio", "music", "generic"],
    paletteStory: "Deep teal-black fluid, warm paper archival cards, restrained accent.",
    typePairing: "Humanist sans; display with slight optical sizing; avoid terracotta-cream cliché.",
    materialLanguage: "Fluid velocity refraction, dye trails, glass floor; bloom clamped.",
  },
];

function pickScore(
  seed: ConceptSeed,
  moods: string[],
  industryId: string,
  rng: number,
): number {
  let score = (rng + hash(seed.id)) % 5;
  for (const m of seed.moods) if (moods.includes(m)) score += 4;
  if (seed.industries.includes(industryId)) score += 5;
  return score;
}

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h >>> 0);
}

export function synthesizeCreativeConcept(opts: {
  brief: string;
  brandName: string;
  subject: string;
  industryId: string;
  seed: number;
  paletteNote: string;
}): CreativeConcept {
  const moods = detectMoods(opts.brief, opts.industryId);
  const ranked = CONCEPT_BANK.map((c) => ({
    c,
    score: pickScore(c, moods, opts.industryId, opts.seed),
  })).sort((a, b) => b.score - a.score || a.c.id.localeCompare(b.c.id));

  const winner = ranked[0].c;
  const rejected = ranked.slice(1, 3).map(({ c }) => ({
    id: c.id,
    title: c.title(opts.brandName),
    whyNot:
      c.id === ranked[1]?.c.id
        ? "Strong, but less specific to this brief's dominant mood signals."
        : "Viable alternate — kept as foil; do not build unless Wow Audit forces a concept swap.",
  }));

  const forbidden = [
    "Purple-on-white / purple-to-indigo gradient themes",
    "Warm cream (#F4F1EA-ish) + terracotta serif 'premium' default",
    "Card-grid heroes and floating badge stickers on media",
    "Stock MeshStandardMaterial as the hero look",
    "Lorem ipsum, fake metrics, fake testimonials",
    "Emoji clusters and glow soup",
  ];

  return {
    id: winner.id,
    title: winner.title(opts.brandName),
    metaphor: winner.metaphor(opts.subject),
    world: winner.world(opts.subject),
    narrativeArc: winner.arc(opts.brandName, opts.subject),
    whyThis: `${winner.why} Palette cue: ${opts.paletteNote}`,
    rejected,
    artDirection: {
      paletteStory: winner.paletteStory,
      typePairing: winner.typePairing,
      materialLanguage: winner.materialLanguage,
      forbidden,
    },
  };
}
