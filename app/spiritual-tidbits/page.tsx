import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Feather } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CTABanner } from "@/components/cta-banner";

export const metadata: Metadata = {
  title: "Spiritual Tidbits",
  description:
    "Short reflections and insights from the GitaWise community — a spiritual blog on applying the Bhagavad-gita in daily life.",
};

const posts = [
  {
    title: "Recognizing Krishna's Will",
    href: "/spiritual-tidbits/recongnizing-krishnas-will",
    excerpt:
      "How do we recognize the Lord's hand in the events of our daily lives? A reflection on surrender, acceptance, and grace.",
  },
];

export default function SpiritualTidbitsPage() {
  return (
    <>
      <PageHero
        eyebrow="Spiritual Blog"
        title="Spiritual Tidbits"
        description="Short reflections on applying the timeless wisdom of the Bhagavad-gita in daily life."
        crumbs={[{ label: "Spiritual Tidbits", href: "/spiritual-tidbits" }]}
      />
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <div className="space-y-5">
          {posts.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="group flex items-start gap-5 rounded-3xl border border-gold-200 bg-white p-7 shadow-warm transition duration-300 hover:-translate-y-0.5 hover:border-flame-300 hover:shadow-warm-lg"
            >
              <span className="inline-flex shrink-0 rounded-2xl bg-flame-50 p-3.5 text-flame-600 transition group-hover:bg-flame-600 group-hover:text-white">
                <Feather className="h-6 w-6" />
              </span>
              <span>
                <span className="font-display flex items-center gap-2 text-xl font-semibold text-royal-950 transition group-hover:text-flame-700">
                  {p.title}
                  <ArrowRight className="h-4 w-4 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
                </span>
                <span className="mt-1.5 block text-sm leading-relaxed text-royal-900/70">
                  {p.excerpt}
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
