import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { YouTubeEmbed } from "@/components/youtube-embed";
import { loadPage, pageYouTubeIds } from "@/lib/content";

type YearData = {
  title: string;
  amount: string;
  beneficiaries: { name: string; amount: string }[];
};

const YEARS: Record<string, YearData> = {
  "2022-23-beneficiaries": {
    title: "2022–23 Beneficiaries",
    amount: "$19,500",
    beneficiaries: [
      { name: "Iskcon Temple of Atlanta", amount: "$3,000" },
      { name: "Sri Sri Krishna Balaram Mandir – Vrindavana", amount: "$3,000" },
      { name: "TOVP Foundation (Temple of Vedic Planetarium)", amount: "$3,000" },
      { name: "Global Tribal Care Foundation", amount: "$2,000" },
      { name: "Share Your Care, Inc", amount: "$2,000" },
      { name: "Vaidehi Seva Samithi (India Development and Relief Fund)", amount: "$2,000" },
      { name: "Your Ever Well Wisher Georgia Inc", amount: "$1,500" },
      { name: "Sai Aashraya Trust", amount: "$1,000" },
      { name: "Matsya Ashram", amount: "$1,000" },
      { name: "Iskcon New Vrindavana Go Seva", amount: "$1,000" },
    ],
  },
  "2023-24-beneficiaries": {
    title: "2023–24 Beneficiaries",
    amount: "$18,501",
    beneficiaries: [
      { name: "Global Tribal Care Foundation", amount: "$5,500" },
      { name: "Iskcon Temple of Atlanta", amount: "$3,500" },
      { name: "Sri Sri Krishna Balaram Mandir – Vrindavana", amount: "$3,000" },
      { name: "TOVP Foundation (Temple of Vedic Planetarium)", amount: "$3,000" },
      { name: "Iskcon Kurukshetra", amount: "$3,000" },
      { name: "Your Ever Well Wisher Georgia Inc", amount: "$501" },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(YEARS).map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const year = YEARS[slug];
  return {
    title: year?.title,
    description: `GitaWise donated ${year?.amount} to noble causes in ${year?.title.replace(" Beneficiaries", "")}.`,
  };
}

export default async function BeneficiariesPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const year = YEARS[slug];
  if (!year) notFound();

  const page = loadPage(`impact/${slug}`);
  const videoIds = page ? pageYouTubeIds(page) : [];

  return (
    <>
      <PageHero
        eyebrow="Impact"
        title={year.title}
        crumbs={[
          { label: "Impact", href: "/impact" },
          { label: year.title, href: `/impact/${slug}` },
        ]}
      />
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="mb-10 rounded-3xl bg-gradient-to-br from-flame-600 to-gold-500 p-8 text-center text-white">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
            Total amount donated
          </p>
          <p className="font-display mt-2 text-5xl font-semibold">{year.amount}</p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-gold-200 bg-white shadow-warm">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-royal-950 text-white">
                <th className="font-display px-6 py-4 text-sm font-semibold uppercase tracking-wider">
                  Beneficiary
                </th>
                <th className="font-display px-6 py-4 text-right text-sm font-semibold uppercase tracking-wider">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              {year.beneficiaries.map((b, i) => (
                <tr
                  key={b.name}
                  className={i % 2 ? "bg-cream-100/60" : "bg-white"}
                >
                  <td className="px-6 py-3.5 text-sm text-royal-950">{b.name}</td>
                  <td className="px-6 py-3.5 text-right text-sm font-semibold text-flame-700">
                    {b.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {videoIds.length > 0 && (
          <div className="mt-12 space-y-6">
            <h2 className="font-display text-2xl font-semibold text-royal-950">
              From our beneficiaries
            </h2>
            {videoIds.map((id) => (
              <YouTubeEmbed key={id} id={id} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
