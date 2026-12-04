import { NextResponse } from "next/server";
import { getStore } from "@/lib/store";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_req: Request, ctx: Ctx) {
  const { id } = await ctx.params;
  const num = Number(id);
  if (!Number.isInteger(num)) {
    return NextResponse.json({ error: "Invalid id." }, { status: 400 });
  }
  try {
    const store = getStore();
    const prompt = await store.getPrompt(num);
    if (!prompt) return NextResponse.json({ error: "Spec not found." }, { status: 404 });
    return NextResponse.json({ prompt, store: store.mode });
  } catch (err) {
    console.error("get prompt failed", err);
    return NextResponse.json({ error: "Could not load the spec." }, { status: 500 });
  }
}

export async function DELETE(_req: Request, ctx: Ctx) {
  const { id } = await ctx.params;
  const num = Number(id);
  if (!Number.isInteger(num)) {
    return NextResponse.json({ error: "Invalid id." }, { status: 400 });
  }
  try {
    const store = getStore();
    const ok = await store.deletePrompt(num);
    if (!ok) return NextResponse.json({ error: "Spec not found." }, { status: 404 });
    return NextResponse.json({ ok: true, store: store.mode });
  } catch (err) {
    console.error("delete prompt failed", err);
    return NextResponse.json({ error: "Could not delete the spec." }, { status: 500 });
  }
}
