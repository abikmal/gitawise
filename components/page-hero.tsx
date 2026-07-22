import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Lotus } from "@/components/lotus";

export type Crumb = { label: string; href: string };

export function PageHero({
  title,
  eyebrow,
  description,
  crumbs = [],
}: {
  title: string;
  eyebrow?: string;
  description?: string;
  crumbs?: Crumb[];
}) {
  return (
    <section className="relative overflow-hidden bg-royal-950 text-white">
      {/* radial saffron glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 120% at 50% -20%, rgb(237 116 32 / 0.35) 0%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-royal-200">
              <li>
                <Link href="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.href} className="flex items-center gap-1.5">
                  <ChevronRight className="h-3 w-3 text-royal-400" />
                  <Link href={c.href} className="transition hover:text-white">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && (
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-royal-200 sm:text-lg">
            {description}
          </p>
        )}
        <Lotus className="mt-6 h-6 w-10 text-flame-500" />
      </div>
    </section>
  );
}
