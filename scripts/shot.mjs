import { chromium } from "playwright";
const [url, out, width = "1280"] = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: Number(width), height: 900 } });
await page.goto(url, { waitUntil: "networkidle", timeout: 60000 }).catch(() => {});
await page.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight + 1000; y += 600) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 150));
  }
  window.scrollTo(0, 0);
});
await page.waitForTimeout(2500);
await page.screenshot({ path: out, fullPage: true });
console.log("saved", out);
await browser.close();
