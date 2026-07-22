import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function SectionCard({
  href,
  title,
  description,
  image,
}: {
  href: string;
  title: string;
  description: string;
  image?: string;
}) {
  return (
    <Link
      href={href}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-gold-200 bg-white shadow-warm transition duration-300 hover:-translate-y-1 hover:shadow-warm-lg"
    >
      {image && (
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={image}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-royal-950/50 via-transparent to-transparent" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-semibold text-royal-950 transition group-hover:text-flame-700">
          {title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-royal-900/70">
          {description}
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-flame-600">
          Explore
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
