import puppeteer from "puppeteer-core";

const [url = "http://localhost:4321/", out = "/tmp/shot.png", width = "1440", height = "1000"] =
  process.argv.slice(2);

const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: "new",
  args: ["--hide-scrollbars", "--force-device-scale-factor=1"],
});

const page = await browser.newPage();
await page.setViewport({ width: Number(width), height: Number(height), deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: "networkidle0", timeout: 60000 });
await page.evaluate(async () => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const step = Math.round(window.innerHeight * 0.8);
  for (let y = 0; y < document.body.scrollHeight; y += step) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 80));
  }
  window.scrollTo(0, document.body.scrollHeight);
  await new Promise((r) => setTimeout(r, 700));
  window.scrollTo(0, 0);
  await new Promise((r) => setTimeout(r, 300));
});
await page.screenshot({ path: out, fullPage: true });
const metrics = await page.evaluate(() => ({
  height: document.body.scrollHeight,
  width: document.body.scrollWidth,
  overflow: document.body.scrollWidth > window.innerWidth,
}));
console.log(JSON.stringify(metrics));
await browser.close();
