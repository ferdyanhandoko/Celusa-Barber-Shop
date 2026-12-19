import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { chromium } from 'playwright-core';

const root = process.cwd();
const pub = path.join(root, 'public');
const media = path.join(pub, 'media');
const favicon = fs.readFileSync(path.join(pub, 'favicon.svg'), 'utf8');

// PNG icons derived from the favicon SVG
for (const [file, size] of [['favicon-32.png', 32], ['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]]) {
  await sharp(Buffer.from(favicon)).resize(size, size).png().toFile(path.join(pub, file));
  console.log('icon', file, size);
}

// OG cover 1200x630 rendered in Chrome so Fraunces/Archivo/DM Mono match the brand exactly
const font = (p) => `data:font/woff2;base64,${fs.readFileSync(path.join(root, p)).toString('base64')}`;
const img = (p) => `data:image/webp;base64,${fs.readFileSync(path.join(media, p)).toString('base64')}`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:"Fraunces";src:url(${font('node_modules/@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2')}) format("woff2");font-weight:100 900;font-style:normal}
@font-face{font-family:"Fraunces";src:url(${font('node_modules/@fontsource-variable/fraunces/files/fraunces-latin-full-italic.woff2')}) format("woff2");font-weight:100 900;font-style:italic}
@font-face{font-family:"Archivo";src:url(${font('node_modules/@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2')}) format("woff2");font-weight:100 900}
@font-face{font-family:"DM Mono";src:url(${font('node_modules/@fontsource/dm-mono/files/dm-mono-latin-500-normal.woff2')}) format("woff2");font-weight:500}
*{box-sizing:border-box;margin:0;padding:0}
body{width:1200px;height:630px;background:#0C0811;overflow:hidden;font-family:"Archivo",sans-serif;color:#F4EBDD}
.card{position:relative;width:1200px;height:630px;overflow:hidden;background:#0C0811}
.bg{position:absolute;inset:0;background:url(${img('hero-poster-1344.webp')}) center right/cover no-repeat}
.wash{position:absolute;inset:0;background:linear-gradient(90deg,rgba(12,8,17,.98) 0%,rgba(12,8,17,.9) 38%,rgba(12,8,17,.38) 65%,rgba(12,8,17,.06) 100%),linear-gradient(180deg,rgba(12,8,17,.55),transparent 30%,rgba(12,8,17,.72) 100%)}
.glow{position:absolute;inset:0;background:radial-gradient(45% 55% at 15% 86%,rgba(122,20,38,.62),transparent 70%),radial-gradient(40% 55% at 78% 25%,rgba(233,169,59,.22),transparent 68%)}
.stripe{position:absolute;left:0;top:0;bottom:0;width:12px;display:flex;flex-direction:column}
.stripe span{flex:1}.stripe span:nth-child(1){background:#7A1426}.stripe span:nth-child(2){background:#E65A3F}.stripe span:nth-child(3){background:#E9A93B}.stripe span:nth-child(4){background:#0B4438}.stripe span:nth-child(5){background:#223CA3}
.content{position:absolute;inset:0;padding:52px 64px 54px 76px;display:flex;flex-direction:column;justify-content:space-between}
.top{display:flex;align-items:center;justify-content:space-between}
.brand{font-family:"Fraunces",serif;font-weight:600;font-size:30px;letter-spacing:.1em;line-height:1;color:#F4EBDD}
.brand i{font-style:normal;color:#E9A93B;font-size:14px;vertical-align:top;margin-left:4px}
.tag{font-family:"DM Mono",monospace;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:#E9A93B}
.main{display:flex;flex-direction:column;align-items:flex-start;gap:18px}
.eyebrow{font-family:"DM Mono",monospace;font-weight:500;font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#F2BC5A;display:flex;align-items:center;gap:12px}
.eyebrow:before{content:"";width:36px;height:1px;background:#F2BC5A}
h1{font-family:"Fraunces",serif;font-weight:560;font-variation-settings:"opsz" 144,"SOFT" 60,"WONK" 1;font-size:128px;line-height:.82;letter-spacing:-.045em;color:#F4EBDD}
h1 em{font-style:italic;font-weight:470;color:#E9A93B;display:block;margin-left:44px;margin-top:8px}
p.lead{font-size:19px;line-height:1.5;color:rgba(244,235,221,.84);max-width:430px;margin-top:6px}
.bottom{display:flex;align-items:flex-end;justify-content:space-between}
.pill{display:inline-flex;align-items:center;gap:12px;height:50px;padding:0 8px 0 24px;border-radius:999px;background:#E9A93B;color:#0C0811;font-weight:600;font-size:15px}
.pill b{width:34px;height:34px;border-radius:50%;background:#0C0811;color:#E9A93B;display:grid;place-items:center;font-weight:400}
.loc{font-family:"DM Mono",monospace;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:rgba(244,235,221,.72);text-align:right;line-height:1.7}
.loc b{color:#E9A93B;font-weight:500}
</style></head><body>
<div class="card">
  <div class="bg"></div><div class="wash"></div><div class="glow"></div>
  <div class="stripe"><span></span><span></span><span></span><span></span><span></span></div>
  <div class="content">
    <div class="top"><div class="brand">CELUSA<i>✦</i></div><div class="tag">Grooming atelier · Marylebone</div></div>
    <div class="main">
      <div class="eyebrow">Cut · Colour · Character</div>
      <h1>The art of<em>arriving.</em></h1>
      <p class="lead">Precision cuts, sculpted beards, and colour with character — crafted in a room that feels like a well-kept secret.</p>
    </div>
    <div class="bottom"><div class="pill">Reserve your chair <b>↗</b></div><div class="loc"><b>THE SERVICE LEDGER</b><br>THE LOOKBOOK · THE CRAFT</div></div>
  </div>
</div>
</body></html>`;

const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);
await page.screenshot({ path: path.join(pub, 'og-cover.jpg'), type: 'jpeg', quality: 90 });
await browser.close();
console.log('og-cover.jpg generated');
