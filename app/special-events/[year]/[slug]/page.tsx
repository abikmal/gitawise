import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { ContentBlocks } from "@/components/content-blocks";
import { events } from "@/lib/site";
import { loadPage } from "@/lib/content";

export function generateStaticParams() {
  return events.flatMap((y) =>
    y.items.map((e) => ({ year: `${y.year}-events`, slug: e.slug }))
  );
}

export const dynamicParams = false;

function findEvent(year: string, slug: string) {
  const yearData = events.find((y) => y.href === `/special-events/${year}`);
  const event = yearData?.items.find((e) => e.slug === slug);
  return { yearData, event };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ year: string; slug: string }>;
}): Promise<Metadata> {
  const { year, slug } = await params;
  const { yearData, event } = findEvent(year, slug);
  return {
    title: `${event?.label} (${yearData?.year})`,
    description: `${event?.label} — a GitaWise special event from ${yearData?.year}.`,
  };
}

export default async function EventPage({
  params,
}: {
  params: Promise<{ year: string; slug: string }>;
}) {
  const { year, slug } = await params;
  const { yearData, event } = findEvent(year, slug);
  if (!yearData || !event) notFound();

  const page = loadPage(`special-events/${year}/${slug}`);
  if (!page) notFound();

  // Drop the leading title paragraph/heading — the hero already shows it.
  const blocks = page.blocks.filter(
    (b, i) =>
      !(
        i < 2 &&
        (b.type === "paragraph" || b.type === "heading") &&
        b.text.replace(/^\d{4}\s*-\s*/, "").trim().toLowerCase() ===
          event.label.replace(/^\d{4}\s*-\s*/, "").trim().toLowerCase()
      )
  );

  return (
    <>
      <PageHero
        eyebrow={`${yearData.year} · Special Event`}
        title={event.label}
        crumbs={[
          { label: "Special Events", href: "/special-events" },
          { label: `${yearData.year} Events`, href: yearData.href },
          { label: event.label, href: event.href },
        ]}
      />
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <ContentBlocks blocks={blocks} skipFirstHeading={false} />
      </section>
    </>
  );
}
