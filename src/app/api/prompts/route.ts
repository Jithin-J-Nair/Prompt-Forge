import { NextResponse } from "next/server";
import { getStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const limit = Math.min(Number(searchParams.get("limit") ?? 24) || 24, 50);
    const store = getStore();
    const { prompts, total } = await store.listPrompts(limit);

    return NextResponse.json({
      prompts,
      total,
      store: store.mode,
    });
  } catch (err) {
    console.error("list prompts failed", err);
    return NextResponse.json({ error: "Could not load the forge ledger." }, { status: 500 });
  }
}
