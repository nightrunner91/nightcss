import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// The checker needs the NightCSS class and token surface without parsing the
// stylesheet on every run. The frozen API snapshot is already the source of
// truth for the CSS package, so the checker ships a copy of it.
//
// Run from the repo root: `node scripts/checker-api.mjs`.

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const snapshotPath = path.join(root, 'tests', 'api-snapshot.json');
const outDir = path.join(root, 'packages', 'nightcss-check', 'api');
const outPath = path.join(outDir, 'nightcss-api.json');

const snapshot = JSON.parse(readFileSync(snapshotPath, 'utf8'));
const api = {
  version: snapshot.version,
  note: 'Generated from tests/api-snapshot.json by scripts/checker-api.mjs. Do not edit by hand.',
  classes: snapshot.classes,
  tokens: snapshot.customProperties,
};

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, `${JSON.stringify(api, null, 2)}\n`);
console.log(
  `WROTE ${path.relative(root, outPath)}: ${api.classes.length} classes, ${api.tokens.length} tokens`,
);
