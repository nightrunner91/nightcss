import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = (name) => path.join(root, 'dist', name);

let failed = false;

// The canonical order declaration must appear exactly once, in this sequence.
const order = 'nightcss.reset, nightcss.tokens, nightcss.base, nightcss.layout, nightcss.utilities';
const css = readFileSync(dist('nightcss.css'), 'utf8');
const normalized = css.replace(/\s+/g, ' ');

const orderStatement = '@layer ' + order + ';';
const found = normalized.includes(orderStatement);
console.log(`${found ? 'PASS' : 'FAIL'}  @layer order: ${order}`);
if (!found) failed = true;

// No !important anywhere — unlayered user CSS should always win.
for (const file of ['nightcss.css', 'nightcss.min.css']) {
  const content = readFileSync(dist(file), 'utf8');
  const important = content.includes('!important');
  console.log(`${!important ? 'PASS' : 'FAIL'}  no !important in ${file}`);
  if (important) failed = true;
}

// No duplicate class selectors in the full bundle — a generation/ordering bug
// would otherwise ship conflicting rules silently. The negative lookbehind
// keeps layer identifiers like `nightcss.reset` out of the match.
const selectors = css.match(/(?<![\w-])\.([a-z][a-z0-9_-]*)/g) ?? [];
const counts = new Map();
for (const s of selectors) counts.set(s, (counts.get(s) ?? 0) + 1);
const dupes = [...counts].filter(([, n]) => n > 1);
if (dupes.length) {
  console.log(
    `FAIL  duplicate selectors: ${dupes.map(([s, n]) => `${s}×${n}`).join(', ')}`,
  );
  failed = true;
} else {
  console.log('PASS  no duplicate class selectors');
}

process.exit(failed ? 1 : 0);
