import type { MetadataRoute } from "next";
import { bhajans, chapters, events } from "@/lib/site";

const BASE = "https://gitawise.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/our-team",
    "/art-in-krishna-conscious",
    "/books",
    "/vaishnava-bhajans",
    ...bhajans.map((b) => `/vaishnava-bhajans/${b.slug}`),
    "/bhagavad-gita-recitation",
    ...chapters.map((c) => `/bhagavad-gita-recitation/${c.slug}`),
    "/bhagavad-gita-recitation/108-important-bg-verses",
    "/student-services/2026-27",
    "/student-services/2026-27/class-timings",
    "/student-services/2026-27/registration",
    "/student-services/2026-27/calendar",
    "/student-services/2026-27/janmashtami-2025-quiz",
    "/gitawise-services",
    "/gitawise-services/adults-class-timings",
    "/special-events",
    ...events.flatMap((y) => [y.href, ...y.items.map((e) => e.href)]),
    "/impact",
    "/impact/2022-23-beneficiaries",
    "/impact/2023-24-beneficiaries",
    "/spiritual-tidbits",
    "/spiritual-tidbits/recongnizing-krishnas-will",
  ];

  return paths.map((p) => ({
    url: `${BASE}${p}`,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : 0.7,
  }));
}
