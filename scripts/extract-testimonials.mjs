import { chromium } from "playwright";
import fs from "node:fs/promises";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.goto("https://www.gitawise.org/home", { waitUntil: "networkidle", timeout: 60000 }).catch(() => {});
await page.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight + 1000; y += 500) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 200));
  }
});
await page.waitForTimeout(2000);
// Click through carousel dots to force-load every slide
const dots = await page.$$('[role="tablist"] [role="tab"], .ceyffb [role="button"]');
console.log("dots found:", dots.length);
for (const d of dots) { try { await d.click(); await page.waitForTimeout(900); } catch {} }
// collect all googleusercontent images
const srcs = await page.evaluate(() =>
  [...new Set(Array.from(document.querySelectorAll("img"))
    .map((i) => i.src)
    .filter((s) => s.includes("googleusercontent.com")))]
);
console.log("images:", srcs.length);
await fs.mkdir("public/images/testimonials", { recursive: true });
let n = 0;
const known = new Set();
// skip the 3 card images + banner + logo by downloading everything new & large
for (const s of srcs) {
  const clean = s.replace(/=w\d+[^/]*$/, "=w1600");
  const res = await fetch(clean);
  if (!res.ok) continue;
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 20000) continue; // skip icons
  const file = `public/images/testimonials/slide-${String(n).padStart(2, "0")}.jpg`;
  await fs.writeFile(file, buf);
  console.log(file, buf.length);
  n++;
}
await browser.close();
