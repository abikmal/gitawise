import Link from "next/link";
import Image from "next/image";
import { Mail } from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/social-icons";
import { site } from "@/lib/site";
import { Lotus } from "@/components/lotus";

const columns = [
  {
    title: "Learn",
    links: [
      { label: "Bhagavad-Gita Recitation", href: "/bhagavad-gita-recitation" },
      { label: "108 Important Verses", href: "/bhagavad-gita-recitation/108-important-bg-verses" },
      { label: "Vaishnava Bhajans", href: "/vaishnava-bhajans" },
      { label: "Books", href: "/books" },
      { label: "Art in Krishna Consciousness", href: "/art-in-krishna-conscious" },
    ],
  },
  {
    title: "Classes",
    links: [
      { label: "Student Services 2026–27", href: "/student-services/2026-27" },
      { label: "Class Timings", href: "/student-services/2026-27/class-timings" },
      { label: "Registration", href: "/student-services/2026-27/registration" },
      { label: "Adults Classes", href: "/gitawise-services/adults-class-timings" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Our Team", href: "/our-team" },
      { label: "Special Events", href: "/special-events" },
      { label: "Impact", href: "/impact" },
      { label: "Spiritual Tidbits", href: "/spiritual-tidbits" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-royal-950 text-royal-100">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo.png"
                alt="GitaWise logo"
                width={44}
                height={44}
                className="h-11 w-11 rounded-full bg-white/90 object-contain p-0.5"
              />
              <span className="font-display text-2xl font-semibold text-white">
                Gita<span className="text-flame-400">Wise</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-royal-200">
              {site.description}
            </p>
            <p className="mt-4 flex items-center gap-2 text-sm text-royal-200">
              <Mail className="h-4 w-4 text-gold-400" />
              <a href="mailto:admin@gitawise.org" className="hover:text-white">
                admin@gitawise.org
              </a>
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={site.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitaWise on Instagram"
                className="rounded-full bg-white/10 p-2.5 transition hover:bg-flame-600"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={site.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitaWise on YouTube"
                className="rounded-full bg-white/10 p-2.5 transition hover:bg-flame-600"
              >
                <YoutubeIcon className="h-4 w-4" />
              </a>
              <a
                href={site.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitaWise on Facebook"
                className="rounded-full bg-white/10 p-2.5 transition hover:bg-flame-600"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-gold-400">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-royal-200 transition hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 border-t border-white/10 pt-8 text-center">
          <Lotus className="h-5 w-8 text-gold-500" />
          <p className="verse-sanskrit text-sm text-royal-300">
            yoga-sthaḥ kuru karmāṇi — “Perform your duty equipoised.” (BG 2.48)
          </p>
          <p className="text-xs text-royal-400">
            © {new Date().getFullYear()} GitaWise Inc. — a non-profit organization
            registered in the state of Georgia, USA.
          </p>
        </div>
      </div>
    </footer>
  );
}
