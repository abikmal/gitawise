import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe2, HandHeart } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CTABanner } from "@/components/cta-banner";

export const metadata: Metadata = {
  title: "Impact",
  description:
    "Every dollar donated to GitaWise is given in charity to noble causes across the globe. See our beneficiaries by year.",
};

const years = [
  {
    label: "2023–24 Beneficiaries",
    amount: "$18,501",
    href: "/impact/2023-24-beneficiaries",
  },
  {
    label: "2022–23 Beneficiaries",
    amount: "$19,500",
    href: "/impact/2022-23-beneficiaries",
  },
];

export default function ImpactPage() {
  return (
    <>
      <PageHero
        eyebrow="Giving Back"
        title="Impact"
        description="Every dollar you donate is given in charity to noble causes across the globe — after deducting GitaWise operating expenses such as classroom rentals."
        crumbs={[{ label: "Impact", href: "/impact" }]}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        {/* Headline stat */}
        <div className="rounded-3xl bg-royal-950 p-8 text-center text-white sm:p-12">
          <span className="inline-flex rounded-2xl bg-gold-400/15 p-4 text-gold-400">
            <Globe2 className="h-8 w-8" />
          </span>
          <p className="font-display mt-5 text-5xl font-semibold text-gold-400 sm:text-6xl">
            $38,000+
          </p>
          <p className="mt-2 text-lg text-royal-200">
            donated to noble causes across the globe over the last two years
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {years.map((y) => (
            <Link
              key={y.href}
              href={y.href}
              className="group rounded-3xl border border-gold-200 bg-white p-8 shadow-warm transition duration-300 hover:-translate-y-0.5 hover:border-flame-300 hover:shadow-warm-lg"
            >
              <span className="inline-flex rounded-2xl bg-flame-50 p-3 text-flame-600 transition group-hover:bg-flame-600 group-hover:text-white">
                <HandHeart className="h-6 w-6" />
              </span>
              <h2 className="font-display mt-4 flex items-center gap-2 text-xl font-semibold text-royal-950 transition group-hover:text-flame-700">
                {y.label}
                <ArrowRight className="h-4 w-4 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
              </h2>
              <p className="mt-1.5 text-sm text-royal-900/70">
                Total amount donated:{" "}
                <span className="font-display text-lg font-semibold text-flame-600">
                  {y.amount}
                </span>
              </p>
            </Link>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
