import { getStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  const store = getStore();
  const health = await store.health();
  return Response.json(
    {
      ok: health.ok,
      store: health.mode,
      detail: health.detail,
    },
    { status: health.ok ? 200 : 500 },
  );
}
