import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { transform } from 'lightningcss';
import { renderUtilities } from './utilities.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(root, 'src');
const distDir = path.join(root, 'dist');

// Entry (relative to src) → output (relative to dist)
const entries = [
  { file: 'index.css', out: 'nightcss.css' },
  { file: 'reset.css', out: 'reset.css' },
  { file: 'tokens.css', out: 'tokens.css' },
  { file: 'base.css', out: 'base.css' },
  { file: 'layout.css', out: 'layout.css' },
  { file: 'utilities.css', out: 'utilities.css' },
  { file: 'themes/light.css', out: 'themes/light.css' },
  { file: 'themes/dark.css', out: 'themes/dark.css' },
];

// Modern baseline: oklch() and light-dark() are native, so the source stays
// clean and small. Lightning CSS still adds the prefixes this baseline needs.
const targets = {
  chrome: 123 << 16,
  edge: 123 << 16,
  firefox: 120 << 16,
  safari: (17 << 16) | (5 << 8),
  ios_saf: (17 << 16) | (5 << 8),
};

// Inline @import statements recursively. A tiny, predictable resolver beats
// a bundler here: it preserves the @layer order statement and import order.
// `virtual:utilities` is generated from the utility manifest at build time;
// the source tree stays free of generated files.
let generatedUtilities;

function resolveImports(filename, seen = new Set()) {
  if (filename === 'virtual:utilities') {
    generatedUtilities ??= renderUtilities();
    return generatedUtilities;
  }

  filename = path.resolve(filename);
  if (seen.has(filename)) return '';
  seen.add(filename);

  let src = readFileSync(filename, 'utf8');
  src = src.replace(
    /@import\s+(?:url\(\s*)?["']([^"']+)["']\s*\)?\s*;/g,
    (_match, specifier) =>
      resolveImports(
        specifier.startsWith('virtual:') ? specifier : path.resolve(path.dirname(filename), specifier),
        seen,
      ),
  );
  return src;
}

for (const { file, out } of entries) {
  const filename = path.join(srcDir, file);
  const bundled = resolveImports(filename);

  const { code: minBuf } = transform({
    filename,
    code: Buffer.from(bundled),
    minify: true,
    targets,
  });
  const minified = Buffer.from(minBuf).toString('utf8');

  const fullOut = path.join(distDir, out);
  const minOut = path.join(distDir, out.replace(/\.css$/, '.min.css'));

  mkdirSync(path.dirname(fullOut), { recursive: true });
  writeFileSync(fullOut, bundled);
  writeFileSync(minOut, minified);

  console.log(
    `${out}: ${Buffer.byteLength(bundled)} B -> ${out.replace(/\.css$/, '.min.css')}: ${Buffer.byteLength(minified)} B`,
  );
}
