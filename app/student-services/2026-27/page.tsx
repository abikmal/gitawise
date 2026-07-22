import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, ClipboardList, Clock, HandHeart, HelpCircle } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CTABanner } from "@/components/cta-banner";

export const metadata: Metadata = {
  title: "Student Services 2026–27",
  description:
    "Everything GitaWise families need for the 2026–27 academic year — class timings, registration, and calendar.",
};

const services = [
  {
    icon: Clock,
    title: "Class Timings",
    text: "In-person and online class schedules for every age group. Classes begin Aug 16th, 2026.",
    href: "/student-services/2026-27/class-timings",
  },
  {
    icon: ClipboardList,
    title: "Registration",
    text: "Register for the 2026–27 academic year — experience the first month before committing.",
    href: "/student-services/2026-27/registration",
  },
  {
    icon: CalendarDays,
    title: "Calendar",
    text: "Key dates for the academic year — classes, celebrations, and events.",
    href: "/student-services/2026-27/calendar",
  },
  {
    icon: HelpCircle,
    title: "Janmashtami 2025 Quiz",
    text: "Test your knowledge from our Sri Krishna Janmashtami celebrations.",
    href: "/student-services/2026-27/janmashtami-2025-quiz",
  },
];

export default function StudentServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="2026–27 Academic Year"
        title="Student Services"
        description="Welcome to the GitaWise 2026–27 academic year — registrations are now open! After a wonderfully successful year of Krishna-conscious activities, we look forward to another exciting year of learning."
        crumbs={[{ label: "Student Services", href: "/student-services/2026-27" }]}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2">
          {services.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group flex items-start gap-5 rounded-3xl border border-gold-200 bg-white p-7 shadow-warm transition duration-300 hover:-translate-y-0.5 hover:border-flame-300 hover:shadow-warm-lg"
            >
              <span className="inline-flex shrink-0 rounded-2xl bg-flame-50 p-3.5 text-flame-600 transition group-hover:bg-flame-600 group-hover:text-white">
                <s.icon className="h-6 w-6" />
              </span>
              <span>
                <span className="font-display flex items-center gap-2 text-xl font-semibold text-royal-950 transition group-hover:text-flame-700">
                  {s.title}
                  <ArrowRight className="h-4 w-4 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
                </span>
                <span className="mt-1.5 block text-sm leading-relaxed text-royal-900/70">
                  {s.text}
                </span>
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex items-start gap-4 rounded-3xl bg-royal-950 p-7 text-white">
          <span className="inline-flex shrink-0 rounded-2xl bg-gold-400/15 p-3.5 text-gold-400">
            <HandHeart className="h-6 w-6" />
          </span>
          <div>
            <h2 className="font-display text-xl font-semibold">
              Your contributions become charity
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-royal-200">
              Every dollar you donate is given in charity to noble causes across
              the globe (after deducting GitaWise operating expenses such as
              classroom rentals).{" "}
              <Link href="/impact" className="font-semibold text-gold-400 hover:text-gold-300">
                See the impact →
              </Link>
            </p>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
