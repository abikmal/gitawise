import Image from "next/image";
import { ExternalLink, FileText } from "lucide-react";
import type { Block } from "@/lib/content";
import { YouTubeEmbed } from "@/components/youtube-embed";
import { PhotoGallery } from "@/components/photo-gallery";

/**
 * Generic renderer for scraped page blocks. Groups consecutive images into a
 * gallery and consecutive list items into a list; used by pages that don't
 * have a hand-crafted layout.
 */
export function ContentBlocks({
  blocks,
  skipFirstHeading = true,
}: {
  blocks: Block[];
  skipFirstHeading?: boolean;
}) {
  // Group consecutive blocks of the same kind.
  type Group =
    | { kind: "images"; items: Extract<Block, { type: "image" }>[] }
    | { kind: "list"; items: string[] }
    | { kind: "single"; block: Block };

  const groups: Group[] = [];
  let firstHeadingSkipped = !skipFirstHeading;

  for (const block of blocks) {
    if (block.type === "heading" && !firstHeadingSkipped) {
      // The page hero already shows the title.
      firstHeadingSkipped = true;
      continue;
    }
    if (block.type === "image") {
      if (!block.local) continue;
      const last = groups[groups.length - 1];
      if (last?.kind === "images") last.items.push(block);
      else groups.push({ kind: "images", items: [block] });
    } else if (block.type === "listItem") {
      const last = groups[groups.length - 1];
      if (last?.kind === "list") last.items.push(block.text);
      else groups.push({ kind: "list", items: [block.text] });
    } else {
      groups.push({ kind: "single", block });
    }
  }

  return (
    <div className="space-y-6">
      {groups.map((group, gi) => {
        if (group.kind === "images") {
          if (group.items.length === 1) {
            const img = group.items[0];
            return (
              <Image
                key={gi}
                src={img.local!}
                alt={img.alt || ""}
                width={1200}
                height={800}
                sizes="(max-width: 768px) 100vw, 768px"
                className="h-auto w-full rounded-2xl shadow-warm"
              />
            );
          }
          return (
            <PhotoGallery
              key={gi}
              images={group.items.map((b) => ({ src: b.local!, alt: b.alt || "" }))}
            />
          );
        }
        if (group.kind === "list") {
          return (
            <ul key={gi} className="list-disc space-y-1.5 pl-6 text-royal-900">
              {group.items.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          );
        }

        const b = group.block;
        switch (b.type) {
          case "heading":
            return (
              <h2
                key={gi}
                className="font-display pt-4 text-2xl font-semibold text-royal-950"
              >
                {b.text}
              </h2>
            );
          case "paragraph":
            return (
              <p key={gi} className="leading-relaxed text-royal-900">
                {b.text}
              </p>
            );
          case "youtube":
            return <YouTubeEmbed key={gi} id={b.id} />;
          case "link":
            return (
              <a
                key={gi}
                href={b.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-gold-200 bg-white px-4 py-3 text-sm font-medium text-flame-700 shadow-warm transition hover:border-flame-300"
              >
                <FileText className="h-4 w-4" />
                {b.text || b.href}
                <ExternalLink className="h-3.5 w-3.5 opacity-60" />
              </a>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
