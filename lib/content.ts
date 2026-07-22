import fs from "node:fs";
import path from "node:path";

export type Block =
  | { type: "heading"; level?: number; text: string }
  | { type: "paragraph"; text: string }
  | { type: "listItem"; text: string }
  | { type: "image"; src: string; local: string | null; alt: string }
  | { type: "youtube"; id: string }
  | { type: "gform"; src: string }
  | { type: "gcal"; src: string }
  | { type: "drive-embed"; src: string }
  | { type: "link"; href: string; text: string };

export type PageContent = {
  path: string;
  title: string;
  blocks: Block[];
};

const CONTENT_DIR = path.join(process.cwd(), "content", "pages");

/** Load scraped page content by its site path, e.g. "vaishnava-bhajans/sikshastakam". */
export function loadPage(sitePath: string): PageContent | null {
  const file = path.join(CONTENT_DIR, `${sitePath.replaceAll("/", "__")}.json`);
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, "utf8")) as PageContent;
}

export function pageImages(page: PageContent): { src: string; alt: string }[] {
  return page.blocks
    .filter((b): b is Extract<Block, { type: "image" }> => b.type === "image")
    .filter((b) => b.local)
    .map((b) => ({ src: b.local!, alt: b.alt || page.title }));
}

export function pageYouTubeIds(page: PageContent): string[] {
  return [
    ...new Set(
      page.blocks
        .filter((b): b is Extract<Block, { type: "youtube" }> => b.type === "youtube")
        .map((b) => b.id)
    ),
  ];
}

/* ---------------- Gita chapter parsing ---------------- */

export type Verse = {
  ref: string; // e.g. "1.1" or "1.16-18"
  sanskrit: string;
  translation: string;
};

const VERSE_REF = /^\d{1,3}\.\d{1,3}(\s*-\s*\d{1,3})?$/;

/**
 * Heuristic: IAST transliteration has dense diacritics and no common English
 * words, while translations may still contain names like "Kṛṣṇa".
 */
const ENGLISH_WORDS =
  /\b(the|of|and|to|is|are|was|said|not|this|that|my|you|who|by|for|all|his|her|their|in|with)\b/gi;

function looksSanskrit(text: string): boolean {
  const diacritics = (text.match(/[āīūṛṝḷḹṁṃḥṅñṭḍṇśṣ]/g) || []).length;
  const english = (text.match(ENGLISH_WORDS) || []).length;
  return diacritics >= 2 && english <= 1;
}

export function parseChapterVerses(page: PageContent): {
  intro: string[];
  verses: Verse[];
} {
  const texts = page.blocks
    .filter(
      (b): b is Extract<Block, { type: "paragraph" | "heading" }> =>
        b.type === "paragraph" || b.type === "heading"
    )
    .map((b) => b.text.trim())
    .filter(Boolean);

  const verses: Verse[] = [];
  const intro: string[] = [];
  let i = 0;
  while (i < texts.length) {
    const t = texts[i];
    if (VERSE_REF.test(t)) {
      const ref = t.replace(/\s+/g, "");
      const parts: { sanskrit: string[]; translation: string[] } = {
        sanskrit: [],
        translation: [],
      };
      i++;
      while (i < texts.length && !VERSE_REF.test(texts[i])) {
        if (looksSanskrit(texts[i])) parts.sanskrit.push(texts[i]);
        else parts.translation.push(texts[i]);
        i++;
      }
      verses.push({
        ref,
        sanskrit: parts.sanskrit.join("\n"),
        translation: parts.translation.join(" "),
      });
    } else {
      if (verses.length === 0) intro.push(t);
      i++;
    }
  }
  return { intro, verses };
}

/* ---------------- Bhajan parsing ---------------- */

export type BhajanMeta = { label: string; value: string }[];

export function parseBhajan(page: PageContent): {
  title: string;
  meta: BhajanMeta;
  youtubeIds: string[];
  sections: { heading: string | null; stanzas: { marker: string | null; lines: string[] }[] }[];
} {
  const meta: BhajanMeta = [];
  const youtubeIds = pageYouTubeIds(page);
  let title = page.title;

  type Stanza = { marker: string | null; lines: string[] };
  const sections: { heading: string | null; stanzas: Stanza[] }[] = [];
  let current: { heading: string | null; stanzas: Stanza[] } | null = null;
  let stanza: Stanza | null = null;

  const META_RE = /^(Song Name|Official Name|Author|Book Name|Language)\s*:\s*(.+)$/i;
  const MARKER_RE = /^\(?\s*(\d{1,2}|refrain|chorus)\s*\)?$/i;
  const SECTION_RE = /^(LYRICS|TRANSLATION|WORD FOR WORD|PURPORT|MEANING)S?\s*:?$/i;

  const pushStanza = () => {
    if (stanza && stanza.lines.length) {
      if (!current) current = { heading: null, stanzas: [] };
      current.stanzas.push(stanza);
    }
    stanza = null;
  };
  const pushSection = () => {
    pushStanza();
    if (current && (current.stanzas.length || current.heading)) sections.push(current);
    current = null;
  };

  for (const b of page.blocks) {
    if (b.type !== "paragraph" && b.type !== "heading") continue;
    const text = b.text.trim();
    if (!text) continue;
    if (b.type === "heading" && !SECTION_RE.test(text)) {
      title = text;
      continue;
    }
    const m = text.match(META_RE);
    if (m) {
      meta.push({ label: m[1], value: m[2] });
      continue;
    }
    if (SECTION_RE.test(text)) {
      pushSection();
      current = { heading: text.replace(/:$/, ""), stanzas: [] };
      continue;
    }
    if (MARKER_RE.test(text)) {
      pushStanza();
      stanza = { marker: text.replace(/[()]/g, "").trim(), lines: [] };
      continue;
    }
    if (!stanza) stanza = { marker: null, lines: [] };
    stanza.lines.push(text);
  }
  pushSection();

  return { title, meta, youtubeIds, sections };
}
