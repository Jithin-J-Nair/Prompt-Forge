import { NextResponse } from "next/server";
import { forgeAward, isAwardTier } from "@/lib/award";
import { enhancePrompt } from "@/lib/engine/enhancer";
import { getStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = (await req.json().catch(() => null)) as {
      prompt?: string;
      tier?: string;
    } | null;
    const prompt = body?.prompt?.trim();
    const awardMode = isAwardTier(body?.tier ?? null);

    if (!prompt || prompt.length < 3) {
      return NextResponse.json(
        { error: "Give the forge at least 3 characters to work with." },
        { status: 400 },
      );
    }
    if (prompt.length > 400) {
      return NextResponse.json(
        { error: "Keep the raw brief under 400 characters. Lazy is the point." },
        { status: 400 },
      );
    }

    const award = awardMode ? forgeAward(prompt) : null;
    const spec = award ? award.base : enhancePrompt(prompt);
    const store = getStore();

    try {
      const row = await store.savePrompt({
        rawPrompt: spec.rawPrompt,
        title: spec.title,
        industry: spec.industry,
        industryId: spec.industryId,
        brandName: spec.brand.name,
        spec,
        megaPrompt: spec.megaPrompt,
        wordCount: spec.stats.words,
      });

      return NextResponse.json({
        id: row.id,
        createdAt: row.createdAt,
        store: store.mode,
        tier: awardMode ? "award" : "standard",
        conceptId: award?.concept.id ?? null,
        techniques: award?.techniques.map((t) => t.id) ?? null,
        spec,
      });
    } catch (persistError) {
      console.error("enhance persist failed; returning ephemeral spec", persistError);
      return NextResponse.json({
        id: null,
        createdAt: new Date().toISOString(),
        ephemeral: true,
        store: store.mode,
        tier: awardMode ? "award" : "standard",
        conceptId: award?.concept.id ?? null,
        techniques: award?.techniques.map((t) => t.id) ?? null,
        spec,
      });
    }
  } catch (err) {
    console.error("enhance failed", err);
    return NextResponse.json(
      { error: "The forge cracked. Try again in a moment." },
      { status: 500 },
    );
  }
}
