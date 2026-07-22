import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { PhotoGallery } from "@/components/photo-gallery";
import { CTABanner } from "@/components/cta-banner";
import { loadPage, pageImages } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the dedicated teachers and volunteers behind GitaWise's Bhagavad-gita classes and community programs.",
};

export default function OurTeamPage() {
  const page = loadPage("our-team");
  const images = page ? pageImages(page) : [];

  return (
    <>
      <PageHero
        eyebrow="The people behind GitaWise"
        title="Our Team"
        description="Dedicated teachers and volunteers who bring the wisdom of the Bhagavad-gita to our community every week."
        crumbs={[{ label: "Our Team", href: "/our-team" }]}
      />
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <PhotoGallery
          images={images.map((img, i) => ({
            ...img,
            alt: img.alt || `GitaWise team ${i + 1}`,
          }))}
        />
      </section>
      <CTABanner />
    </>
  );
}
