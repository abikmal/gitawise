import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { LotusDivider } from "@/components/lotus";

export const metadata: Metadata = {
  title: "Recognizing Krishna's Will",
  description:
    "A reflection on recognizing the Lord's hand in the events of our daily lives — from the GitaWise spiritual blog.",
};

export default function ArticlePage() {
  return (
    <>
      <PageHero
        eyebrow="Spiritual Tidbits"
        title="Recognizing Krishna's Will"
        crumbs={[
          { label: "Spiritual Tidbits", href: "/spiritual-tidbits" },
          {
            label: "Recognizing Krishna's Will",
            href: "/spiritual-tidbits/recongnizing-krishnas-will",
          },
        ]}
      />
      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="rounded-3xl border border-gold-200 bg-white p-10 text-center shadow-warm">
          <p className="font-display text-xl font-semibold text-royal-950">
            This reflection is being prepared
          </p>
          <p className="mx-auto mt-3 max-w-md leading-relaxed text-royal-900/70">
            Check back soon to read about recognizing the Lord's hand in the
            events of our daily lives.
          </p>
        </div>
        <LotusDivider className="mt-12" />
      </article>
    </>
  );
}
