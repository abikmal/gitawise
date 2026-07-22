// Scrapes gitawise.org (Google Sites) into structured JSON + downloaded images.
// Usage: node scripts/scrape.mjs
import * as cheerio from "cheerio";
import fs from "node:fs/promises";
import path from "node:path";

const BASE = "https://www.gitawise.org";
const PATHS = [
  "home",
  "our-team",
  "art-in-krishna-conscious",
  "books",
  "vaishnava-bhajans",
  "vaishnava-bhajans/caurashtakam",
  "vaishnava-bhajans/damodarastakam",
  "vaishnava-bhajans/invocation-prayer",
  "vaishnava-bhajans/jaya-govida-jaya-gopal",
  "vaishnava-bhajans/jaya-radhe-jaya-krsna-jaya-vrndavana",
  "vaishnava-bhajans/kesava-madhava",
  "vaishnava-bhajans/nanda-nandanastakam",
  "vaishnava-bhajans/raghupathi-ragava",
  "vaishnava-bhajans/sikshastakam",
  "vaishnava-bhajans/yasomati-nandana",
  "bhagavad-gita-recitation",
  ...Array.from({ length: 18 }, (_, i) => `bhagavad-gita-recitation/chapter-${i + 1}`),
  "bhagavad-gita-recitation/108-important-bg-verses",
  "student-services/2026-27",
  "student-services/2026-27/class-timings",
  "student-services/2026-27/registration",
  "student-services/2026-27/calendar",
  "student-services/2026-27/janmashtami-2025-quiz",
  "gitawise-services",
  "gitawise-services/adults-class-timings",
  "special-events",
  "special-events/2024-events",
  "special-events/2024-events/2024-annual-day",
  "special-events/2024-events/2024-damodara-delights",
  "special-events/2024-events/2024-gita-jayanthi-celebrations",
  "special-events/2024-events/2024-picnic",
  "special-events/2024-events/2024-ram-bhajans-live-concert",
  "special-events/2025-events",
  "special-events/2025-events/2025-high-school-success-session",
  "special-events/2025-events/gitawise-t-shirt-drawing-contest",
  "special-events/2026-events",
  "special-events/2026-events/teen-moms-connect",
  "impact",
  "impact/2022-23-beneficiaries",
  "impact/2023-24-beneficiaries",
  "spiritual-tidbits",
  "spiritual-tidbits/recongnizing-krishnas-will",
];

const OUT_CONTENT = "content/pages";
const OUT_IMAGES = "public/images";
const failedImages = [];

const slugify = (p) => p.replaceAll("/", "__");

function extractYouTubeId(src) {
  const m = src.match(/youtube\.com\/embed\/([\w-]{6,})/);
  return m ? m[1] : null;
}

async function downloadImage(url, pageSlug, index) {
  // Request a large render from googleusercontent by replacing size suffix.
  const clean = url.replace(/=w\d+[^/]*$/, "=w1600");
  try {
    const res = await fetch(clean, { redirect: "follow" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 100) throw new Error("empty");
    const type = res.headers.get("content-type") || "";
    const ext = type.includes("png") ? "png" : type.includes("gif") ? "gif" : type.includes("webp") ? "webp" : "jpg";
    const dir = path.join(OUT_IMAGES, pageSlug);
    await fs.mkdir(dir, { recursive: true });
    const file = path.join(dir, `img-${String(index).padStart(2, "0")}.${ext}`);
    await fs.writeFile(file, buf);
    return "/" + file.replace(/^public\//, "");
  } catch (e) {
    failedImages.push({ url, pageSlug, error: String(e.message || e) });
    return null;
  }
}

async function scrapePage(p) {
  const url = `${BASE}/${p}`;
  const res = await fetch(url, { redirect: "follow" });
  if (!res.ok) {
    console.error(`FAILED ${p}: HTTP ${res.status}`);
    return;
  }
  const html = await res.text();
  const $ = cheerio.load(html);
  const pageSlug = slugify(p);
  const title = $("title").first().text().replace(/ - GitaWise.*$/i, "").trim();

  // Google Sites HTML doesn't parse cleanly under [role=main]; scan whole body
  // and filter out site chrome (nav/footer/search) by known text.
  const scope = $("body");
  const CHROME_TEXT = new Set([
    "Report abuse",
    "Page details",
    "Google Sites",
    "Search this site",
    "Skip to main content",
    "Skip to navigation",
    "Embedded Files",
    "GitaWise",
  ]);
  const blocks = [];
  const seenText = new Set();
  const seenImg = new Set();
  let imgIndex = 0;
  const imgJobs = [];

  // Walk in document order over elements of interest.
  scope.find("h1,h2,h3,h4,h5,p,li,img,iframe,a").each((_, el) => {
    const $el = $(el);
    const tag = el.tagName.toLowerCase();
    // Skip site chrome: nav menu, header bar, footer.
    if ($el.closest('nav,[role="navigation"],header,footer').length) return;

    if (tag === "img") {
      const src = $el.attr("src") || "";
      if (!src.includes("googleusercontent.com")) return;
      if (seenImg.has(src)) return;
      seenImg.add(src);
      const idx = imgIndex++;
      const block = { type: "image", src, local: null, alt: $el.attr("alt") || "" };
      blocks.push(block);
      imgJobs.push(
        downloadImage(src, pageSlug, idx).then((local) => {
          block.local = local;
        })
      );
      return;
    }

    if (tag === "iframe") {
      const src = $el.attr("src") || $el.attr("data-src") || "";
      const yt = extractYouTubeId(src);
      if (yt) blocks.push({ type: "youtube", id: yt });
      else if (src.includes("docs.google.com/forms")) blocks.push({ type: "gform", src });
      else if (src.includes("calendar.google.com")) blocks.push({ type: "gcal", src });
      else if (src.includes("drive.google.com")) blocks.push({ type: "drive-embed", src });
      return;
    }

    if (tag === "a") {
      const href = $el.attr("href") || "";
      const text = $el.text().trim();
      if (/drive\.google\.com\/file|forms\.gle|docs\.google\.com\/forms|calendar\.google\.com/.test(href)) {
        blocks.push({ type: "link", href, text });
      }
      return;
    }

    // Text nodes: only take elements whose own text isn't a duplicate of a child/parent capture.
    const text = $el.text().replace(/\s+/g, " ").trim();
    if (!text || text.length < 2 || CHROME_TEXT.has(text)) return;
    // Avoid capturing container elements that duplicate children (p inside li etc.)
    if ($el.find("h1,h2,h3,h4,h5,p,li").length > 0) return;
    const key = `${tag}:${text}`;
    if (seenText.has(key)) return;
    seenText.add(key);
    blocks.push({ type: tag.startsWith("h") ? "heading" : tag === "li" ? "listItem" : "paragraph", level: tag.startsWith("h") ? Number(tag[1]) : undefined, text });
  });

  await Promise.all(imgJobs);

  await fs.mkdir(OUT_CONTENT, { recursive: true });
  await fs.writeFile(
    path.join(OUT_CONTENT, `${pageSlug}.json`),
    JSON.stringify({ path: `/${p}`, title, blocks }, null, 2)
  );
  console.log(`ok ${p} (${blocks.length} blocks)`);
}

// Sequential-ish with small concurrency to be polite.
const CONCURRENCY = 4;
const queue = [...PATHS];
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (queue.length) await scrapePage(queue.shift());
  })
);

if (failedImages.length) {
  await fs.writeFile("content/failed-images.json", JSON.stringify(failedImages, null, 2));
  console.log(`\n${failedImages.length} images failed — see content/failed-images.json`);
}
console.log("done");
