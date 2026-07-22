import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Lotus } from "@/components/lotus";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-4 py-28 text-center sm:px-6">
      <Lotus className="h-12 w-20 text-flame-500" />
      <h1 className="font-display mt-6 text-4xl font-semibold text-royal-950">
        Page not found
      </h1>
      <p className="mt-3 max-w-md leading-relaxed text-royal-900/70">
        The page you're looking for doesn't exist — perhaps it has moved, like
        all things in this material world.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-flame-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-flame-700"
      >
        <ArrowLeft className="h-4 w-4" /> Return home
      </Link>
    </section>
  );
}
