import { cacheLife } from "next/cache";

export type Video = { id: string; title: string; published: string };

const decode = (s: string) =>
  s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

// Drop hashtags from titles: "Yamuna Arathi #harekrishna #shorts" -> "Yamuna Arathi"
const cleanTitle = (s: string) => decode(s).replace(/\s*#[^\s#]+/g, "").replace(/\s{2,}/g, " ").trim();

/*
 * Latest videos from the channel's public RSS feed (no API key needed).
 * Cached and refreshed about once an hour, so new uploads appear on their own.
 */
export async function getLatestVideos(channelId: string, count: number): Promise<Video[]> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`);
    if (!res.ok) return [];
    const xml = await res.text();
    return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)]
      .map(([, entry]) => ({
        id: entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1] ?? "",
        title: cleanTitle(entry.match(/<title>([^<]*)<\/title>/)?.[1] ?? ""),
        published: entry.match(/<published>([^<]+)<\/published>/)?.[1] ?? "",
      }))
      .filter((v) => v.id)
      .slice(0, count);
  } catch {
    return [];
  }
}
