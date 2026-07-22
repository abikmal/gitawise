import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Video } from "lucide-react";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Class Timings 2026–27",
  description:
    "GitaWise class timings for the 2026–27 academic year — in-person and online classes for KG through 12th grade, beginning Aug 16th, 2026.",
};

const inPerson = [
  {
    group: "Chaitanya Group",
    grades: "KG – 4th Grade",
    time: "Sunday 11:30 am – 12:30 pm EST",
    teachers: "Vimala Gopi, Uma",
  },
  {
    group: "Nityananda Group 1",
    grades: "5th – 8th Grade",
    time: "Sunday 10:30 – 11:30 am EST",
    teachers: "Santoshima",
  },
  {
    group: "Nityananda Group 2",
    grades: "9th – 12th Grade",
    time: "Sunday 9:30 – 10:30 am EST",
    teachers: "Amrta Gaurangi (Aruna)",
  },
];

const online = [
  {
    group: "Chaitanya",
    grades: "KG – 4th Grade",
    time: "Sundays 11 am – 12 pm EST",
    teachers: "Revathy Priti",
  },
  {
    group: "Nityananda",
    grades: "5th – 12th Grade",
    time: "Sundays — TBD",
    teachers: "Amrta Gaurangi",
  },
];

function ClassGrid({ rows }: { rows: typeof inPerson }) {
  return (
    <div className="mt-6 grid gap-4 md:grid-cols-3">
      {rows.map((r) => (
        <div
          key={r.group + r.grades}
          className="rounded-2xl border border-gold-200 bg-white p-6 shadow-warm"
        >
          <h3 className="font-display text-lg font-semibold text-royal-950">
            {r.group}
          </h3>
          <p className="mt-0.5 text-sm font-medium text-flame-600">{r.grades}</p>
          <p className="mt-3 text-sm text-royal-900">{r.time}</p>
          <p className="mt-1.5 text-sm text-royal-800/70">
            <span className="font-medium">Teachers:</span> {r.teachers}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function ClassTimingsPage() {
  return (
    <>
      <PageHero
        eyebrow="2026–27 Academic Year"
        title="Class Timings"
        description="Classes for this academic year commence on Aug 16th, 2026 — find the timing for your group below."
        crumbs={[
          { label: "Student Services", href: "/student-services/2026-27" },
          { label: "Class Timings", href: "/student-services/2026-27/class-timings" },
        ]}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="inline-flex rounded-xl bg-flame-50 p-2.5 text-flame-600">
            <MapPin className="h-5 w-5" />
          </span>
          <h2 className="font-display text-2xl font-semibold text-royal-950">
            In Person{" "}
            <span className="text-base font-normal text-royal-800/60">
              · begins Aug 16th, 2026
            </span>
          </h2>
        </div>
        <ClassGrid rows={inPerson} />

        <div className="mt-12 flex items-center gap-3">
          <span className="inline-flex rounded-xl bg-flame-50 p-2.5 text-flame-600">
            <Video className="h-5 w-5" />
          </span>
          <h2 className="font-display text-2xl font-semibold text-royal-950">
            Online{" "}
            <span className="text-base font-normal text-royal-800/60">
              · begins Aug 16th, 2026
            </span>
          </h2>
        </div>
        <ClassGrid rows={online} />

        <div className="mt-12 rounded-3xl bg-gradient-to-br from-flame-600 to-gold-500 p-8 text-center text-white">
          <h2 className="font-display text-2xl font-semibold">
            Ready to join a class?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-white/90">
            Experience the first month before making your annual commitment.
          </p>
          <Link
            href="/student-services/2026-27/registration"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-flame-700 transition hover:bg-cream-100"
          >
            Register now <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
