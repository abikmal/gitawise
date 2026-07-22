import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Janmashtami 2025 Quiz",
  description:
    "Test your knowledge from GitaWise's Sri Krishna Janmashtami 2025 celebrations — quizzes for elementary through high school.",
};

const quizzes = [
  {
    title: "Elementary Quiz",
    subtitle: "50 questions on Krishna's pastimes",
    docId: "1yvkySSlNiedaD1I3BETtD3EF1hi6N_fW4BkjmxvEWgA",
  },
  {
    title: "Middle / High School Quiz",
    subtitle: "50 questions — from Vrindavan to Dwaraka",
    docId: "1Dm6kvSHdwbWO-O9Seq4DA8qkQEyfMIeC8xWS9Y0fNKo",
  },
];

export default function QuizPage() {
  return (
    <>
      <PageHero
        eyebrow="Sri Krishna Janmashtami"
        title="Janmashtami 2025 Quiz"
        description="How well do you know the stories and teachings celebrated at Sri Krishna Janmashtami? Pick your level and find out!"
        crumbs={[
          { label: "Student Services", href: "/student-services/2026-27" },
          {
            label: "Janmashtami 2025 Quiz",
            href: "/student-services/2026-27/janmashtami-2025-quiz",
          },
        ]}
      />
      <section className="mx-auto max-w-5xl space-y-12 px-4 py-14 sm:px-6">
        {quizzes.map((q) => (
          <div key={q.docId}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-2xl font-semibold text-royal-950">
                {q.title}
                <span className="ml-3 text-base font-normal text-royal-800/60">
                  {q.subtitle}
                </span>
              </h2>
              <a
                href={`https://docs.google.com/document/d/${q.docId}/view`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-flame-600 hover:text-flame-700"
              >
                Open in Google Docs <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="mt-4 overflow-hidden rounded-3xl border border-gold-200 bg-white shadow-warm">
              <iframe
                src={`https://docs.google.com/document/d/${q.docId}/preview`}
                title={`Janmashtami 2025 ${q.title}`}
                className="h-[70vh] w-full"
                loading="lazy"
              />
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
