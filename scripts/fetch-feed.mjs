// Runs before `next build`. Spotify's feed host sometimes serves an older copy of the feed
// (seen on release mornings, where one request has the new episode and the next one doesn't).
// Ask several times, keep the copy with the most episodes, and save it for the build, so every
// page in one build reads the same feed.
import { writeFile } from "node:fs/promises";

if (process.env.FEED_FILE) {
  console.log(`fetch-feed: using FEED_FILE=${process.env.FEED_FILE}`);
  process.exit(0);
}
const url = process.env.FEED_URL ?? "https://anchor.fm/s/119848a18/podcast/rss";
const sep = url.includes("?") ? "&" : "?";
const tries = 5;
let best = null;
for (let i = 0; i < tries; i++) {
  const u = i === 0 ? url : `${url}${sep}fresh=${Date.now()}-${i}`;
  try {
    const res = await fetch(u, { headers: { "Cache-Control": "no-cache", Pragma: "no-cache" } });
    if (!res.ok) { console.log(`fetch-feed: try ${i + 1} HTTP ${res.status}`); continue; }
    const xml = await res.text();
    const items = (xml.match(/<item[\s>]/g) ?? []).length;
    console.log(`fetch-feed: try ${i + 1} ${items} episodes`);
    if (!best || items > best.items) best = { xml, items };
  } catch (e) {
    console.log(`fetch-feed: try ${i + 1} failed: ${e.message}`);
  }
  await new Promise((r) => setTimeout(r, 1500));
}
if (!best) { console.error("fetch-feed: could not load the podcast feed"); process.exit(1); }
await writeFile(".feed.xml", best.xml);
console.log(`fetch-feed: saved the copy with ${best.items} episodes to .feed.xml`);
