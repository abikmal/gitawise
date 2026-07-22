import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { events } from "@/lib/site";
import { loadPage, pageImages } from "@/lib/content";

export function generateStaticParams() {
  return events.map((y) => ({ year: `${y.year}-events` }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ year: string }>;
}): Promise<Metadata> {
  const { year } = await params;
  const y = year.replace("-events", "");
  return {
    title: `${y} Events`,
    description: `GitaWise special events from ${y} — celebrations, concerts, and community gatherings.`,
  };
}

export default async function YearEventsPage({
  params,
}: {
  params: Promise<{ year: string }>;
}) {
  const { year } = await params;
  const yearData = events.find((y) => y.href === `/special-events/${year}`);
  if (!yearData) notFound();

  return (
    <>
      <PageHero
        eyebrow="Special Events"
        title={`${yearData.year} Events`}
        crumbs={[
          { label: "Special Events", href: "/special-events" },
          { label: `${yearData.year} Events`, href: yearData.href },
        ]}
      />
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {yearData.items.map((event) => {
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
                </div>
                <div className="p-5">
                  <h2 className="font-display font-semibold text-royal-950 transition group-hover:text-flame-700">
                    {event.label}
                  </h2>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
