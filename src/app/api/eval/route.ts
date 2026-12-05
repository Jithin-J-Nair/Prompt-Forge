import { NextResponse } from "next/server";
import {
  defaultModelFor,
  parseProvider,
  runEval,
  safeErrorMessage,
  type LlmProvider,
} from "@/lib/eval";

export const dynamic = "force-dynamic";
export const maxDuration = 120;

type EvalBody = {
  brief?: string;
  apiKey?: string;
  provider?: string;
  model?: string;
  judgeModel?: string;
  baseUrl?: string;
};

/**
 * BYOK before/after eval.
 * The API key is read from the request body only, used for upstream model calls,
 * and never logged or persisted.
 */
export async function POST(req: Request) {
  let body: EvalBody | null = null;
  try {
    body = (await req.json()) as EvalBody;
  } catch {
    return NextResponse.json({ error: "Expected JSON body." }, { status: 400 });
  }

  const brief = body?.brief?.trim() ?? "";
  const apiKey = body?.apiKey?.trim() ?? "";

  if (brief.length < 3) {
    return NextResponse.json(
      { error: "Brief must be at least 3 characters." },
      { status: 400 },
    );
  }
  if (brief.length > 400) {
    return NextResponse.json(
      { error: "Brief must be at most 400 characters." },
      { status: 400 },
    );
  }
  if (apiKey.length < 8) {
    return NextResponse.json(
      {
        error:
          "Paste your own OpenAI- or Anthropic-compatible API key. PromptForge does not store keys or ship a default.",
      },
      { status: 400 },
    );
  }

  let provider: LlmProvider;
  try {
    provider = parseProvider(body?.provider);
  } catch (err) {
    return NextResponse.json(
      { error: safeErrorMessage(err) },
      { status: 400 },
    );
  }

  const model = body?.model?.trim() || defaultModelFor(provider);
  const judgeModel = body?.judgeModel?.trim() || model;
  const baseUrl = body?.baseUrl?.trim() || undefined;

  try {
    const result = await runEval({
      brief,
      config: {
        provider,
        apiKey,
        model,
        judgeModel,
        baseUrl,
      },
    });

    // Never echo the key. Strip mega prompt bulk if huge? Keep full for product usefulness.
    return NextResponse.json({
      ok: true,
      result: {
        brief: result.brief,
        industryId: result.industryId,
        brandName: result.brandName,
        local: result.local,
        judge: {
          raw: {
            score: result.judge.raw.score,
            summary: result.judge.raw.summary,
            dimensions: result.judge.raw.dimensions,
          },
          forged: {
            score: result.judge.forged.score,
            summary: result.judge.forged.summary,
            dimensions: result.judge.forged.dimensions,
          },
          prefersForged: result.judge.prefersForged,
          delta: result.judge.delta,
        },
        agreement: result.agreement,
        models: result.models,
        rawOutput: result.rawOutput,
        forgedOutput: result.forgedOutput,
        // Include forged length / preview so UI can show what was scored, without dumping huge blobs twice
        forgedPromptChars: result.forgedPrompt.length,
        forgedPromptPreview: result.forgedPrompt.slice(0, 1200),
      },
    });
  } catch (err) {
    // Intentionally do not console.log the request body (may contain apiKey).
    return NextResponse.json(
      { error: safeErrorMessage(err) },
      { status: 502 },
    );
  }
}
