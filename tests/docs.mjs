// Docs quality gate: serves the built Astro site and runs axe accessibility
// scans plus Playwright screenshots on the key pages.
//
// Run: npm run docs:build && npm run test:docs
// The Playwright browser is downloaded once with `npx playwright install chromium`.

import { createServer } from 'node:http';
import { existsSync } from 'node:fs';
import { readFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'docs', 'dist');
const shotsDir = path.join(root, 'test-results', 'screenshots');
const BASE = '';

if (!existsSync(distDir)) {
  console.error('docs/dist not found — run `npm run docs:build` first.');
  process.exit(1);
}

const MIME = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
  '.xml': 'application/xml',
};

function fileFor(pathname) {
  let p = pathname;
  if (p.startsWith(BASE)) p = p.slice(BASE.length);
  if (!p || p === '/') p = '/index.html';
  if (p.endsWith('/')) p += 'index.html';
  const file = path.join(distDir, p);
  if (!file.startsWith(distDir)) return null;
  return file;
}

const server = createServer(async (req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const file = fileFor(pathname);
  if (!file || !existsSync(file)) {
    res.statusCode = 404;
    res.end('not found');
    return;
  }
  res.setHeader('content-type', MIME[path.extname(file)] || 'application/octet-stream');
  res.end(await readFile(file));
});

const UTILITY_PAGES = [
  'display',
  'flex',
  'alignment',
  'gap',
  'grid',
  'padding',
  'margin',
  'space-between',
  'sizing',
  'position',
  'inset',
  'z-index',
  'type-scale',
  'weight',
  'line-height',
  'tracking',
  'text-alignment',
  'text-transform',
  'text-decoration',
  'white-space',
  'word-break',
  'truncation',
  'font-style',
  'font-family',
  'lists',
  'color',
  'gradients',
  'border',
  'radius',
  'shadow',
  'opacity',
  'rotation',
  'motion',
];

const ROUTES = [
  '/',
  '/ru/',
  '/getting-started/',
  '/installation/',
  '/agents/',
  '/tokens/',
  '/reset-and-base/',
  '/theming/',
  '/utilities/',
  ...UTILITY_PAGES.map((page) => `/utilities/${page}/`),
  '/layout/',
  '/sass/',
  '/native-patterns/',
  '/migration/',
  '/ru/tokens/',
  '/ru/agents/',
  '/ru/utilities/',
  ...UTILITY_PAGES.map((page) => `/ru/utilities/${page}/`),
  '/ru/native-patterns/',
];

// [route, name, optional element selector]
const SCREENSHOTS = [
  ['/', 'home'],
  ['/ru/', 'ru'],
  ['/', 'theme-lab', '#tokens'],
  ['/tokens/', 'tokens'],
  ['/agents/', 'agents'],
  ['/utilities/', 'utilities'],
  ['/utilities/color/', 'utilities-color'],
  ['/utilities/type-scale/', 'utilities-type-scale'],
  ['/utilities/border/', 'utilities-border'],
  ['/utilities/grid/', 'utilities-grid'],
  ['/layout/', 'layout'],
  ['/native-patterns/', 'native-patterns'],
];

async function main() {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  let failed = false;
  const violations = [];

  for (const route of ROUTES) {
    const url = `http://127.0.0.1:${port}${BASE}${route}`;
    const response = await page.goto(url, { waitUntil: 'networkidle' });
    if (!response || response.status() >= 400) {
      console.error(`FAIL  ${route}: HTTP ${response ? response.status() : 'no response'}`);
      failed = true;
      continue;
    }

    const results = await new AxeBuilder({ page })
      .disableRules([
        // Starlight's search button shows a "⌘K" shortcut hint that is not part
        // of its `aria-label="Search"` accessible name. This is an upstream
        // Starlight component, not NightCSS — skip it here.
        'label-content-name-mismatch',
        // Expressive Code wraps every code block in an unlabelled
        // `<pre role="region">`; several blocks per page make those regions
        // non-unique. Also upstream, not our markup.
        'landmark-unique',
      ])
      .analyze();
    const serious = results.violations.filter((v) =>
      ['critical', 'serious'].includes(v.impact),
    );
    const minor = results.violations.filter((v) => !['critical', 'serious'].includes(v.impact));

    if (serious.length) {
      console.error(`FAIL  ${route}: ${serious.length} critical/serious axe violation(s)`);
      for (const v of serious) {
        console.error(`       - [${v.impact}] ${v.id}: ${v.help}`);
        violations.push({ route, id: v.id, impact: v.impact, nodes: v.nodes.length });
      }
      failed = true;
    } else if (minor.length) {
      console.warn(`WARN  ${route}: ${minor.length} minor axe violation(s) (${minor.map((v) => v.id).join(', ')})`);
    } else {
      console.log(`PASS  ${route}: no axe violations`);
    }
  }

  // Regression check: Starlight calls its nav wrapper `.sidebar`, the same name
  // as a NightCSS layout primitive. A future layout import must not widen
  // Starlight's fixed sidebar pane to half the viewport.
  const sidebarProbe = await page.goto(`http://127.0.0.1:${port}${BASE}/tokens/`, {
    waitUntil: 'networkidle',
  });
  if (sidebarProbe && sidebarProbe.ok()) {
    const paneWidth = await page.evaluate(() => {
      const pane = document.querySelector('.sidebar-pane');
      return pane ? pane.getBoundingClientRect().width : 0;
    });
    const viewportWidth = page.viewportSize().width;
    if (paneWidth > viewportWidth / 3) {
      console.error(
        `FAIL  sidebar pane is ${Math.round(paneWidth)}px wide on a ${viewportWidth}px viewport — NightCSS .sidebar collides with Starlight's nav`,
      );
      failed = true;
    } else {
      console.log(`PASS  sidebar pane width: ${Math.round(paneWidth)}px at ${viewportWidth}px viewport`);
    }
  }

  // Screenshots of key pages, uploaded as CI artifacts.
  await mkdir(shotsDir, { recursive: true });
  for (const [route, name, selector] of SCREENSHOTS) {
    const url = `http://127.0.0.1:${port}${BASE}${route}`;
    const response = await page.goto(url, { waitUntil: 'networkidle' });
    if (!response || response.status() >= 400) {
      console.error(`FAIL  screenshot ${route}: HTTP ${response ? response.status() : 'no response'}`);
      failed = true;
      continue;
    }
    if (selector) {
      await page.locator(selector).screenshot({ path: path.join(shotsDir, `${name}.png`) });
    } else {
      await page.screenshot({ path: path.join(shotsDir, `${name}.png`), fullPage: true });
    }
    console.log(`SHOT  ${route}${selector ?? ''} -> test-results/screenshots/${name}.png`);
  }

  await browser.close();
  server.close();

  if (violations.length) {
    console.error(`\n${violations.length} critical/serious accessibility violation(s) found.`);
  }
  process.exit(failed ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
