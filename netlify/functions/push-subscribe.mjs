import { getStore } from "@netlify/blobs";
import { createHash } from "node:crypto";
const k = (e) => createHash("sha1").update(e).digest("hex");
export default async (req) => {
  const store = getStore("push-subs");
  let b; try { b = await req.json(); } catch { return new Response("bad", { status: 400 }); }
  if (req.method === "DELETE") { if (b.endpoint) await store.delete(k(b.endpoint)); return new Response("ok"); }
  const sub = b.sub, tz = Number(b.tz);
  if (!sub?.endpoint || !sub?.keys || !Number.isFinite(tz) || Math.abs(tz) > 840) return new Response("bad", { status: 400 });
  await store.setJSON(k(sub.endpoint), { sub, tz });
  return new Response("ok");
};
