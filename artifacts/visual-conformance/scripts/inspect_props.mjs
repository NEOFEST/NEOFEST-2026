// Deterministic DOM property inspection and Figma node mapping.
// Usage: node inspect_props.mjs <slug> <url> <out.json>
import { chromium } from 'playwright-core';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const [slug, url, outfile] = process.argv.slice(2);
if (!slug || !url || !outfile) throw new Error('usage: inspect_props.mjs <slug> <url> <out.json>');

const figma = JSON.parse(readFileSync(`artifacts/visual-conformance/source/${slug}.json`, 'utf8'));
const byId = new Map();
function index(n) {
  byId.set(n.id, n);
  for (const c of n.children || []) index(c);
}
index(figma);

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || process.env.CHROME_EXECUTABLE,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--font-render-hinting=none', '--force-color-profile=srgb'],
});
const context = await browser.newContext({
  viewport: { width: 1280, height: 4000 },
  deviceScaleFactor: 1,
  locale: 'en-US',
  timezoneId: 'UTC',
  reducedMotion: 'reduce',
  serviceWorkers: 'block',
});
const page = await context.newPage();
await page.goto(url, { waitUntil: 'load', timeout: 120000 });
for (let i = 0; i < 3; i++) {
  try {
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(Array.from(document.images).map((im) => im.decode?.().catch(() => {}) || Promise.resolve()));
    });
    break;
  } catch (e) {
    if (i === 2) throw e;
    await page.waitForTimeout(1000);
  }
}

const dom = await page.evaluate((pageSlug) => {
  const candidates = [...document.querySelectorAll('div,section')].filter((e) => {
    const r = e.getBoundingClientRect();
    return Math.abs(r.width - 1280) < 2 && r.height > 2500;
  }).sort((a, b) => a.getBoundingClientRect().height - b.getBoundingClientRect().height);
  const canvas = candidates[0];
  const cr = canvas ? canvas.getBoundingClientRect() : { left: 0, top: 0, width: 1280, height: 1 };
  // Kanvas Tentang adalah crop 3321px dari frame 3595px: 74px teratas berada
  // di balik navbar. Koordinat DOM dikonversi ke sistem koordinat frame Figma.
  const FRAME_OFFSET_Y = { beranda: 0, tentang: 74, registrasi: 0 };
  const offsetY = FRAME_OFFSET_Y[pageSlug] || 0;
  const out = [];
  for (const el of document.querySelectorAll('[data-figma-node]')) {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    out.push({
      nodeId: el.getAttribute('data-figma-node'),
      tag: el.tagName.toLowerCase(),
      text: (el.textContent || '').trim().slice(0, 160),
      rect: {
        x: +(r.left - cr.left).toFixed(2),
        y: +(r.top - cr.top + offsetY).toFixed(2),
        w: +r.width.toFixed(2),
        h: +r.height.toFixed(2),
      },
      style: {
        fontFamily: s.fontFamily,
        fontSize: s.fontSize,
        fontWeight: s.fontWeight,
        lineHeight: s.lineHeight,
        letterSpacing: s.letterSpacing,
        color: s.color,
        backgroundColor: s.backgroundColor,
        opacity: s.opacity,
        borderRadius: s.borderRadius,
        boxShadow: s.boxShadow,
        display: s.display,
        visibility: s.visibility,
      },
    });
  }
  const leafTexts = [];
  for (const el of document.querySelectorAll('body *')) {
    if (el.children.length > 0 || el.hasAttribute('data-figma-node')) continue;
    const text = (el.textContent || '').trim();
    if (!text) continue;
    const r = el.getBoundingClientRect();
    if (r.top < cr.top - 2 || r.bottom > cr.bottom + 2) continue;
    const s = getComputedStyle(el);
    leafTexts.push({
      text,
      tag: el.tagName.toLowerCase(),
      selector: el.className && typeof el.className === 'string'
        ? `${el.tagName.toLowerCase()}.${el.className.trim().split(/\s+/).slice(0, 3).join('.')}`
        : el.tagName.toLowerCase(),
      rect: {
        x: +(r.left - cr.left).toFixed(2),
        y: +(r.top - cr.top + offsetY).toFixed(2),
        w: +r.width.toFixed(2),
        h: +r.height.toFixed(2),
      },
      style: {
        fontFamily: s.fontFamily, fontSize: s.fontSize, fontWeight: s.fontWeight,
        lineHeight: s.lineHeight, letterSpacing: s.letterSpacing, color: s.color,
      },
    });
  }
  return {
    canvas: { x: cr.left, y: cr.top, w: cr.width, h: cr.height },
    scrollWidth: document.documentElement.scrollWidth,
    scrollHeight: document.documentElement.scrollHeight,
    elements: out,
    leafTexts,
  };
}, slug);

const inspected = dom.elements.map((el) => ({ ...el, source: 'ATTRIBUTE' }));

// Fallback: halaman yang tidak memakai overlay ber-atribut dipetakan lewat
// teks node Figma yang persis sama dengan teks elemen DOM.
const textNodes = [];
function collectText(n) {
  if (n.type === 'TEXT' && n.visible !== false && n.text && n.relativeBoundingBox) textNodes.push(n);
  for (const c of n.children || []) collectText(c);
}
collectText(figma);
const norm = (s) => String(s).replace(/\s+/g, ' ').trim();
const mappedIds = new Set(inspected.map((e) => e.nodeId));
const usedSelectors = new Set();
const leafByText = new Map();
for (const l of dom.leafTexts || []) {
  const k = norm(l.text);
  if (!leafByText.has(k)) leafByText.set(k, l);
}
for (const f of textNodes) {
  if (mappedIds.has(f.id)) continue;
  const l = leafByText.get(norm(f.text));
  if (!l || usedSelectors.has(l.selector)) continue;
  usedSelectors.add(l.selector);
  mappedIds.add(f.id);
  inspected.push({
    nodeId: f.id, tag: l.tag, text: l.text, rect: l.rect,
    style: { ...l.style, backgroundColor: '', opacity: '1', borderRadius: '', boxShadow: '', display: '', visibility: 'visible' },
    selector: l.selector, source: 'TEXT_MATCH',
  });
}

const violations = [];
const mapping = [];
const tol = 1;
for (const el of inspected) {
  const f = byId.get(el.nodeId);
  const entry = {
    nodeId: el.nodeId,
    figmaName: f?.name ?? null,
    figmaType: f?.type ?? null,
    selector: el.selector || `[data-figma-node="${el.nodeId}"]`,
    tag: el.tag,
    text: el.text,
    figmaText: f?.text ?? null,
    expectedRect: f?.relativeBoundingBox ?? null,
    actualRect: el.rect,
    status: f ? (el.source === 'TEXT_MATCH' ? 'MAPPED_BY_TEXT' : 'MAPPED') : 'MAPPED_NO_FIGMA_NODE',
    source: el.source,
  };
  mapping.push(entry);
  if (el.nodeId.startsWith('layer:') || !f?.relativeBoundingBox) continue;
  const e = f.relativeBoundingBox;
  for (const [prop, expected, actual] of [
    ['x', e.x, el.rect.x],
    ['y', e.y, el.rect.y],
    ['width', e.w, el.rect.w],
    ['height', e.h, el.rect.h],
  ]) {
    const dev = Math.abs(expected - actual);
    if (dev > tol) violations.push({
      page: slug, frameId: figma.id, nodeId: el.nodeId, selector: entry.selector,
      property: `geometry.${prop}`, expected: +expected.toFixed(2), actual,
      deviation: +dev.toFixed(2), tolerance: tol,
      severity: dev > 10 ? 'HIGH' : 'MEDIUM', status: 'OPEN',
      evidence: `Figma relativeBoundingBox vs getBoundingClientRect`,
    });
  }
  const ts = f.textStyle || {};
  if (ts.fontSize && Math.abs(ts.fontSize - parseFloat(el.style.fontSize)) > 0.5) {
    violations.push({
      page: slug, frameId: figma.id, nodeId: el.nodeId, selector: entry.selector,
      property: 'typography.fontSize', expected: ts.fontSize, actual: el.style.fontSize,
      deviation: +Math.abs(ts.fontSize - parseFloat(el.style.fontSize)).toFixed(2),
      tolerance: 0.5, severity: 'MEDIUM', status: 'OPEN', evidence: 'Figma textStyle vs getComputedStyle',
    });
  }
  const expectedColor = (f.fills || []).find((x) => x.color)?.color?.hex;
  if (expectedColor) {
    const actualRgb = el.style.color.match(/\d+/g)?.slice(0, 3).map(Number);
    const expectedRgb = [1, 3, 5].map((i) => Math.round(expectedColor.slice(i, i + 2) ? parseInt(expectedColor.slice(i, i + 2), 16) : 0));
    const dev = actualRgb ? Math.max(...actualRgb.map((v, i) => Math.abs(v - expectedRgb[i]))) : 999;
    if (dev > 0) violations.push({
      page: slug, frameId: figma.id, nodeId: el.nodeId, selector: entry.selector,
      property: 'appearance.color', expected: expectedColor, actual: el.style.color,
      deviation: dev, tolerance: 0, severity: 'LOW', status: 'OPEN',
      evidence: 'Figma SOLID fill vs computed color',
    });
  }
}

const report = {
  page: slug,
  url,
  frameId: figma.id,
  canvas: dom.canvas,
  document: { scrollWidth: dom.scrollWidth, scrollHeight: dom.scrollHeight },
  mappedElements: mapping.length,
  violations,
  nodeMapping: mapping,
};
mkdirSync(dirname(outfile), { recursive: true });
writeFileSync(outfile, JSON.stringify(report, null, 2));
writeFileSync(outfile.replace('violations.json', 'node-mapping.json'),
  JSON.stringify({ page: slug, frameId: figma.id, count: mapping.length, mapping }, null, 2));
console.log(JSON.stringify({ page: slug, mapped: mapping.length, violations: violations.length,
  byProperty: violations.reduce((a, v) => { a[v.property] = (a[v.property] || 0) + 1; return a; }, {}) }, null, 2));
await browser.close();
