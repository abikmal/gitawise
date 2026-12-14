import Image from "next/image";
import { getLatestVideos } from "@/lib/youtube";

/* A grid of the channel's newest videos. Each one opens on YouTube. */
export async function YouTubeFeed({ channelId, count, channelUrl }: { channelId: string; count: number; channelUrl?: string }) {
  const videos = await getLatestVideos(channelId, count);
  if (videos.length === 0) {
    return channelUrl ? (
      <p className="center">
        <a className="btn" href={channelUrl} target="_blank" rel="noopener noreferrer">
          Watch on YouTube ↗
        </a>
      </p>
    ) : null;
  }
  return (
    <div className="video-grid">
      {videos.map((v) => (
        <a key={v.id} className="video-card" href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener noreferrer">
          <div className="video-thumb">
            <Image src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" fill unoptimized sizes="(max-width: 550px) 100vw, 33vw" />
            <span className="play" aria-hidden="true">▶</span>
          </div>
          <span className="video-title">{v.title || "Watch video"}</span>
        </a>
      ))}
    </div>
  );
}
