import type { Metadata } from "next";
import { Mail, Video } from "lucide-react";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Adults Class Timings",
  description:
    "GitaWise Bhagavad-gita classes for adults — ladies and men's classes held online over Zoom.",
};

const classes = [
  { group: "Ladies Classes", time: "Every Thursday, 7:00 – 8:00 pm EST" },
  { group: "Men's Classes", time: "Every Sunday, 8:30 – 9:30 am EST" },
];

export default function AdultsClassTimingsPage() {
  return (
    <>
      <PageHero
        eyebrow="For Adults"
        title="Adults Class Timings"
        description="GitaWise conducts Bhagavad-gita classes for adults. All classes are held online over Zoom."
        crumbs={[
          { label: "GitaWise Services", href: "/gitawise-services" },
          { label: "Adults Class Timings", href: "/gitawise-services/adults-class-timings" },
        ]}
      />
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2">
          {classes.map((c) => (
            <div
              key={c.group}
              className="rounded-3xl border border-gold-200 bg-white p-7 shadow-warm"
            >
              <span className="inline-flex rounded-2xl bg-flame-50 p-3 text-flame-600">
                <Video className="h-6 w-6" />
              </span>
              <h2 className="font-display mt-4 text-xl font-semibold text-royal-950">
                {c.group}
              </h2>
              <p className="mt-1.5 text-sm text-royal-900">{c.time}</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-royal-800/50">
                Online · Zoom
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-3xl bg-royal-950 p-8 text-center text-white">
          <h2 className="font-display text-xl font-semibold">
            Ready to join?
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-royal-200">
            Contact us to register for adults classes and we'll share the Zoom
            details.
          </p>
          <a
            href="mailto:registration@gitawise.com"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-flame-600 px-6 py-3 text-sm font-semibold transition hover:bg-flame-500"
          >
            <Mail className="h-4 w-4" /> registration@gitawise.com
          </a>
        </div>
      </section>
    </>
  );
}
