import { NextResponse } from "next/server";
import { getStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id: rawId } = await context.params;
  const id = Number(rawId);
  if (!Number.isInteger(id) || id < 1) {
    return NextResponse.json(
      { error: { code: "invalid_id", message: "Package id must be a positive integer." } },
      { status: 400 },
    );
  }

  try {
    const store = getStore();
    const row = await store.getSkillforgePackage(id);

    if (!row) {
      return NextResponse.json(
        { error: { code: "not_found", message: "Package not found." } },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { ...row, store: store.mode },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("skillforge package get failed", error);
    return NextResponse.json(
      { error: { code: "persistence_unavailable", message: "Could not load package." } },
      { status: 503 },
    );
  }
}
