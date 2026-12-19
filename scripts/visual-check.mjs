import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const outDir = path.join(process.cwd(), '_screens');
fs.mkdirSync(outDir, { recursive: true });
const base = process.env.BASE_URL || 'http://localhost:5173';
const exe = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const browser = await chromium.launch({ executablePath: exe, headless: true });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`); });
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));

await page.goto(`${base}/`, { waitUntil: 'networkidle' });
await page.waitForTimeout(2400);
await page.screenshot({ path: path.join(outDir, '01-hero-desktop.png') });

async function shot(hash, name, extraScroll = 0, wait = 900) {
  await page.evaluate(([h, extra]) => {
    const el = document.querySelector(h);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY + extra;
    window.scrollTo({ top, behavior: 'instant' });
  }, [hash, extraScroll]);
  await page.waitForTimeout(wait);
  await page.screenshot({ path: path.join(outDir, name) });
}

await shot('#invitation', '02-invitation.png', 0);
await shot('#ledger', '03-ledger.png', 0);
await shot('#craft', '04-craft.png', 0, 1100);
await shot('#lookbook', '05-lookbook.png', 0, 1000);
await page.evaluate(() => {
  const pin = document.querySelector('.lookbook__pin');
  if (!pin) return;
  const rect = pin.getBoundingClientRect();
  const top = rect.top + window.scrollY + rect.height * 0.65;
  window.scrollTo({ top, behavior: 'instant' });
});
await page.waitForTimeout(900);
await page.screenshot({ path: path.join(outDir, '06-lookbook-scroll.png') });
await shot('#turn', '07-turn.png', 0);
await shot('#barbers', '08-team.png', 0);
await shot('#voices', '09-voices.png', 0);
await shot('#sitting', '10-sitting.png', 0);
await shot('#edit', '11-notes.png', 0);
await shot('#faq', '12-faq.png', 0);
await shot('#visit', '13-footer.png', 0);

// mobile
const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const mp = await mctx.newPage();
mp.on('pageerror', (e) => errors.push(`mobile pageerror: ${e.message}`));
await mp.goto(`${base}/`, { waitUntil: 'networkidle' });
await mp.waitForTimeout(2300);
await mp.screenshot({ path: path.join(outDir, 'm01-hero.png') });
for (const [hash, extra, name] of [['#invitation', 0, 'm02-invitation.png'], ['#ledger', 0, 'm03-ledger.png'], ['#craft', 0, 'm04-craft.png'], ['#lookbook', 0, 'm05-lookbook.png'], ['#barbers', 0, 'm06-team.png'], ['#sitting', 0, 'm07-sitting.png'], ['#faq', 0, 'm08-faq.png'], ['#visit', 0, 'm09-footer.png']]) {
  await mp.evaluate(([h, ex]) => {
    const el = document.querySelector(h);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY + ex;
    window.scrollTo({ top, behavior: 'instant' });
  }, [hash, extra]);
  await mp.waitForTimeout(900);
  await mp.screenshot({ path: path.join(outDir, name) });
}

// booking page desktop
const bpage = await ctx.newPage();
bpage.on('pageerror', (e) => errors.push(`booking pageerror: ${e.message}`));
await bpage.goto(`${base}/book/?service=signature-cut&barber=ren`, { waitUntil: 'networkidle' });
await bpage.waitForTimeout(800);
await bpage.screenshot({ path: path.join(outDir, '20-booking-step1.png') });

console.log('Errors:', errors.length ? errors.join('\n') : 'none');
await browser.close();
