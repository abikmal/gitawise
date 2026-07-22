import type { Metadata } from "next";
import Image from "next/image";
import { ExternalLink, Star } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CTABanner } from "@/components/cta-banner";
import { loadPage, pageImages } from "@/lib/content";

export const metadata: Metadata = {
  title: "Books",
  description:
    "Books from GitaWise — including 'Krishna Is Everywhere', selected Bhagavad-gita verses with illustrations and activities for kids.",
};

const AMAZON_URL =
  "https://www.amazon.com/Krishna-Everywhere-Aruna-Bikmal/dp/B0DP24FRJ4";

const reviews = [
  {
    title: "Divine Presence in daily life",
    text: "A big THANK YOU to GitaWise for helping us understand that Lord Krishna is not just in our thoughts and prayers but is also present in every part of the material world, from the smallest flower to the grandest mountain, from the sun to the very creator of the universe. The book beautifully captures these divine manifestations through clear illustrations, making it easier for children to remember HIM, connect with HIM, and recognize his presence in their daily lives.",
  },
  {
    title: "Great book for kids",
    text: "This book has selected verses from Bhagwatgita with beautiful illustrations and activities for kids to have a deeper understanding of the verses. The author has done an excellent job coming up with activities so that kids can have fun while learning about Krishna. This is perfect for kids who are starting to learn verses or who already know them but want to understand more.",
  },
];

export default function BooksPage() {
  const page = loadPage("books");
  const cover = page ? pageImages(page)[0] : undefined;

  return (
    <>
      <PageHero
        eyebrow="Read & Reflect"
        title="Books"
        description="Publications from the GitaWise community to bring the Bhagavad-gita into daily life."
        crumbs={[{ label: "Books", href: "/books" }]}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-[2fr_3fr]">
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-flame-200 via-gold-200 to-transparent" />
            {cover ? (
              <Image
                src={cover.src}
                alt="Krishna Is Everywhere — book cover"
                width={640}
                height={800}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="relative h-auto w-full rounded-[1.7rem] shadow-warm-lg"
              />
            ) : (
              <div className="relative flex aspect-[4/5] items-center justify-center rounded-[1.7rem] bg-royal-950 text-gold-400">
                <span className="font-display text-2xl">Krishna Is Everywhere</span>
              </div>
            )}
          </div>

          <div>
            <h2 className="font-display text-3xl font-semibold text-royal-950 sm:text-4xl">
              Krishna Is Everywhere
            </h2>
            <p className="mt-2 text-sm font-medium uppercase tracking-wider text-royal-800/60">
              by Aruna Bikmal
            </p>
            <p className="mt-5 leading-relaxed text-royal-900/80">
              Selected verses from the Bhagavad-gita with beautiful
              illustrations and hands-on activities that help children
              understand each verse deeply — and recognize Krishna's presence
              in every part of the world around them.
            </p>
            <a
              href={AMAZON_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-flame-600 px-7 py-3.5 text-sm font-semibold text-white shadow-warm transition hover:bg-flame-700"
            >
              Order now on Amazon <ExternalLink className="h-4 w-4" />
            </a>

            <h3 className="font-display mt-12 text-xl font-semibold text-royal-950">
              Customer reviews
            </h3>
            <div className="mt-4 space-y-4">
              {reviews.map((r) => (
                <figure
                  key={r.title}
                  className="rounded-2xl border border-gold-200 bg-white p-6 shadow-warm"
                >
                  <div className="flex items-center gap-1 text-gold-500" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <figcaption className="font-display mt-2 font-semibold text-royal-950">
                    {r.title}
                  </figcaption>
                  <blockquote className="mt-2 text-sm leading-relaxed text-royal-900/75">
                    {r.text}
                  </blockquote>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
