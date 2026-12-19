import { chromium } from 'playwright-core';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const base = process.env.BASE_URL || 'http://localhost:4173';
const exe = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const outDir = path.join(process.cwd(), 'docs', 'screenshots');
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ executablePath: exe, headless: true });
const results = [];

async function writeWebp(buffer, name) {
  const webp = await sharp(buffer).webp({ quality: 82, effort: 5 }).toBuffer();
  const meta = await sharp(webp).metadata();
  fs.writeFileSync(path.join(outDir, `${name}.webp`), webp);
  results.push({ name: `${name}.webp`, width: meta.width, height: meta.height, kb: Math.round(webp.length / 1024) });
  console.log(`captured ${name}.webp (${meta.width}x${meta.height}, ${Math.round(webp.length / 1024)} KB)`);
}
const shotViewport = async (page, name) => writeWebp(await page.screenshot({ type: 'png' }), name);
const shotElement = async (locator, name) => writeWebp(await locator.screenshot({ type: 'png' }), name);

const cleanCss = `
  html.has-custom-cursor, html.has-custom-cursor * { cursor: auto !important; }
  .cursor, .toast { display: none !important; }
`;
const hideChromeCss = `
  .site-header { display: none !important; }
  .mobile-book-bar { visibility: hidden !important; }
  .skip-link { display: none !important; }
`;

async function setupContext(viewport, mobile = false) {
  const ctx = await browser.newContext({
    viewport,
    deviceScaleFactor: mobile ? 2 : 1,
    isMobile: mobile,
    hasTouch: mobile,
  });
  await ctx.addInitScript(() => {
    try { sessionStorage.setItem('celusa:intro-seen', '1'); localStorage.clear(); } catch { /* ignore */ }
  });
  return ctx;
}

async function revealWholePage(page) {
  await page.evaluate(async () => {
    const h = document.body.scrollHeight;
    for (let y = 0; y < h; y += 620) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 55));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(700);
}

/* ————————————————— Homepage desktop ————————————————— */
{
  const ctx = await setupContext({ width: 1440, height: 900 });
  const page = await ctx.newPage();
  await page.goto(`${base}/`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: cleanCss });
  await page.waitForTimeout(2400);
  await shotViewport(page, 'home-hero');

  await page.addStyleTag({ content: hideChromeCss });
  await revealWholePage(page);
  await page.waitForTimeout(500);

  const section = async (sel, name, wait = 850) => {
    const loc = page.locator(sel);
    await loc.scrollIntoViewIfNeeded();
    await page.waitForTimeout(wait);
    await shotElement(loc, name);
  };

  await section('#invitation', 'home-invitation');
  await section('#ledger', 'home-service-ledger');
  await section('.turn', 'home-the-turn');
  await section('#barbers', 'home-masters-of-the-chair');
  await section('#voices', 'home-the-voices');
  await section('#sitting', 'home-the-sitting');
  await section('#edit', 'home-grooming-edit');
  await section('#faq', 'home-good-to-know');
  await section('#visit', 'home-find-the-house', 1200);

  // Craft pinned viewport shots
  const craft = await page.evaluate(() => {
    const el = document.querySelector('#craft');
    const r = el.getBoundingClientRect();
    return { top: r.top + window.scrollY, h: el.offsetHeight, vh: window.innerHeight };
  });
  for (const [frac, name] of [[0.34, 'home-the-craft-act-ii'], [0.87, 'home-the-craft-act-iv']]) {
    await page.evaluate(([top, h, vh, f]) => window.scrollTo({ top: top + (h - vh) * f, behavior: 'instant' }), [craft.top, craft.h, craft.vh, frac]);
    await page.waitForTimeout(950);
    await shotViewport(page, name);
  }

  // Lookbook pinned horizontal rail
  await page.evaluate(() => {
    const pin = document.querySelector('.lookbook__pin');
    const r = pin.getBoundingClientRect();
    window.scrollTo({ top: r.top + window.scrollY + window.innerHeight * 0.72, behavior: 'instant' });
  });
  await page.waitForTimeout(1000);
  await shotViewport(page, 'home-lookbook');

  // Look detail modal
  await page.evaluate(() => {
    const el = document.querySelector('#lookbook');
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: 'instant' });
  });
  await page.waitForTimeout(700);
  await page.evaluate(() => document.querySelector('.look-card__btn')?.click());
  await page.waitForTimeout(600);
  await shotViewport(page, 'home-look-modal');
  await page.keyboard.press('Escape');
  await ctx.close();
}

/* ————————————————— Homepage mobile ————————————————— */
{
  const ctx = await setupContext({ width: 390, height: 844 }, true);
  const page = await ctx.newPage();
  await page.goto(`${base}/`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: cleanCss });
  await page.waitForTimeout(1900);
  await shotViewport(page, 'mobile-home-hero');

  await page.addStyleTag({ content: hideChromeCss });
  await page.locator('#sitting').scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  await shotViewport(page, 'mobile-the-sitting');

  await page.locator('#edit').scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  await shotViewport(page, 'mobile-grooming-edit');
  await ctx.close();
}

/* ————————————————— Booking desktop ————————————————— */
{
  const ctx = await setupContext({ width: 1440, height: 900 });
  const page = await ctx.newPage();
  await page.goto(`${base}/book/`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: cleanCss });
  await page.waitForTimeout(600);

  // Act 1
  await page.locator('.service-option', { hasText: 'The Celusa Cut' }).click();
  await page.locator('.addon', { hasText: 'Hot Towel Finish' }).click();
  await page.waitForTimeout(450);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(500);
  await shotViewport(page, 'booking-01-choose-ritual');

  // Act 2
  await page.locator('.booking-actions .btn').click();
  await page.waitForTimeout(650);
  await page.locator('.barber-option', { hasText: 'Ren Takahashi' }).click();
  await page.waitForTimeout(450);
  await shotViewport(page, 'booking-02-choose-artist');

  // Act 3
  await page.locator('.booking-actions .btn').click();
  await page.waitForTimeout(650);
  await page.locator('.calendar__day.has-slots').first().click();
  await page.waitForTimeout(400);
  await page.locator('.slot').first().click();
  await page.waitForTimeout(500);
  await page.evaluate(() => {
    const el = document.querySelector('.booking-step');
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 130, behavior: 'instant' });
  });
  await page.waitForTimeout(500);
  await shotViewport(page, 'booking-03-choose-hour');

  // Act 4
  await page.locator('.booking-actions .btn').click();
  await page.waitForTimeout(650);
  await page.fill('#bk-name', 'Alex Morgan');
  await page.fill('#bk-email', 'alex.morgan@example.com');
  await page.fill('#bk-phone', '+44 7700 900123');
  await page.fill('#bk-notes', 'Soft taper on the sides; keep the top textured and easy to style.');
  await page.locator('.consent').click();
  await page.waitForTimeout(450);
  await page.evaluate(() => {
    const el = document.querySelector('.booking-step');
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 120, behavior: 'instant' });
  });
  await page.waitForTimeout(400);
  await shotViewport(page, 'booking-04-your-details');

  await page.evaluate(() => {
    const el = document.querySelector('.booking-review');
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 120, behavior: 'instant' });
  });
  await page.waitForTimeout(450);
  await shotViewport(page, 'booking-05-review-and-confirm');

  // Success
  await page.locator('.booking-actions .btn').click();
  await page.waitForTimeout(1500);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(500);
  await shotViewport(page, 'booking-06-success');

  // My sittings drawer
  await page.locator('.sittings-pill').click();
  await page.waitForTimeout(700);
  await shotViewport(page, 'booking-07-my-sittings');
  await ctx.close();
}

/* ————————————————— Booking mobile ————————————————— */
{
  const ctx = await setupContext({ width: 390, height: 844 }, true);
  const page = await ctx.newPage();
  await page.goto(`${base}/book/?service=signature-cut&barber=ren`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: cleanCss });
  await page.waitForTimeout(700);
  await shotViewport(page, 'booking-mobile-01-choose-ritual');
  await ctx.close();
}

await browser.close();
fs.writeFileSync(path.join(outDir, 'manifest.json'), JSON.stringify(results, null, 2));
console.log(`\nTotal ${results.length} images, ${results.reduce((s, r) => s + r.kb, 0)} KB`);
