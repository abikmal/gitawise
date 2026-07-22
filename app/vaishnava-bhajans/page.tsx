import type { Metadata } from "next";
import Link from "next/link";
import { Music } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CTABanner } from "@/components/cta-banner";
import { loadPage, pageYouTubeIds } from "@/lib/content";
import { bhajans } from "@/lib/site";

export const metadata: Metadata = {
  title: "Vaishnava Bhajans",
  description:
    "Devotional Vaishnava bhajans with lyrics, translations, and recordings from the GitaWise community.",
};

export default function BhajansPage() {
  return (
    <>
      <PageHero
        eyebrow="Sing & Remember"
        title="Vaishnava Bhajans"
        description="Devotional songs of the great Vaishnava acharyas — with lyrics, translations, and recordings to sing along."
        crumbs={[{ label: "Vaishnava Bhajans", href: "/vaishnava-bhajans" }]}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {bhajans.map((b) => {
            const page = loadPage(`vaishnava-bhajans/${b.slug}`);
            const hasVideo = page ? pageYouTubeIds(page).length > 0 : false;
            return (
              <Link
                key={b.slug}
                href={`/vaishnava-bhajans/${b.slug}`}
                className="group flex items-center gap-4 rounded-2xl border border-gold-200 bg-white p-5 shadow-warm transition duration-300 hover:-translate-y-0.5 hover:border-flame-300 hover:shadow-warm-lg"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-royal-950 text-gold-400 transition group-hover:bg-flame-600 group-hover:text-white">
                  <Music className="h-5 w-5" />
                </span>
                <span>
                  <span className="font-display block font-semibold leading-snug text-royal-950 transition group-hover:text-flame-700">
                    {b.label}
                  </span>
                  <span className="mt-0.5 block text-xs text-royal-800/60">
                    {hasVideo ? "Lyrics · Recording" : "Lyrics"}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
