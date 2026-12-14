import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPage, getSite } from "@/lib/content";
import { Sections } from "@/components/sections";

export function generateMetadata(): Metadata {
  const page = getPage("home");
  return { description: page?.description };
}

export default function Home() {
  const page = getPage("home");
  if (!page) notFound();
  return <Sections sections={page.sections} site={getSite()} />;
}
