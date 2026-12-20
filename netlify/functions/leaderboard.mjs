import { getStore } from "@netlify/blobs";
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "Content-Type": "application/json" } });
export default async (req) => {
  const store = getStore("leaderboard");
  if (req.method === "POST") {
    let b; try { b = await req.json(); } catch { return json({ error: "bad" }, 400); }
    const id = String(b.id || "").replace(/[^\w-]/g, "").slice(0, 64);
    const name = String(b.name || "").replace(/[<>&"']/g, "").trim().slice(0, 16);
    const xp = Math.floor(Number(b.xp));
    if (!id || !name || !Number.isFinite(xp) || xp < 0 || xp > 20000) return json({ error: "bad" }, 400);
    const old = await store.get(id, { type: "json" });
    const best = Math.max(xp, old?.xp || 0);
    await store.setJSON(id, { name, xp: best, level: Math.floor(best / 100) + 1, t: Date.now() });
    return json({ ok: true });
  }
  const { blobs } = await store.list();
  const rows = await Promise.all(blobs.slice(0, 500).map((x) => store.get(x.key, { type: "json" })));
  const top = rows.filter(Boolean).sort((a, b) => b.xp - a.xp).slice(0, 10).map(({ name, xp, level }) => ({ name, xp, level }));
  return json({ top });
};
