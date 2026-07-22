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
const bgs = await page.evaluate(() =>
  [...new Set(Array.from(document.querySelectorAll("*"))
    .map((el) => {
      const b = getComputedStyle(el).backgroundImage;
      const m = b && b.match(/url\("(https:\/\/lh7[^"]+)"\)/);
      return m ? m[1] : null;
    })
    .filter(Boolean))]
);
await fs.mkdir("public/images/home-bg", { recursive: true });
let n = 0;
for (const s of bgs) {
  const clean = s.replace(/=w\d+[^/]*$/, "=w1600");
  const res = await fetch(clean);
  if (!res.ok) { console.log("fail", n); continue; }
  const buf = Buffer.from(await res.arrayBuffer());
  const file = `public/images/home-bg/bg-${String(n).padStart(2, "0")}.jpg`;
  await fs.writeFile(file, buf);
  console.log(file, buf.length);
  n++;
}
await browser.close();
