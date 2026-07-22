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
await page.waitForTimeout(3000);
console.log("frames:", page.frames().map((f) => f.url().slice(0, 90)));
const bgs = await page.evaluate(() =>
  [...new Set(Array.from(document.querySelectorAll("*"))
    .map((el) => getComputedStyle(el).backgroundImage)
    .filter((b) => b && b.includes("googleusercontent")))]
);
console.log("bg images:", bgs.length);
bgs.forEach((b) => console.log(b.slice(0, 140)));
// look at frame contents for slides
for (const f of page.frames()) {
  if (f === page.mainFrame()) continue;
  try {
    const imgs = await f.evaluate(() => Array.from(document.images).map((i) => i.src).slice(0, 20));
    console.log("FRAME", f.url().slice(0, 80), imgs.length, imgs.slice(0, 5));
  } catch (e) { console.log("FRAME ERR", f.url().slice(0, 80)); }
}
await browser.close();
