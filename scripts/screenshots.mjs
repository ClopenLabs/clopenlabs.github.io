/**
 * Captures the review screenshots for a PR: four pages x two themes x two
 * widths, into screenshots/.
 *
 * Needs a server already running (`pnpm preview`) and a local Chrome. Point
 * CHROME_PATH at the binary, or pass --chrome=/path/to/chrome.
 *
 *   pnpm build && pnpm preview &
 *   pnpm shots
 */
import puppeteer from 'puppeteer-core';
import { mkdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const arg = (name, fallback) =>
  process.argv.find((a) => a.startsWith(`--${name}=`))?.split('=').slice(1).join('=') ?? fallback;

const BASE = arg('base', 'http://localhost:4321');
const CHROME =
  arg('chrome', process.env.CHROME_PATH) ??
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const OUT = new URL('../screenshots/', import.meta.url);

const PAGES = [
  ['home', '/'],
  ['research', '/research'],
  ['work', '/research/unsupervised-recovery-of-the-refusal-direction'],
  ['people', '/people'],
];
const WIDTHS = [
  ['390', 390, 844],
  ['1280', 1280, 900],
];
const THEMES = ['light', 'dark'];

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-sandbox', '--hide-scrollbars', '--force-device-scale-factor=2'],
});

const page = await browser.newPage();
let count = 0;

for (const [widthName, width, height] of WIDTHS) {
  await page.setViewport({ width, height, deviceScaleFactor: 2 });
  for (const theme of THEMES) {
    // Set the override before the document's inline theme script runs.
    await page.evaluateOnNewDocument((value) => {
      try {
        localStorage.setItem('theme', value);
      } catch {}
    }, theme);

    for (const [name, path] of PAGES) {
      await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle0' });
      await page.evaluate(() => document.fonts.ready);

      // `fullPage` stitches a scrolled capture, which ghosts the footer of a
      // `min-height: 100vh` flex layout at the top. Grow the viewport to the
      // document height and take one real paint instead.
      const full = await page.evaluate(() =>
        Math.ceil(document.documentElement.scrollHeight),
      );
      await page.setViewport({ width, height: Math.max(height, full), deviceScaleFactor: 2 });
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => r())));

      const file = fileURLToPath(new URL(`${name}-${theme}-${widthName}.png`, OUT));
      await page.screenshot({ path: file });
      await page.setViewport({ width, height, deviceScaleFactor: 2 });
      count += 1;
      console.log(`  ${name}-${theme}-${widthName}.png`);
    }
  }
}

await browser.close();
console.log(`\nscreenshots: ${count} captured into screenshots/`);
