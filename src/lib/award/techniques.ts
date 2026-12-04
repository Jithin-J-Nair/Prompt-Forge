import libraryJson from "../../../data/award/techniques.json";
import type { Technique } from "./types";

type TechniqueLibraryFile = {
  version: string;
  techniques: Technique[];
  moodAliases: Record<string, string[]>;
};

const library = libraryJson as TechniqueLibraryFile;

export function loadTechniqueLibrary(): TechniqueLibraryFile {
  return library;
}

export function detectMoods(brief: string, industryId: string): string[] {
  const text = brief.toLowerCase();
  const moods = new Set<string>();

  for (const [mood, aliases] of Object.entries(library.moodAliases)) {
    if (aliases.some((a) => text.includes(a))) moods.add(mood);
  }

  const industryMoods: Record<string, string[]> = {
    agency: ["portfolio", "immersive", "cinematic"],
    portfolio: ["portfolio", "immersive", "editorial"],
    fitness: ["fitness", "sport", "journey"],
    ecommerce: ["product", "launch", "premium"],
    ai: ["tech", "sci-fi", "immersive"],
    music: ["cinematic", "night", "immersive"],
    events: ["cinematic", "journey", "immersive"],
    travel: ["journey", "cinematic", "organic"],
    beauty: ["organic", "product", "premium"],
    saas: ["tech", "product", "minimal"],
  };
  for (const m of industryMoods[industryId] ?? ["immersive", "cinematic"]) {
    moods.add(m);
  }

  // Expand related mood clusters so product launches don't tie with platform metaphors
  if (moods.has("product") || moods.has("sci-fi")) {
    moods.add("launch");
    moods.add("premium");
    moods.add("hardware");
  }
  if (moods.has("fitness") || moods.has("sport")) {
    moods.add("journey");
    moods.add("cinematic");
  }
  if (moods.has("portfolio")) {
    moods.add("immersive");
    moods.add("cinematic");
    moods.add("editorial");
  }

  if (moods.size === 0) {
    moods.add("immersive");
    moods.add("cinematic");
  }
  return [...moods];
}

export function selectTechniques(opts: {
  brief: string;
  industryId: string;
  seed: number;
  count?: number;
}): Technique[] {
  const moods = detectMoods(opts.brief, opts.industryId);
  const count = opts.count ?? 7;

  const scored = library.techniques.map((t) => {
    let score = 0;
    for (const m of t.moods) {
      if (moods.includes(m)) score += 3;
    }
    if (t.industries.includes(opts.industryId)) score += 4;
    if (t.industries.includes("generic")) score += 1;
    score += (opts.seed + hashId(t.id)) % 3;
    return { t, score };
  });

  scored.sort((a, b) => b.score - a.score || a.t.id.localeCompare(b.t.id));

  const required = ["scroll-camera-spline", "displacement-transition", "preloader-seed"];
  const picked = new Map<string, Technique>();
  for (const id of required) {
    const found = library.techniques.find((t) => t.id === id);
    if (found) picked.set(id, found);
  }
  for (const { t } of scored) {
    if (picked.size >= count) break;
    picked.set(t.id, t);
  }

  return [...picked.values()];
}

function hashId(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return h;
}
