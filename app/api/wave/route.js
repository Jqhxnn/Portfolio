import { getCloudflareContext } from "@opennextjs/cloudflare";

export async function POST() {
  const { env } = await getCloudflareContext({ async: true });
  const kv = env.WAVE_KV;

  if (!kv) {
    return Response.json(
      { error: "WAVE_KV binding is not configured" },
      { status: 500 },
    );
  }

  const previousCount = Number.parseInt(
    (await kv.get("wave_count")) ?? "0",
    10,
  );
  const count = (Number.isFinite(previousCount) ? previousCount : 0) + 1;

  await kv.put("wave_count", String(count));

  return Response.json({ count });
}