"use client";

import { useState } from "react";
import { Play } from "lucide-react";

/**
 * Lite YouTube embed: shows the thumbnail until clicked, then swaps in the
 * real iframe. Keeps pages fast and avoids loading YouTube JS up front.
 */
export function YouTubeEmbed({ id, title }: { id: string; title?: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-royal-950 shadow-warm">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title || "YouTube video"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video${title ? `: ${title}` : ""}`}
          className="group absolute inset-0 h-full w-full"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- YouTube thumbnail, remote domain */}
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-90 transition group-hover:scale-105 group-hover:opacity-100"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-royal-950/60 to-transparent" />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-flame-600 text-white shadow-warm-lg transition group-hover:scale-110 group-hover:bg-flame-500">
            <Play className="ml-1 h-7 w-7 fill-current" />
          </span>
          {title && (
            <span className="absolute bottom-0 left-0 right-0 p-4 text-left text-sm font-medium text-white">
              {title}
            </span>
          )}
        </button>
      )}
    </div>
  );
}
