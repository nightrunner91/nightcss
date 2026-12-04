import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = (name) => path.join(root, 'dist', name);

let failed = false;

// The canonical order declaration must appear exactly once, in this sequence.
const order = 'nightcss.reset, nightcss.tokens, nightcss.base, nightcss.layout, nightcss.utilities';

for (const bundle of ['nightcss', 'nightcss.full']) {
  const cssFile = `${bundle}.css`;
  const minFile = `${bundle}.min.css`;
  const css = readFileSync(dist(cssFile), 'utf8');
  const minified = readFileSync(dist(minFile), 'utf8');
  const normalized = css.replace(/\s+/g, ' ');

  const orderStatement = '@layer ' + order + ';';
  const found = normalized.includes(orderStatement);
  console.log(`${found ? 'PASS' : 'FAIL'}  @layer order in ${cssFile}: ${order}`);
  if (!found) failed = true;

  // No !important anywhere — unlayered user CSS should always win.
  for (const [name, content] of [
    [cssFile, css],
    [minFile, minified],
  ]) {
    const important = content.includes('!important');
    console.log(`${!important ? 'PASS' : 'FAIL'}  no !important in ${name}`);
    if (important) failed = true;
  }

  // No duplicate class selectors in a bundle — a generation/ordering bug would
  // otherwise ship conflicting rules silently. The negative lookbehind keeps
  // layer identifiers like `nightcss.reset` out of the match.
  const cssWithoutComments = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const selectors = cssWithoutComments.match(/(?<![\w-])\.([a-z][a-z0-9_-]*)/g) ?? [];
  const counts = new Map();
  for (const s of selectors) counts.set(s, (counts.get(s) ?? 0) + 1);
  const dupes = [...counts].filter(([, n]) => n > 1);
  if (dupes.length) {
    console.log(
      `FAIL  duplicate selectors in ${cssFile}: ${dupes.map(([s, n]) => `${s}×${n}`).join(', ')}`,
    );
    failed = true;
  } else {
    console.log(`PASS  no duplicate class selectors in ${cssFile}`);
  }
}

process.exit(failed ? 1 : 0);
