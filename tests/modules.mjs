import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { hasResponsive, UTILITY_MODULES } from '../scripts/utilities.mjs';

// The per-family files are public entry points now. This test keeps them from
// drifting from the aggregate full bundle: every module file must exist, and
// the union of all module classes must equal the full utility surface.

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = (name) => path.join(root, 'dist', name);

const classPattern = /(?<![\w-])\.([a-z][a-z0-9_-]*)/g;
const classes = (css) =>
  [...new Set([...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(classPattern)].map((m) => m[1]))].sort();

let failed = false;
const full = new Set(classes(readFileSync(dist('utilities.full.css'), 'utf8')));
const covered = new Set();

for (const module of UTILITY_MODULES) {
  const baseFile = dist(`utilities/${module.name}.css`);
  const baseClasses = classes(readFileSync(baseFile, 'utf8'));
  baseClasses.forEach((name) => covered.add(name));

  for (const name of baseClasses) {
    if (!full.has(name)) {
      console.log(`FAIL  .${name} in utilities/${module.name}.css is missing from utilities.full.css`);
      failed = true;
    }
  }

  if (module.generator && hasResponsive(module.name)) {
    const responsiveFile = dist(`utilities/${module.name}/responsive.css`);
    const responsiveClasses = classes(readFileSync(responsiveFile, 'utf8'));
    responsiveClasses.forEach((name) => covered.add(name));

    for (const name of responsiveClasses) {
      if (!full.has(name)) {
        console.log(
          `FAIL  .${name} in utilities/${module.name}/responsive.css is missing from utilities.full.css`,
        );
        failed = true;
      }
    }
  }
}

const missing = [...full].filter((name) => !covered.has(name));
const extra = [...covered].filter((name) => !full.has(name));

if (missing.length) {
  console.log(`FAIL  classes in utilities.full.css are missing from family modules: ${missing.join(', ')}`);
  failed = true;
}
if (extra.length) {
  console.log(`FAIL  family modules contain classes not present in utilities.full.css: ${extra.join(', ')}`);
  failed = true;
}

// The aggregate split must be complete and non-overlapping too.
const aggregateBase = new Set(classes(readFileSync(dist('utilities.css'), 'utf8')));
const aggregateResponsive = new Set(classes(readFileSync(dist('utilities.responsive.css'), 'utf8')));
const aggregateCombined = new Set([...aggregateBase, ...aggregateResponsive]);

const aggregateMissing = [...full].filter((name) => !aggregateCombined.has(name));
const aggregateExtra = [...aggregateCombined].filter((name) => !full.has(name));
const overlap = [...aggregateBase].filter((name) => aggregateResponsive.has(name));

if (aggregateMissing.length) {
  console.log(`FAIL  classes in utilities.full.css are missing from the base+responsive split: ${aggregateMissing.join(', ')}`);
  failed = true;
}
if (aggregateExtra.length) {
  console.log(`FAIL  base+responsive split contains classes not present in utilities.full.css: ${aggregateExtra.join(', ')}`);
  failed = true;
}
if (overlap.length) {
  console.log(`FAIL  classes appear in both utilities.css and utilities.responsive.css: ${overlap.join(', ')}`);
  failed = true;
}

if (!failed) {
  console.log(
    `PASS  ${UTILITY_MODULES.length} utility modules cover all ${full.size} classes in utilities.full.css`,
  );
}

process.exit(failed ? 1 : 0);
