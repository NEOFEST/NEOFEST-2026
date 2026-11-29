// Deterministic browser capture for DVC evidence.
// Usage: node artifacts/visual-conformance/scripts/capture.mjs <slug> <url> <outfile> [viewportHeight]
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const [slug, url, outfile, viewportHeightArg] = process.argv.slice(2);
if (!slug || !url || !outfile) {
  console.error('usage: capture.mjs <slug> <url> <outfile> [viewportHeight]');
  process.exit(2);
}

const heights = { beranda: 3595, tentang: 3595, registrasi: 3840 };
const height = Number(viewportHeightArg || heights[slug] || 900);
const executablePath = process.env.CHROME_PATH || process.env.CHROME_EXECUTABLE;
if (!executablePath) throw new Error('CHROME_PATH or CHROME_EXECUTABLE is required');

const browser = await chromium.launch({
  executablePath,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--font-render-hinting=none', '--force-color-profile=srgb'],
});
const context = await browser.newContext({
  viewport: { width: 1280, height },
  deviceScaleFactor: 2,
  locale: 'en-US',
  timezoneId: 'UTC',
  colorScheme: 'light',
  reducedMotion: 'reduce',
  serviceWorkers: 'block',
});
const page = await context.newPage();
const consoleErrors = [];
page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
page.on('pageerror', (e) => consoleErrors.push(String(e)));

await page.goto(url, { waitUntil: 'load', timeout: 120000 });
// Next dev HMR can reload the document while fonts/images settle. Retry the
// readiness step so a transient navigation does not invalidate the evidence.
for (let attempt = 0; attempt < 3; attempt++) {
  try {
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        Array.from(document.images).map((img) =>
          img.decode ? img.decode().catch(() => {}) : Promise.resolve()
        )
      );
    });
    break;
  } catch (e) {
    if (attempt === 2) throw e;
    await page.waitForTimeout(1200);
  }
}
// Freeze any remaining motion and remove caret/selection noise.
await page.addStyleTag({
  content: `*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important;scroll-behavior:auto!important}`,
});
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(300);

mkdirSync(dirname(outfile), { recursive: true });
await page.screenshot({ path: outfile, fullPage: true, animations: 'disabled' });

const metrics = await page.evaluate(() => ({
  scrollWidth: document.documentElement.scrollWidth,
  scrollHeight: document.documentElement.scrollHeight,
  clientWidth: document.documentElement.clientWidth,
  fonts: Array.from(document.fonts).map((f) => ({ family: f.family, status: f.status, weight: f.weight })),
  brokenImages: Array.from(document.images).filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.currentSrc),
}));
console.log(JSON.stringify({ slug, url, outfile, viewport: { width: 1280, height, dpr: 2 }, ...metrics, consoleErrors }, null, 2));
await browser.close();
