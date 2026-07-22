import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { YouTubeEmbed } from "@/components/youtube-embed";
import { loadPage, parseBhajan } from "@/lib/content";
import { bhajans } from "@/lib/site";

export function generateStaticParams() {
  return bhajans.map((b) => ({ slug: b.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const bhajan = bhajans.find((b) => b.slug === slug);
  return {
    title: bhajan?.label,
    description: `${bhajan?.label} — Vaishnava bhajan lyrics, translation, and recording from GitaWise.`,
  };
}

export default async function BhajanPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = loadPage(`vaishnava-bhajans/${slug}`);
  if (!page) notFound();

  const { title, meta, youtubeIds, sections } = parseBhajan(page);

  return (
    <>
      <PageHero
        eyebrow="Vaishnava Bhajan"
        title={title}
        crumbs={[
          { label: "Vaishnava Bhajans", href: "/vaishnava-bhajans" },
          { label: title, href: `/vaishnava-bhajans/${slug}` },
        ]}
      />

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        {youtubeIds.length > 0 && (
          <div className="mb-10 space-y-6">
            {youtubeIds.map((id) => (
              <YouTubeEmbed key={id} id={id} title={title} />
            ))}
          </div>
        )}

        {meta.length > 0 && (
          <dl className="mb-10 grid gap-x-8 gap-y-3 rounded-2xl border border-gold-200 bg-gold-100/40 p-6 sm:grid-cols-2">
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="text-xs font-semibold uppercase tracking-wider text-royal-800/60">
                  {m.label}
                </dt>
                <dd className="font-medium text-royal-950">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {sections.map((section, si) => (
          <section key={si} className="mb-10">
            {section.heading && (
              <h2 className="font-display mb-5 text-xl font-semibold uppercase tracking-wide text-flame-700">
                {section.heading}
              </h2>
            )}
            <div className="space-y-6">
              {section.stanzas.map((stanza, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-gold-200 bg-white p-6 shadow-warm"
                >
                  {stanza.marker && (
                    <span className="mb-3 inline-flex rounded-full bg-flame-50 px-3 py-1 text-xs font-bold text-flame-700">
                      {/^\d+$/.test(stanza.marker)
                        ? `Verse ${stanza.marker}`
                        : stanza.marker}
                    </span>
                  )}
                  {stanza.lines.map((line, li) => (
                    <p
                      key={li}
                      className={
                        /[āīūṛṝḷḹṁṃḥṅñṭḍṇśṣ]/.test(line)
                          ? "verse-sanskrit text-lg leading-relaxed text-royal-900"
                          : "mt-2 leading-relaxed text-royal-900/80"
                      }
                    >
                      {line}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
