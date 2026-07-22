import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { YouTubeEmbed } from "@/components/youtube-embed";
import { CTABanner } from "@/components/cta-banner";
import { loadPage, pageYouTubeIds } from "@/lib/content";

export const metadata: Metadata = {
  title: "Art in Krishna Consciousness",
  description:
    "Art tutorials and creations from the GitaWise community — expressing devotion through drawing and painting.",
};

export default function ArtPage() {
  const page = loadPage("art-in-krishna-conscious");
  const videos = page ? pageYouTubeIds(page) : [];

  return (
    <>
      <PageHero
        eyebrow="Create & Express"
        title="Art in Krishna Consciousness"
        description="Devotional art from GitaWise students and teachers — follow along and create your own."
        crumbs={[
          { label: "Art in Krishna Consciousness", href: "/art-in-krishna-conscious" },
        ]}
      />
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((id, i) => (
            <YouTubeEmbed key={id} id={id} title={`GitaWise art video ${i + 1}`} />
          ))}
        </div>
      </section>
      <CTABanner />
    </>
  );
}
