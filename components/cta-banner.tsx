import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Lotus } from "@/components/lotus";

export function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-flame-600 via-flame-500 to-gold-500 text-white">
      <Lotus
        className="pointer-events-none absolute -right-8 -top-10 h-48 w-72 rotate-12 text-white/10"
      />
      <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">
            2026–27 registrations are now open
          </h2>
          <p className="mt-2 max-w-xl text-white/90">
            Weekly Bhagavad-gita classes for kids, teens, and adults — in person
            and online. Experience the first month before making your annual
            commitment.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/student-services/2026-27/registration"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-flame-700 shadow-warm transition hover:bg-cream-100"
          >
            Register now <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/student-services/2026-27/class-timings"
            className="inline-flex items-center gap-2 rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            View class timings
          </Link>
        </div>
      </div>
    </section>
  );
}
