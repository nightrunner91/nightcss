import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// The public API — class names and `--nc-*` tokens — is frozen at 1.0.0.
// This snapshot makes an accidental rename or removal fail CI instead of
// shipping silently. Regenerate it only for an intentional, semver-correct
// change: `node tests/api.mjs --update`.

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const css = readFileSync(path.join(root, 'dist', 'nightcss.full.css'), 'utf8');
const snapshotPath = path.join(root, 'tests', 'api-snapshot.json');

const classPattern = /(?<![\w-])\.([a-z][a-z0-9_-]*)/g;
const tokenPattern = /(--[a-z0-9_-]+)\s*:/g;

const classes = [...new Set([...css.matchAll(classPattern)].map((m) => m[1]))].sort();
const customProperties = [...new Set([...css.matchAll(tokenPattern)].map((m) => m[1]))]
  .filter((name) => name.startsWith('--nc-'))
  .sort();

if (classes.length === 0 || customProperties.length === 0) {
  console.error('FAIL  API snapshot: no classes or tokens found — is dist/ built?');
  process.exit(1);
}

if (process.argv.includes('--update')) {
  const version = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8')).version;
  const snapshot = {
    version,
    note: 'Frozen public API. Regenerate with `node tests/api.mjs --update` only for a semver-correct change.',
    classes,
    customProperties,
  };
  writeFileSync(snapshotPath, `${JSON.stringify(snapshot, null, 2)}\n`);
  console.log(`WROTE ${path.relative(root, snapshotPath)}: ${classes.length} classes, ${customProperties.length} tokens`);
  process.exit(0);
}

const snapshot = JSON.parse(readFileSync(snapshotPath, 'utf8'));
let failed = false;

function compare(label, previous, current) {
  const before = new Set(previous);
  const after = new Set(current);
  const removed = previous.filter((name) => !after.has(name));
  const added = current.filter((name) => !before.has(name));

  if (removed.length || added.length) {
    failed = true;
    console.log(`FAIL  ${label} drifted from the 1.0.0 snapshot`);
    if (removed.length) console.log(`      removed: ${removed.join(', ')}`);
    if (added.length) console.log(`      added:   ${added.join(', ')}`);
    return;
  }

  console.log(`PASS  ${label}: ${current.length} entries match the snapshot`);
}

compare('class API', snapshot.classes, classes);
compare('token API', snapshot.customProperties, customProperties);

if (failed) {
  console.log('      A rename or removal is a major release. Additions need a changeset.');
  console.log('      After an intentional change, run: node tests/api.mjs --update');
}

process.exit(failed ? 1 : 0);
