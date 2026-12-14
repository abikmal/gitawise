import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPage, getPageSlugs, getSite } from "@/lib/content";
import { Sections } from "@/components/sections";


export function generateStaticParams() {
  return getPageSlugs()
    .filter((slug) => slug !== "home")
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(slug);
  return page ? { title: page.title, description: page.description } : {};
}

export default async function ContentPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) notFound();
  return <Sections sections={page.sections} site={getSite()} />;
}
