import { forgeAward } from "@/lib/award";
import { enhancePrompt } from "@/lib/engine/enhancer";

export type ShowcaseTier = "standard" | "mega" | "award";

export type ShowcaseSample = {
  tier: ShowcaseTier;
  label: string;
  blurb: string;
  brief: string;
  brandName: string;
  title: string;
  wordCount: number;
  prompt: string;
};

/**
 * Real engine outputs for the public /showcase gallery.
 * standard + mega use enhancePrompt (default forge); award uses forgeAward.
 * "mega" surfaces the full 12-section mega prompt; "standard" surfaces a
 * shorter structured pack built from the same engine fields.
 */
export function buildShowcaseSamples(): ShowcaseSample[] {
  const gymBrief = "make a website for a gym";
  const coffeeBrief =
    "website for a small-batch specialty coffee roastery with subscriptions";
  const studioBrief = "immersive portfolio for a creative studio";

  const gym = enhancePrompt(gymBrief);
  const coffee = enhancePrompt(coffeeBrief);
  const award = forgeAward(studioBrief);

  const standardPack = [
    `# ${gym.title}`,
    "",
    `Brief: ${gym.rawPrompt}`,
    `Industry: ${gym.industry} (${Math.round(gym.confidence * 100)}% confidence)`,
    "",
    `## Brand — ${gym.brand.name}`,
    `Slogan: ${gym.brand.slogan}`,
    `Mission: ${gym.brand.mission}`,
    `Tone: ${gym.brand.tone.join(" · ")}`,
    "",
    "## Palette",
    ...gym.brand.palette.map((sw) => `- ${sw.role}: \`${sw.hex}\` — ${sw.note}`),
    "",
    "## Pages",
    ...gym.pages.map((p) => `- **${p.name}** (\`${p.path}\`) — ${p.purpose}`),
    "",
    "## Stack",
    ...gym.techStack.map((t) => `- ${t.layer}: ${t.choice}`),
  ].join("\n");

  return [
    {
      tier: "standard",
      label: "Standard",
      blurb: "Structured brand + pages pack from the default forge.",
      brief: gymBrief,
      brandName: gym.brand.name,
      title: gym.title,
      wordCount: standardPack.split(/\s+/).filter(Boolean).length,
      prompt: standardPack,
    },
    {
      tier: "mega",
      label: "Mega",
      blurb: "Full twelve-section mega prompt — paste straight into an agent.",
      brief: coffeeBrief,
      brandName: coffee.brand.name,
      title: coffee.title,
      wordCount: coffee.stats.words,
      prompt: coffee.megaPrompt,
    },
    {
      tier: "award",
      label: "Award",
      blurb: "Director-grade immersive WebGL contract with storyboard + techniques.",
      brief: studioBrief,
      brandName: award.base.brand.name,
      title: award.concept.title,
      wordCount: award.stats.words,
      prompt: award.masterPrompt,
    },
  ];
}
