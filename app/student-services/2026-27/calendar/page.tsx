import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Calendar 2026–27",
  description: "GitaWise academic year calendar for 2026–27.",
};

export default function CalendarPage() {
  return (
    <>
      <PageHero
        eyebrow="2026–27 Academic Year"
        title="Calendar"
        crumbs={[
          { label: "Student Services", href: "/student-services/2026-27" },
          { label: "Calendar", href: "/student-services/2026-27/calendar" },
        ]}
      />
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="rounded-3xl border border-gold-200 bg-white p-10 text-center shadow-warm">
          <span className="inline-flex rounded-2xl bg-flame-50 p-4 text-flame-600">
            <CalendarDays className="h-8 w-8" />
          </span>
          <h2 className="font-display mt-5 text-2xl font-semibold text-royal-950">
            Coming soon — stay tuned!
          </h2>
          <p className="mx-auto mt-3 max-w-md leading-relaxed text-royal-900/70">
            The 2026–27 academic calendar is being finalized. In the meantime,
            classes begin Aug 16th, 2026.
          </p>
          <Link
            href="/student-services/2026-27/class-timings"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-flame-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-flame-700"
          >
            View class timings <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
