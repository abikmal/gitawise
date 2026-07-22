import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock, HandHeart, ClipboardList, Users } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CTABanner } from "@/components/cta-banner";

export const metadata: Metadata = {
  title: "GitaWise Services",
  description:
    "GitaWise offers Bhagavad-gita classes for all age groups — kids, teens, ladies, and men — plus events and charitable programs.",
};

const services = [
  {
    icon: Clock,
    title: "Kids Class Timings",
    href: "/student-services/2026-27/class-timings",
    text: "Weekly in-person and online classes for KG through 12th grade.",
  },
  {
    icon: ClipboardList,
    title: "Kids Classes Registration",
    href: "/student-services/2026-27/registration",
    text: "Register for the 2026–27 academic year.",
  },
  {
    icon: Users,
    title: "Adults Class Timings",
    href: "/gitawise-services/adults-class-timings",
    text: "Ladies and men's Bhagavad-gita classes over Zoom.",
  },
  {
    icon: CalendarDays,
    title: "Special Events",
    href: "/special-events",
    text: "Concerts, picnics, celebrations, and community gatherings.",
  },
  {
    icon: HandHeart,
    title: "Impact",
    href: "/impact",
    text: "Charitable projects and beneficiaries your donations support.",
  },
];

export default function GitaWiseServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we offer"
        title="GitaWise Services"
        description="GitaWise offers a diverse range of classes for all age groups focused on the teachings of the Bhagavad-gita — along with events we organize and the impact GitaWise creates."
        crumbs={[{ label: "GitaWise Services", href: "/gitawise-services" }]}
      />
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="group rounded-3xl border border-gold-200 bg-white p-7 shadow-warm transition duration-300 hover:-translate-y-0.5 hover:border-flame-300 hover:shadow-warm-lg"
            >
              <span className="inline-flex rounded-2xl bg-flame-50 p-3 text-flame-600 transition group-hover:bg-flame-600 group-hover:text-white">
                <s.icon className="h-6 w-6" />
              </span>
              <h2 className="font-display mt-4 flex items-center gap-2 text-lg font-semibold text-royal-950 transition group-hover:text-flame-700">
                {s.title}
                <ArrowRight className="h-4 w-4 opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100" />
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-royal-900/70">{s.text}</p>
            </Link>
          ))}
        </div>
      </section>
      <CTABanner />
    </>
  );
}
