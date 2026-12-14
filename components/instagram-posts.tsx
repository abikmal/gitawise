"use client";

import Script from "next/script";
import { useEffect } from "react";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

/* Shows Instagram posts using Instagram's own embed. Paste post links in the page file. */
export function InstagramPosts({ posts }: { posts: string[] }) {
  useEffect(() => {
    window.instgrm?.Embeds.process();
  }, [posts]);

  return (
    <>
      <div className="insta-grid">
        {posts.map((url) => (
          <blockquote key={url} className="instagram-media" data-instgrm-permalink={url} data-instgrm-version="14">
            <a href={url} target="_blank" rel="noopener noreferrer">
              View this post on Instagram
            </a>
          </blockquote>
        ))}
      </div>
      <Script src="https://www.instagram.com/embed.js" strategy="lazyOnload" onLoad={() => window.instgrm?.Embeds.process()} />
    </>
  );
}
