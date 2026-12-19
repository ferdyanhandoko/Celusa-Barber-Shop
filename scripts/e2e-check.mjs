import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const outDir = path.join(process.cwd(), '_screens');
fs.mkdirSync(outDir, { recursive: true });
const base = process.env.BASE_URL || 'http://localhost:5173';
const exe = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const browser = await chromium.launch({ executablePath: exe, headless: true });
const errors = [];
const check = (name, cond) => {
  console.log(`${cond ? 'PASS' : 'FAIL'} — ${name}`);
  if (!cond) process.exitCode = 1;
};
const attachErrors = (page, label) => {
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`${label} console: ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`${label} pageerror: ${e.message}`));
};

const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true });
await ctx.addInitScript(() => { try { sessionStorage.setItem('celusa:intro-seen', '1'); } catch {} });
const page = await ctx.newPage();
attachErrors(page, 'home');
await page.goto(`${base}/`, { waitUntil: 'networkidle' });
await page.waitForTimeout(600);

// Menu
await page.click('.menu-trigger');
await page.waitForTimeout(850);
check('menu overlay opens', await page.locator('.menu-overlay').isVisible());
await page.screenshot({ path: path.join(outDir, '30-menu-open.png') });
await page.keyboard.press('Escape');
await page.waitForTimeout(250);
check('menu closes with Escape', (await page.locator('.menu-overlay').count()) === 0);

// Ledger category + row
await page.evaluate(() => document.querySelector('#ledger').scrollIntoView({ behavior: 'instant', block: 'start' }));
await page.waitForTimeout(500);
await page.click('#ledger-tab-beard');
await page.waitForTimeout(500);
check('ledger switches category', (await page.locator('.ledger__cat-title').innerText()) === 'Beard & Shave');
check('ledger renders 3 beard services', (await page.locator('.ledger__rows .service-row').count()) === 3);
await page.click('#ledger-tab-rituals');
await page.waitForTimeout(500);
await page.screenshot({ path: path.join(outDir, '31-ledger-saffron.png') });

// Look modal
await page.evaluate(() => document.querySelector('#lookbook').scrollIntoView({ behavior: 'instant', block: 'start' }));
await page.waitForTimeout(900);
await page.locator('.look-card__btn').first().click();
await page.waitForTimeout(500);
check('look modal opens', await page.locator('.look-modal').isVisible());
await page.screenshot({ path: path.join(outDir, '32-look-modal.png') });
await page.keyboard.press('Escape');
await page.waitForTimeout(200);
check('look modal closes', (await page.locator('.look-modal').count()) === 0);

// FAQ accordion
await page.evaluate(() => document.querySelector('#faq').scrollIntoView({ behavior: 'instant', block: 'start' }));
await page.waitForTimeout(300);
await page.click('#faq-trigger-faq-2');
await page.waitForTimeout(600);
check('FAQ second item expands', (await page.locator('#faq-panel-faq-2').getAttribute('class')).includes('is-open'));
check('FAQ first item collapsed', !(await page.locator('#faq-panel-faq-1').getAttribute('class')).includes('is-open'));
await page.screenshot({ path: path.join(outDir, '35-faq-toggle.png') });

// Before/after slider
await page.evaluate(() => document.querySelector('#turn').scrollIntoView({ behavior: 'instant', block: 'start' }));
await page.waitForTimeout(300);
await page.locator('.turn-slider__range').evaluate((el) => {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  setter.call(el, '78');
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
});
await page.waitForTimeout(300);
check('before/after slider responds', (await page.locator('.turn-slider__before').getAttribute('style')).includes('22%'));

// Privacy modal
await page.evaluate(() => document.querySelector('#visit').scrollIntoView({ behavior: 'instant', block: 'end' }));
await page.waitForTimeout(300);
await page.screenshot({ path: path.join(outDir, '33-footer-bottom.png') });
await page.locator('.footer__legal button', { hasText: 'Privacy' }).click();
await page.waitForTimeout(350);
check('privacy modal opens', await page.locator('.info-modal').isVisible());
await page.screenshot({ path: path.join(outDir, '34-privacy-modal.png') });
await page.locator('.modal__close').click();

// Booking flow
const bctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true });
const bp = await bctx.newPage();
attachErrors(bp, 'booking');
await bp.goto(`${base}/book/`, { waitUntil: 'networkidle' });
await bp.waitForTimeout(500);
check('booking empty summary shows not chosen', (await bp.locator('.booking-summary').innerText()).includes('Not chosen yet'));
await bp.screenshot({ path: path.join(outDir, '40-booking-empty.png') });

// step 1: select Full Celusa (2nd card in rituals) via filter
await bp.click('.booking-cats .pill--saffron');
await bp.waitForTimeout(200);
await bp.locator('.service-option', { hasText: 'The Full Celusa' }).click();
await bp.locator('.addon', { hasText: 'Scalp Tonic Ritual' }).click();
await bp.waitForTimeout(200);
check('summary updates total £122 after add-on', (await bp.locator('.booking-summary__total-value').innerText()).includes('122'));
await bp.locator('.booking-actions .btn').click();
await bp.waitForTimeout(450);
check('step 2 title visible', (await bp.locator('.booking-step__title').innerText()).includes('artist'));

// step 2 select First available
await bp.locator('.barber-option--any').click();
await bp.screenshot({ path: path.join(outDir, '41-booking-artist.png') });
await bp.locator('.booking-actions .btn').click();
await bp.waitForTimeout(450);
check('step 3 title visible', (await bp.locator('.booking-step__title').innerText()).includes('hour'));
check('calendar has available days', (await bp.locator('.calendar__day.has-slots').count()) > 0);
// choose first enabled day
await bp.locator('.calendar__day.has-slots').first().click();
await bp.waitForTimeout(350);
check('time slots appear', (await bp.locator('.slot').count()) > 0);
await bp.locator('.slot').first().click();
await bp.screenshot({ path: path.join(outDir, '42-booking-hour.png') });
await bp.locator('.booking-actions .btn').click();
await bp.waitForTimeout(450);
check('step 4 title visible', (await bp.locator('.booking-step__title').innerText()).includes('details'));

// validation
await bp.locator('.booking-actions .btn').click();
await bp.waitForTimeout(250);
check('validation shows name error', await bp.locator('#bk-name-error').isVisible());
await bp.fill('#bk-name', 'Ada Lovelace');
await bp.fill('#bk-email', 'ada@example.com');
await bp.fill('#bk-phone', '+44 7700 900123');
await bp.fill('#bk-notes', 'Quiet chair please.');
await bp.locator('.consent').click();
await bp.screenshot({ path: path.join(outDir, '43-booking-details.png') });
await bp.locator('.booking-actions .btn').click();
await bp.waitForTimeout(1200);
check('success screen shown', (await bp.locator('.booking-success').count()) === 1);
check('success heading says chair awaits', (await bp.locator('.booking-success__title').innerText()).toLowerCase().includes('awaits'));
const ref = await bp.locator('.booking-success .ticket__ref').innerText();
check('booking reference generated', /^CLS-[A-Z0-9]{6}$/.test(ref.trim()));
await bp.screenshot({ path: path.join(outDir, '44-booking-success.png'), fullPage: false });
const stored = await bp.evaluate(() => JSON.parse(localStorage.getItem('celusa:bookings:v1')));
check('localStorage persisted booking', stored?.bookings?.length === 1 && stored.bookings[0].reference === ref.trim());

// ICS download
const [download] = await Promise.all([
  bp.waitForEvent('download', { timeout: 5000 }),
  bp.locator('.booking-success__actions .btn', { hasText: 'Add to calendar' }).click(),
]);
check('ICS file downloads', download.suggestedFilename().endsWith('.ics'));
const icsPath = await download.path();
const icsText = fs.readFileSync(icsPath, 'utf8');
check('ICS contains event details', icsText.includes('BEGIN:VEVENT') && icsText.includes(ref.trim()));

// reload and check persistence + drawer
await bp.reload({ waitUntil: 'networkidle' });
await bp.waitForTimeout(500);
check('sittings count persists after reload', (await bp.locator('.sittings-pill__count').innerText()).trim() === '1');
await bp.click('.sittings-pill');
await bp.waitForTimeout(600);
check('sittings drawer opens', await bp.locator('.sittings-drawer').isVisible());
await bp.screenshot({ path: path.join(outDir, '45-sittings-drawer.png') });
await bp.locator('.drawer__release').first().click();
await bp.locator('.drawer__confirm .btn--destructive').click();
await bp.waitForTimeout(400);
check('release removes booking', (await bp.evaluate(() => JSON.parse(localStorage.getItem('celusa:bookings:v1')).bookings.length)) === 0);
check('drawer shows empty state', (await bp.locator('.drawer__empty').innerText()).includes('No sittings saved yet'));
await bp.locator('.drawer__done').click();

// Mobile booking screenshots
const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const mp = await mctx.newPage();
attachErrors(mp, 'mobile-booking');
await mp.goto(`${base}/book/?service=skin-fade&barber=amara`, { waitUntil: 'networkidle' });
await mp.waitForTimeout(600);
await mp.screenshot({ path: path.join(outDir, '50-booking-mobile-step1.png') });
await mp.locator('.booking-mobile-summary__bar').click();
await mp.waitForTimeout(250);
await mp.screenshot({ path: path.join(outDir, '51-booking-mobile-summary.png') });
await mp.locator('.booking-actions .btn').click();
await mp.waitForTimeout(300);
await mp.locator('.booking-actions .btn').click();
await mp.waitForTimeout(450);
await mp.locator('.calendar__day.has-slots').first().click();
await mp.waitForTimeout(300);
await mp.locator('.slot').first().click();
await mp.waitForTimeout(200);
await mp.screenshot({ path: path.join(outDir, '52-booking-mobile-hour.png') });

// Reduced motion smoke test
const rctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
const rp = await rctx.newPage();
attachErrors(rp, 'reduced');
await rp.goto(`${base}/`, { waitUntil: 'networkidle' });
await rp.waitForTimeout(400);
check('reduced-motion hero title visible', await rp.locator('.hero__title').isVisible());
const overflow = await rp.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
check('reduced-motion no horizontal overflow', !overflow);

console.log('Errors:', errors.length ? `\n${errors.join('\n')}` : 'none');
await browser.close();
