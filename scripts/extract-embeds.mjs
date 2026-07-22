// Extract client-rendered embed content from live gitawise.org pages.
import { chromium } from "playwright";

const pages = [
  ["tidbit", "https://www.gitawise.org/spiritual-tidbits/recongnizing-krishnas-will"],
  ["quiz", "https://www.gitawise.org/student-services/2026-27/janmashtami-2025-quiz"],
  ["home", "https://www.gitawise.org/home"],
  ["impact22", "https://www.gitawise.org/impact/2022-23-beneficiaries"],
  ["impact23", "https://www.gitawise.org/impact/2023-24-beneficiaries"],
];

const browser = await chromium.launch();
const ctx = await browser.newContext();
for (const [name, url] of pages) {
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: "networkidle", timeout: 60000 }).catch(() => {});
  await page.waitForTimeout(4000);
  // Collect text from all frames (embeds render in iframes)
  const out = [];
  for (const frame of page.frames()) {
    const furl = frame.url();
    try {
      const text = await frame.evaluate(() => document.body?.innerText || "");
      if (text.trim()) out.push(`--- FRAME ${furl.slice(0, 100)}\n${text.trim()}`);
      // also grab any links inside frames (form links etc.)
      const links = await frame.evaluate(() =>
        Array.from(document.querySelectorAll("a[href]")).map((a) => a.href).filter((h) => /forms\.gle|docs\.google|drive\.google/.test(h))
      );
      if (links.length) out.push(`LINKS: ${[...new Set(links)].join("\n")}`);
    } catch {}
  }
  console.log(`\n===== ${name} =====\n${out.join("\n\n").slice(0, 12000)}`);
  await page.close();
}
await browser.close();
