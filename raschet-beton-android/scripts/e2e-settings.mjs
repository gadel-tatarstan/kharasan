import puppeteer from 'puppeteer-core';

const URL = process.env.URL ?? 'http://localhost:4173/';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({
  executablePath: '/snap/bin/chromium',
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});

const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const errors = [];
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(`console: ${m.text()}`);
});
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));

const tap = async (x, y) => {
  await page.mouse.click(x, y);
  await sleep(90);
};
const text = async (sel) => page.$eval(sel, (el) => el.textContent?.trim() ?? '').catch(() => null);
const pickSegment = async (label) => {
  const hs = await page.$$('.settings .segmented__item');
  for (const h of hs) {
    const t = await h.evaluate((e) => e.textContent?.trim());
    if (t === label) return h.click();
  }
  throw new Error(`no option ${label}`);
};
const openSettings = async () => {
  const buttons = await page.$$('.icon-row .icon-btn');
  await buttons[buttons.length - 1].click();
  await page.waitForSelector('.settings');
  await sleep(200);
};
const closeSettings = async () => {
  const buttons = await page.$$('.settings .btn');
  await buttons[buttons.length - 1].click();
  await sleep(300);
};

await page.goto(URL, { waitUntil: 'networkidle0' });
await page.evaluate(() => localStorage.clear());
await page.reload({ waitUntil: 'networkidle0' });
await sleep(300);

// The gear must sit in the top-right corner and must not cover the info button.
const gear = await page.$eval('.home__head .icon-row .icon-btn:last-child', (el) => {
  const r = el.getBoundingClientRect();
  return { right: window.innerWidth - r.right, top: r.top, w: r.width };
});
console.log('settings button:', gear);
if (gear.right > 24 || gear.top > 80 || gear.w < 30) throw new Error('settings button is not top-right');

// ---------- language: English ----------
await openSettings();
await pickSegment('English');
await closeSettings();
console.log('english home:', await text('.brand__title'));
if ((await text('.brand__title')) !== 'Concrete') throw new Error('English title missing');

// ---------- units: imperial ----------
await openSettings();
await pickSegment('Imperial');
await closeSettings();
const saved = await page.evaluate(() => localStorage.getItem('beton.settings.v1'));
console.log('saved settings:', saved);
if (!saved || !saved.includes('"imperial"')) throw new Error('imperial units not persisted');

// ---------- calculation drawn in imperial units ----------
await page.click('.empty .btn');
await page.waitForSelector('.modal__input');
await page.type('.modal__input', 'Test');
const ok = await page.$$('.confirm .btn');
await ok[1].click();
await sleep(340);
await page.click('.addcalc');
await sleep(250);
await page.click('.typecard');
await sleep(400);
const box = await page.$eval('.plan-canvas', (el) => {
  const r = el.getBoundingClientRect();
  return { x: r.x, y: r.y, w: r.width, h: r.height };
});
const pts = [
  [box.x + 90, box.y + 150],
  [box.x + 300, box.y + 158],
  [box.x + 292, box.y + 380],
  [box.x + 98, box.y + 372],
];
for (const [x, y] of pts) await tap(x, y);
await tap(pts[0][0], pts[0][1]);
await sleep(400);
await page.click('.chip .chip__btn');
await sleep(150);
await page.keyboard.type('100');
await page.keyboard.press('Enter');
await sleep(350);
const unit = await text('.chip__unit');
const hud = await text('.hud');
console.log('imperial chip unit:', unit, '| hud:', hud);
if (unit !== 'in') throw new Error('chip does not show inches');
if (!hud || !hud.includes('yd³')) throw new Error('volume is not shown in cubic yards');

// ---------- language: Arabic (right-to-left) ----------
await openSettings();
await pickSegment('العربية');
await closeSettings();
const dir = await page.evaluate(() => document.documentElement.dir);
const hudAr = await text('.hud');
console.log('arabic dir:', dir, '| hud:', hudAr);
if (dir !== 'rtl') throw new Error('Arabic did not switch the layout to RTL');
if (!hudAr || !hudAr.includes('حجم الخرسانة')) throw new Error('Arabic HUD missing');

// ---------- back to Russian and metric ----------
await openSettings();
await pickSegment('Русский');
await pickSegment('Метрические');
await closeSettings();
console.log('russian hud:', await text('.hud'));

if (errors.length) {
  console.error('ERRORS:', errors);
  process.exitCode = 1;
} else {
  console.log('ERRORS: none');
}
await browser.close();
