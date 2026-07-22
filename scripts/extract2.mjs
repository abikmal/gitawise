import { chromium } from "playwright";

const pages = [
  ["tidbit", "https://www.gitawise.org/spiritual-tidbits/recongnizing-krishnas-will"],
  ["home", "https://www.gitawise.org/home"],
];

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
for (const [name, url] of pages) {
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
  // scroll through the page to trigger lazy embeds
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight + 2000; y += 500) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 250));
    }
  });
  await page.waitForTimeout(6000);
  const out = [];
  for (const frame of page.frames()) {
    try {
      const text = await frame.evaluate(() => document.body?.innerText || "");
      out.push(`--- FRAME ${frame.url().slice(0, 110)} [${text.trim().length} chars]`);
      if (text.trim()) out.push(text.trim().slice(0, 8000));
    } catch (e) {
      out.push(`--- FRAME ${frame.url().slice(0, 110)} [ERR ${e.message.slice(0,50)}]`);
    }
  }
  console.log(`\n===== ${name} =====\n${out.join("\n")}`);
  await page.close();
}
await browser.close();
