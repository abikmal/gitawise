import fs from "node:fs";
import path from "node:path";
import { parse } from "yaml";

/*
 * Reads the editable content in /content.
 * Every page is one YAML file in content/pages. The file name is the page
 * address: content/pages/events.yaml -> /events, home.yaml -> /
 */

const CONTENT_DIR = path.join(process.cwd(), "content");
const PAGES_DIR = path.join(CONTENT_DIR, "pages");

export type Link = { label: string; link: string; style?: "outline" };

export type SiteSettings = {
  name: string;
  tagline?: string;
  description?: string;
  logo: string;
  theme?: ThemeName;
  showThemePicker?: boolean;
  showDraftNotice?: boolean;
  draftNotice?: string;
  menu: Link[];
  menuButton?: Link;
  footer?: { links?: Link[]; text?: string };
  social?: { instagram?: string; facebook?: string; youtube?: string; youtubeChannelId?: string };
  contactEmail?: string;
};

type Base = {
  id?: string;
  background?: "white" | "soft" | "warm";
  eyebrow?: string;
  title?: string;
  text?: string;
};

export type CardItem = {
  image?: string;
  badge?: string;
  title: string;
  text?: string;
  button?: Link;
};

export type Section =
  | (Base & { type: "hero"; image?: string; button?: Link })
  | (Base & {
      type: "cards";
      columns?: 3 | 4;
      style?: "book";
      items: CardItem[];
    })
  | (Base & {
      type: "split";
      image?: string;
      imageSide?: "left" | "right";
      button?: Link;
    })
  | (Base & { type: "stats"; items: { value: string; label: string }[] })
  | (Base & { type: "gallery"; images: { image: string; alt?: string }[] })
  | (Base & { type: "banner"; button?: Link })
  | (Base & { type: "social"; image?: string })
  | (Base & { type: "youtube"; count?: number })
  | (Base & { type: "instagram"; posts: string[] })
  | (Base & {
      type: "contact";
      cardTitle?: string;
      cardText?: string;
      image?: string;
      topics?: string[];
    });

export type Page = { slug: string; title: string; description?: string; sections: Section[] };

import { themes, type ThemeName } from "./themes";
export { themes, type ThemeName };

function readYaml<T>(file: string): T {
  const raw = fs.readFileSync(file, "utf8");
  try {
    return parse(raw) as T;
  } catch (err) {
    // Make YAML typos easy to find in the Vercel build log.
    throw new Error(`Could not read ${path.relative(process.cwd(), file)}: ${(err as Error).message}`);
  }
}

export function getSite(): SiteSettings {
  return readYaml<SiteSettings>(path.join(CONTENT_DIR, "site.yaml"));
}

export function getPageSlugs(): string[] {
  return fs
    .readdirSync(PAGES_DIR)
    .filter((f) => f.endsWith(".yaml") || f.endsWith(".yml"))
    .map((f) => f.replace(/\.ya?ml$/, ""));
}

export function getPage(slug: string): Page | null {
  for (const ext of [".yaml", ".yml"]) {
    const file = path.join(PAGES_DIR, slug + ext);
    if (fs.existsSync(file)) {
      const data = readYaml<Omit<Page, "slug">>(file);
      return { slug, ...data, sections: data.sections ?? [] };
    }
  }
  return null;
}
