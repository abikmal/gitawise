import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CTABanner } from "@/components/cta-banner";
import { chapters } from "@/lib/site";

export const metadata: Metadata = {
  title: "Bhagavad-Gita Recitation",
  description:
    "Recite all 18 chapters of the Bhagavad-gita with Sanskrit transliteration and English translation, plus 108 important verses.",
};

export default function GitaRecitationPage() {
  return (
    <>
      <PageHero
        eyebrow="Learn & Recite"
        title="Bhagavad-Gita Recitation"
        description="All eighteen chapters with Sanskrit transliteration and English translation — recited by GitaWise students for Gita Jayanti."
        crumbs={[{ label: "Bhagavad-Gita Recitation", href: "/bhagavad-gita-recitation" }]}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        {/* 108 verses feature card */}
        <Link
          href="/bhagavad-gita-recitation/108-important-bg-verses"
          className="group flex flex-col justify-between gap-4 rounded-3xl bg-gradient-to-br from-flame-600 via-flame-500 to-gold-500 p-8 text-white shadow-warm-lg transition hover:-translate-y-0.5 sm:flex-row sm:items-center"
        >
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
              <Star className="h-4 w-4 fill-current" /> Essential collection
            </p>
            <h2 className="font-display mt-2 text-2xl font-semibold sm:text-3xl">
              108 Important Verses of the Bhagavad-gita
            </h2>
            <p className="mt-2 max-w-xl text-white/90">
              The most cherished slokas selected for memorization and daily
              reflection.
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-flame-700 transition group-hover:gap-3">
            Start reciting <ArrowRight className="h-4 w-4" />
          </span>
        </Link>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {chapters.map((c) => (
            <Link
              key={c.slug}
              href={`/bhagavad-gita-recitation/${c.slug}`}
              className="group flex items-start gap-4 rounded-2xl border border-gold-200 bg-white p-5 shadow-warm transition duration-300 hover:-translate-y-0.5 hover:border-flame-300 hover:shadow-warm-lg"
            >
              <span className="font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-flame-50 text-xl font-semibold text-flame-600 transition group-hover:bg-flame-600 group-hover:text-white">
                {c.number}
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wider text-royal-800/50">
                  Chapter {c.number}
                </span>
                <span className="font-display mt-0.5 block font-semibold leading-snug text-royal-950 transition group-hover:text-flame-700">
                  {c.title}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
