import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CTABanner } from "@/components/cta-banner";
import { events } from "@/lib/site";
import { loadPage, pageImages } from "@/lib/content";

export const metadata: Metadata = {
  title: "Special Events",
  description:
    "GitaWise organizes special events throughout the year — concerts, picnics, celebrations, and community gatherings that are fun, exciting, and Krishna conscious.",
};

export default function SpecialEventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Celebrate Together"
        title="Special Events"
        description="GitaWise organizes many special events throughout the year that are fun, exciting, and Krishna conscious."
        crumbs={[{ label: "Special Events", href: "/special-events" }]}
      />

      <section className="mx-auto max-w-6xl space-y-14 px-4 py-14 sm:px-6">
        {events.map((year) => (
          <div key={year.year}>
            <div className="flex items-end justify-between">
              <h2 className="font-display text-3xl font-semibold text-royal-950">
                <span className="text-flame-600">{year.year}</span> Events
              </h2>
              <Link
                href={year.href}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-flame-600 hover:text-flame-700"
              >
                View all <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {year.items.map((event) => {
                const page = loadPage(event.href.slice(1));
                const cover = page ? pageImages(page)[0] : undefined;
                return (
                  <Link
                    key={event.slug}
                    href={event.href}
                    className="group overflow-hidden rounded-3xl border border-gold-200 bg-white shadow-warm transition duration-300 hover:-translate-y-1 hover:shadow-warm-lg"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-royal-100">
                      {cover && (
                        <Image
                          src={cover.src}
                          alt=""
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-royal-950/40 to-transparent" />
                      <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-royal-950">
                        {year.year}
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="font-display font-semibold text-royal-950 transition group-hover:text-flame-700">
                        {event.label}
                      </h3>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      <CTABanner />
    </>
  );
}
