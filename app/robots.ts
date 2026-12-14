import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  // Staging and previews are hidden from search engines; only the live site is indexed.
  if (process.env.VERCEL_ENV !== "production") return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" } };
}
