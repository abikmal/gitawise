import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, FileAudio } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { loadPage, parseChapterVerses, type Block } from "@/lib/content";
import { chapters } from "@/lib/site";

const VERSES_108 = "108-important-bg-verses";

export function generateStaticParams() {
  return [...chapters.map((c) => ({ slug: c.slug })), { slug: VERSES_108 }];
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (slug === VERSES_108) {
    return {
      title: "108 Important Verses — Bhagavad-Gita",
      description:
        "The 108 most important verses of the Bhagavad-gita with Sanskrit transliteration and English translation.",
    };
  }
  const chapter = chapters.find((c) => c.slug === slug);
  return {
    title: `Chapter ${chapter?.number}: ${chapter?.title}`,
    description: `Recite Bhagavad-gita Chapter ${chapter?.number} — ${chapter?.title} — with Sanskrit transliteration and English translation.`,
  };
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = loadPage(`bhagavad-gita-recitation/${slug}`);
  if (!page) notFound();

  const is108 = slug === VERSES_108;
  const chapter = chapters.find((c) => c.slug === slug);
  const { intro, verses } = parseChapterVerses(page);
  const driveLinks = page.blocks.filter(
    (b): b is Extract<Block, { type: "link" }> =>
      b.type === "link" && b.href.includes("drive.google.com")
  );
  const uniqueDrive = [...new Map(driveLinks.map((l) => [l.href, l])).values()];

  const prev = chapter && chapter.number > 1 ? chapters[chapter.number - 2] : null;
  const next = chapter && chapter.number < 18 ? chapters[chapter.number] : null;

  return (
    <>
      <PageHero
        eyebrow={is108 ? "Essential Collection" : `Chapter ${chapter?.number} of 18`}
        title={is108 ? "108 Important Verses" : chapter?.title || page.title}
        crumbs={[
          { label: "Bhagavad-Gita Recitation", href: "/bhagavad-gita-recitation" },
          {
            label: is108 ? "108 Verses" : `Chapter ${chapter?.number}`,
            href: `/bhagavad-gita-recitation/${slug}`,
          },
        ]}
      />

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        {intro.filter((t) => !/^chapter\s/i.test(t)).map((t, i) => (
          <p key={i} className="mb-4 leading-relaxed text-royal-900/80">
            {t}
          </p>
        ))}

        {uniqueDrive.length > 0 && (
          <div className="mb-10 rounded-2xl border border-gold-200 bg-gold-100/50 p-5">
            <h2 className="font-display text-lg font-semibold text-royal-950">
              Recitation recordings
            </h2>
            <div className="mt-3 flex flex-wrap gap-3">
              {uniqueDrive.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-flame-700 shadow-warm transition hover:bg-flame-50"
                >
                  <FileAudio className="h-4 w-4" />
                  {l.text && l.text !== l.href ? l.text : `Recording ${i + 1}`}
                </a>
              ))}
            </div>
          </div>
        )}

        <ol className="space-y-6">
          {verses.map((v) => (
            <li
              key={v.ref}
              id={`verse-${v.ref}`}
              className="rounded-2xl border border-gold-200 bg-white p-6 shadow-warm sm:p-7"
            >
              <span className="inline-flex rounded-full bg-flame-50 px-3 py-1 text-xs font-bold tracking-wider text-flame-700">
                {is108 ? `BG ${v.ref}` : v.ref}
              </span>
              {v.sanskrit && (
                <p className="verse-sanskrit mt-4 whitespace-pre-line text-lg leading-relaxed text-royal-900">
                  {v.sanskrit}
                </p>
              )}
              {v.translation && (
                <p className="mt-4 border-t border-gold-200/70 pt-4 leading-relaxed text-royal-900/80">
                  {v.translation}
                </p>
              )}
            </li>
          ))}
        </ol>

        {/* Prev / next chapter navigation */}
        {chapter && (
          <nav className="mt-12 flex items-stretch justify-between gap-4" aria-label="Chapter">
            {prev ? (
              <Link
                href={`/bhagavad-gita-recitation/${prev.slug}`}
                className="group flex flex-1 items-center gap-3 rounded-2xl border border-gold-200 bg-white p-4 shadow-warm transition hover:border-flame-300"
              >
                <ArrowLeft className="h-5 w-5 shrink-0 text-flame-600 transition group-hover:-translate-x-1" />
                <span>
                  <span className="block text-xs uppercase tracking-wider text-royal-800/50">
                    Chapter {prev.number}
                  </span>
                  <span className="font-display text-sm font-semibold text-royal-950">
                    {prev.title}
                  </span>
                </span>
              </Link>
            ) : (
              <span className="flex-1" />
            )}
            {next ? (
              <Link
                href={`/bhagavad-gita-recitation/${next.slug}`}
                className="group flex flex-1 items-center justify-end gap-3 rounded-2xl border border-gold-200 bg-white p-4 text-right shadow-warm transition hover:border-flame-300"
              >
                <span>
                  <span className="block text-xs uppercase tracking-wider text-royal-800/50">
                    Chapter {next.number}
                  </span>
                  <span className="font-display text-sm font-semibold text-royal-950">
                    {next.title}
                  </span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-flame-600 transition group-hover:translate-x-1" />
              </Link>
            ) : (
              <span className="flex-1" />
            )}
          </nav>
        )}
      </div>
    </>
  );
}
