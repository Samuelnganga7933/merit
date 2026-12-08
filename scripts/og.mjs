import puppeteer from "puppeteer-core";
import { pathToFileURL } from "node:url";
import path from "node:path";
import fs from "node:fs/promises";

const root = process.cwd();
const chrome = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const manrope = pathToFileURL(path.join(root, "public/fonts/manrope-variable.woff2")).href;
const inter = pathToFileURL(path.join(root, "public/fonts/inter-variable.woff2")).href;

const html = `<!doctype html>
<html><head><meta charset="utf-8">
<style>
@font-face{font-family:Manrope;src:url("${manrope}") format("woff2");font-weight:200 800;font-display:block}
@font-face{font-family:Inter;src:url("${inter}") format("woff2");font-weight:100 900;font-display:block}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1200px;height:630px;overflow:hidden}
body{background:#f7f8f6;color:#263e43;font-family:Inter,sans-serif;-webkit-font-smoothing:antialiased}
.stage{display:grid;grid-template-columns:770px 430px;width:1200px;height:630px}
.left{padding:48px 62px 42px;display:flex;flex-direction:column;justify-content:space-between;position:relative}
.left:after{content:"";position:absolute;right:0;top:0;bottom:0;width:1px;background:#d9ded9}
header{display:flex;align-items:flex-end;justify-content:space-between}
.brand{display:flex;align-items:flex-end;gap:4px;font-family:Manrope,sans-serif;font-size:25px;font-weight:700;letter-spacing:.205em;line-height:1}
.dot{width:8px;height:8px;background:#b79b70;margin-bottom:2px}
.tag{font-family:Inter,sans-serif;font-size:10px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:#6b7a76}
main{padding-top:8px}
.kicker{font-size:10px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:#8a6d45;margin-bottom:22px}
h1{font-family:Manrope,sans-serif;font-size:83px;font-weight:500;line-height:.94;letter-spacing:-.055em;max-width:660px}
.sub{margin-top:26px;max-width:420px;font-size:16px;line-height:1.55;color:#52615f}
footer{display:flex;justify-content:space-between;align-items:center;font-size:10px;font-weight:500;letter-spacing:.1em;text-transform:uppercase;color:#6b7a76;border-top:1px solid #d9ded9;padding-top:18px}
.right{background:#263e43;color:#f4f5f1;padding:48px 48px 42px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden}
.right:before{content:"";position:absolute;inset:24px;border:1px solid rgba(244,245,241,.12)}
.bracket{position:absolute;width:42px;height:42px;border-color:#b79b70;border-style:solid}
.bracket.tl{top:24px;left:24px;border-width:2px 0 0 2px}
.bracket.br{bottom:24px;right:24px;border-width:0 2px 2px 0}
.topline{position:relative;font-size:9px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#c9b18b}
.countwrap{position:relative;margin-top:auto;margin-bottom:auto}
.count{font-family:Manrope,sans-serif;font-size:230px;font-weight:400;line-height:.72;letter-spacing:-.09em;color:#f4f5f1}
.label{margin-top:30px;font-family:Manrope,sans-serif;font-size:26px;font-weight:500;line-height:1.12;letter-spacing:-.035em;max-width:260px;color:#e5e3d9}
.ticks{position:relative;display:flex;gap:7px;margin-top:24px}
.ticks span{display:block;width:24px;height:2px;background:#b79b70;opacity:.7}
.ticks span:nth-child(2){opacity:.45}.ticks span:nth-child(3){opacity:.7}.ticks span:nth-child(4){opacity:.35}
.ticks span:nth-child(5){opacity:.7}.ticks span:nth-child(6){opacity:.45}.ticks span:nth-child(7){opacity:.7}.ticks span:nth-child(8){opacity:.35}
.bottomline{position:relative;display:flex;justify-content:space-between;align-items:center;font-size:9px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:#a9b6ae}
</style></head>
<body><div class="stage">
  <div class="left">
    <header><div class="brand">MERIT<span class="dot"></span></div><span class="tag">Legal operations · UK</span></header>
    <main><p class="kicker">Outsourced legal operations</p><h1>Your legal<br>operations<br>department.</h1><p class="sub">Case management, commercial support and legal technology — built around how your team actually works.</p></main>
    <footer><span>mericloud.tech</span><span>United Kingdom</span></footer>
  </div>
  <div class="right">
    <div class="bracket tl"></div><div class="bracket br"></div>
    <div class="topline">Operating model</div>
    <div class="countwrap"><div class="count">08</div><div class="label">Services. One operating model.</div><div class="ticks"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div></div>
    <div class="bottomline"><span>Merit</span><span>Legal operations</span></div>
  </div>
</div></body></html>`;

const temp = path.join(root, ".og-preview.html");
await fs.writeFile(temp, html);
const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: "new",
  args: ["--no-sandbox", "--font-render-hinting=none"],
  defaultViewport: { width: 1200, height: 630, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
await page.goto(pathToFileURL(temp).href, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await new Promise((resolve) => setTimeout(resolve, 400));
await page.screenshot({ path: "public/og-image.png", type: "png" });
await browser.close();
await fs.unlink(temp);
console.log("wrote public/og-image.png");
