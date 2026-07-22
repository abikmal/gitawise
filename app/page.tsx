import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  HandHeart,
  Music,
  Sparkles,
  Users,
} from "lucide-react";
import { CTABanner } from "@/components/cta-banner";
import { TestimonialCarousel } from "@/components/testimonial-carousel";
import { SectionCard } from "@/components/section-card";
import { Lotus, LotusDivider } from "@/components/lotus";
import { chapters } from "@/lib/site";

const highlights = [
  {
    icon: Users,
    title: "Weekly Classes",
    text: "For kids, teens, ladies & men — in person in Georgia and online over Zoom.",
    href: "/student-services/2026-27/class-timings",
  },
  {
    icon: BookOpen,
    title: "Gita Recitation",
    text: "All 18 chapters with Sanskrit transliteration and English translation.",
    href: "/bhagavad-gita-recitation",
  },
  {
    icon: Music,
    title: "Vaishnava Bhajans",
    text: "Devotional songs with lyrics, translations, and recordings.",
    href: "/vaishnava-bhajans",
  },
  {
    icon: HandHeart,
    title: "Giving Back",
    text: "Every dollar donated goes to noble causes across the globe.",
    href: "/impact",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden bg-royal-950 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(70% 100% at 50% -10%, rgb(237 116 32 / 0.4) 0%, transparent 65%), radial-gradient(40% 60% at 90% 100%, rgb(212 160 23 / 0.18) 0%, transparent 70%)",
          }}
        />
        <Lotus className="pointer-events-none absolute -bottom-8 -right-10 h-56 w-80 text-white/5" />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28">
          <Link
            href="/student-services/2026-27/registration"
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1.5 text-sm font-medium text-gold-300 transition hover:bg-gold-400/20"
          >
            <Sparkles className="h-3.5 w-3.5" />
            2026–27 academic year registrations are now open
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <h1 className="font-display max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
            Seek the wisdom of the{" "}
            <span className="bg-gradient-to-r from-flame-400 to-gold-400 bg-clip-text text-transparent">
              Bhagavad-gita
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-royal-200">
            Come taste a wholesome life and relish the best version of you. At
            GitaWise we help you learn and rise beyond your imagination — don’t
            let a busy life hinder your self-discovery.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/student-services/2026-27/registration"
              className="inline-flex items-center gap-2 rounded-full bg-flame-600 px-7 py-3.5 text-sm font-semibold text-white shadow-warm-lg transition hover:bg-flame-500"
            >
              Register for classes <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/bhagavad-gita-recitation"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Explore the Gita
            </Link>
          </div>
          <p className="verse-sanskrit mt-12 text-sm text-royal-300">
            “yoga-sthaḥ kuru karmāṇi” — perform your duty equipoised · BG 2.48
          </p>
        </div>
      </section>

      {/* ---------- Highlights ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h) => (
            <Link
              key={h.title}
              href={h.href}
              className="group rounded-3xl border border-gold-200 bg-white p-6 shadow-warm transition duration-300 hover:-translate-y-1 hover:shadow-warm-lg"
            >
              <span className="inline-flex rounded-2xl bg-flame-50 p-3 text-flame-600 transition group-hover:bg-flame-600 group-hover:text-white">
                <h.icon className="h-6 w-6" />
              </span>
              <h3 className="font-display mt-4 text-lg font-semibold text-royal-950">
                {h.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-royal-900/70">
                {h.text}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- Welcome / mission ---------- */}
      <section className="bg-cream-100">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-flame-600">
              Welcome to GitaWise
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold leading-tight text-royal-950 sm:text-4xl">
              A community of learning, devotion & service
            </h2>
            <p className="mt-5 leading-relaxed text-royal-900/80">
              GitaWise — a non-profit organization, GitaWise Inc., registered in
              the state of Georgia, USA — conducts classes and workshops to
              teach values from the Bhagavad-gita and scriptures. We showcase
              our learnings and talent once a year during Sri Krishna
              Janmashtami celebrations.
            </p>
            <p className="mt-4 leading-relaxed text-royal-900/80">
              We had a wonderfully successful year with the active participation
              of all GitaWise families — Sri Krishna Janmashtami celebrations,
              Bhagavad-gita recitation for Gita Jayanti, a summer picnic,
              Damodara daily delights, monthly bingo challenges, and our Annual
              Day.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                href="/our-team"
                className="inline-flex items-center gap-2 rounded-full bg-royal-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-royal-900"
              >
                Meet our team <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/special-events"
                className="inline-flex items-center gap-2 rounded-full border border-royal-300 px-6 py-3 text-sm font-semibold text-royal-950 transition hover:bg-white"
              >
                <Calendar className="h-4 w-4" /> See our events
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-flame-200 via-gold-200 to-transparent" />
            <Image
              src="/images/home/img-00.jpg"
              alt="GitaWise students learning together"
              width={900}
              height={900}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="relative h-auto w-full rounded-[1.7rem] object-cover shadow-warm-lg"
            />
          </div>
        </div>
      </section>

      {/* ---------- Three doors ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="text-center">
          <h2 className="font-display text-3xl font-semibold text-royal-950 sm:text-4xl">
            Begin your journey
          </h2>
          <LotusDivider className="mt-5" />
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <SectionCard
            href="/student-services/2026-27"
            title="Student Services"
            description="Class timings, registration, calendar, and everything families need for the 2026–27 academic year."
            image="/images/home/img-00.jpg"
          />
          <SectionCard
            href="/impact"
            title="Impact"
            description="See the projects and beneficiaries your donations support — every dollar goes to noble causes."
            image="/images/home/img-01.jpg"
          />
          <SectionCard
            href="/special-events"
            title="Special Events"
            description="Concerts, picnics, celebrations, and community gatherings throughout the year."
            image="/images/home/img-02.jpg"
          />
        </div>
      </section>

      {/* ---------- Gita chapters strip ---------- */}
      <section className="bg-royal-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">
                Bhagavad-gita Recitation
              </p>
              <h2 className="font-display mt-3 text-3xl font-semibold sm:text-4xl">
                Eighteen chapters of timeless wisdom
              </h2>
            </div>
            <Link
              href="/bhagavad-gita-recitation"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold transition hover:bg-white/10"
            >
              All chapters <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-9 grid grid-cols-3 gap-3 sm:grid-cols-6 lg:grid-cols-9">
            {chapters.map((c) => (
              <Link
                key={c.slug}
                href={`/bhagavad-gita-recitation/${c.slug}`}
                title={c.title}
                className="group flex aspect-square flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition hover:border-gold-400/60 hover:bg-gold-400/10"
              >
                <span className="font-display text-2xl font-semibold text-gold-300 transition group-hover:scale-110">
                  {c.number}
                </span>
                <span className="mt-1 text-[10px] uppercase tracking-wider text-royal-300">
                  Chapter
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-flame-600">
            From our families
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold text-royal-950 sm:text-4xl">
            Testimonials
          </h2>
          <LotusDivider className="mt-5" />
        </div>
        <div className="mt-10">
          <TestimonialCarousel />
        </div>
      </section>

      <CTABanner />
    </>
  );
}
