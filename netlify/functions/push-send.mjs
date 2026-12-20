import { getStore } from "@netlify/blobs";
import webpush from "web-push";
const MSG = {
  7: "Waktunya sarapan bergizi! Jangan lupa sayur atau buah.",
  12: "Makan siang seimbang yuk! Isi piringmu sesuai Isi Piringku.",
  10: "Camilan pagi: buah segar atau yogurt, yuk!",
  15: "Camilan sore: buah segar dan minum air putih ya!",
  19: "Makan malam: setengah piring sayur dan buah ya!",
};
export default async () => {
  webpush.setVapidDetails(`mailto:${process.env.VAPID_EMAIL}`, process.env.VAPID_PUBLIC_KEY, process.env.VAPID_PRIVATE_KEY);
  const store = getStore("push-subs");
  const now = new Date();
  const { blobs } = await store.list();
  for (const { key } of blobs) {
    const row = await store.get(key, { type: "json" });
    if (!row) continue;
    const hour = Math.floor((((now.getUTCHours() * 60 + now.getUTCMinutes() + row.tz) % 1440) + 1440) % 1440 / 60);
    const body = MSG[hour];
    if (!body) continue;
    try { await webpush.sendNotification(row.sub, JSON.stringify({ title: "Nutri mengingatkan 🥗", body })); }
    catch (e) { if (e.statusCode === 404 || e.statusCode === 410) await store.delete(key); }
  }
};
export const config = { schedule: "0 * * * *" };
