// Functional regression check for the three DVC pages.
// Usage: node artifacts/visual-conformance/scripts/functional-check.mjs <baseUrl>
import { chromium } from 'playwright-core';
import { writeFileSync } from 'node:fs';

const base = process.argv[2] || 'http://localhost:3200';
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || process.env.CHROME_EXECUTABLE,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu'],
});
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
page.setDefaultTimeout(10000);
const errors = [];
const failedResponses = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('response', (r) => { if (r.status() >= 400) failedResponses.push(`${r.status()} ${r.url()}`); });

async function go(path) {
  for (let i = 0; i < 3; i++) {
    try {
      await page.goto(base + path, { waitUntil: 'domcontentloaded', timeout: 15000 });
      await page.waitForTimeout(500);
      return;
    } catch (e) {
      if (i === 2) throw e;
      await page.waitForTimeout(1000);
    }
  }
}

async function snapshot(path) {
  await go(path);
  return page.evaluate(() => ({
    url: location.pathname,
    title: document.title,
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    imagesTotal: document.images.length,
    imagesComplete: [...document.images].filter((i) => i.complete && i.naturalWidth > 0).length,
    links: [...document.querySelectorAll('a[href]')].length,
    deadLinks: [...document.querySelectorAll('a')].filter((a) => !a.getAttribute('href')).length,
    unlabeledButtons: [...document.querySelectorAll('button')].filter((b) => !b.textContent.trim() && !b.getAttribute('aria-label')).length,
    h1: document.querySelectorAll('h1').length,
  }));
}

const results = {};
results.beranda = await snapshot('/');
results.tentang = await snapshot('/tentang');
results.registrasi = await snapshot('/registrasi');

// Link destinations are verified deterministically from hrefs; click-through
// is checked for one navigation and one category card with a short deadline.
await go('/');
results.navLinks = await page.evaluate(() =>
  [...document.querySelectorAll('a[href]')]
    .filter((a) => ['/', '/tentang', '/registrasi'].includes(a.getAttribute('href')))
    .map((a) => ({ text: a.textContent.trim().slice(0, 24), href: a.getAttribute('href') })));

try {
  await page.getByRole('link', { name: 'Tentang', exact: true }).first().click({ timeout: 5000 });
  await page.waitForURL((u) => u.pathname === '/tentang', { timeout: 5000 });
  results.navTentangClick = page.url();
} catch (e) { results.navTentangClick = `FAILED: ${e.message.split('\n')[0]}`; }

await go('/registrasi');
const cards = page.locator('a[href*="?kategori="]');
results.categoryCards = await cards.count();
results.categoryHrefs = await cards.evaluateAll((els) => els.slice(0, 2).map((e) => e.getAttribute('href')));
try {
  await cards.first().click({ timeout: 5000 });
  await page.waitForURL((u) => u.search.includes('kategori='), { timeout: 5000 });
  results.categoryClickUrl = page.url();
} catch (e) { results.categoryClickUrl = `FAILED: ${e.message.split('\n')[0]}`; }

results.consoleErrors = errors;
results.failedResponses = failedResponses;
results.overflow = Object.entries(results)
  .filter(([, v]) => v && typeof v === 'object' && 'scrollWidth' in v)
  .filter(([, v]) => v.scrollWidth > v.clientWidth)
  .map(([k]) => k);

writeFileSync('artifacts/visual-conformance/functional-regression.json', JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
await browser.close();
