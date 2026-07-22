import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ClipboardList, ExternalLink, Mail } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Registration 2026–27",
  description:
    "Register for GitaWise weekly Bhagavad-gita classes for the 2026–27 academic year — kids, teens, and adults, in person and online.",
};

export default function RegistrationPage() {
  return (
    <>
      <PageHero
        eyebrow="2026–27 Academic Year"
        title="Registration"
        description="Registrations are now open! Experience the first month before making your annual commitment."
        crumbs={[
          { label: "Student Services", href: "/student-services/2026-27" },
          { label: "Registration", href: "/student-services/2026-27/registration" },
        ]}
      />

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <div className="rounded-3xl border border-gold-200 bg-white p-8 text-center shadow-warm-lg sm:p-12">
          <span className="inline-flex rounded-2xl bg-flame-50 p-4 text-flame-600">
            <ClipboardList className="h-8 w-8" />
          </span>
          <h2 className="font-display mt-5 text-2xl font-semibold text-royal-950">
            Student registration form
          </h2>
          <p className="mx-auto mt-3 max-w-md leading-relaxed text-royal-900/70">
            Fill out our Google form to register your child for weekly classes.
            It only takes a few minutes.
          </p>
          <a
            href={site.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-flame-600 px-8 py-4 text-sm font-semibold text-white shadow-warm transition hover:bg-flame-700"
          >
            Open registration form <ExternalLink className="h-4 w-4" />
          </a>
          <p className="mt-6 text-sm text-royal-800/60">
            Not sure which group?{" "}
            <Link
              href="/student-services/2026-27/class-timings"
              className="font-semibold text-flame-600 hover:text-flame-700"
            >
              Check class timings
            </Link>
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-gold-200 bg-gold-100/40 p-6">
            <h3 className="font-display font-semibold text-royal-950">
              Adults classes
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-royal-900/70">
              Ladies and men's Bhagavad-gita classes are held online over Zoom.
            </p>
            <Link
              href="/gitawise-services/adults-class-timings"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-flame-600 hover:text-flame-700"
            >
              Adults class timings <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="rounded-2xl border border-gold-200 bg-gold-100/40 p-6">
            <h3 className="font-display font-semibold text-royal-950">
              Questions?
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-royal-900/70">
              Reach out and we'll be happy to help you find the right class.
            </p>
            <a
              href="mailto:admin@gitawise.org"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-flame-600 hover:text-flame-700"
            >
              <Mail className="h-3.5 w-3.5" /> admin@gitawise.org
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
