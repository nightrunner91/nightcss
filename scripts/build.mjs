import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { transform } from 'lightningcss';
import { hasResponsive, renderUtilities, UTILITY_MODULES } from './utilities.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(root, 'src');
const distDir = path.join(root, 'dist');

// Entry (relative to src) → output (relative to dist)
const entries = [
  { file: 'index.css', out: 'nightcss.css' },
  { file: 'full.css', out: 'nightcss.full.css' },
  { file: 'core.css', out: 'core.css' },
  { file: 'reset.css', out: 'reset.css' },
  { file: 'tokens.css', out: 'tokens.css' },
  { file: 'base.css', out: 'base.css' },
  { file: 'layout.css', out: 'layout.css' },
  { file: 'utilities.css', out: 'utilities.css' },
  { file: 'utilities.responsive.css', out: 'utilities.responsive.css' },
  { file: 'utilities.full.css', out: 'utilities.full.css' },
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
// `virtual:*` modules are generated from the utility manifest at build time;
// the source tree stays free of generated files.
const virtualModules = {
  'virtual:utilities': () => renderUtilities({ mode: 'base' }),
  'virtual:utilities-responsive': () => renderUtilities({ mode: 'responsive' }),
};

function resolveImports(filename, seen = new Set()) {
  if (filename.startsWith('virtual:')) {
    const render = virtualModules[filename];
    if (!render) throw new Error(`Unknown virtual module: ${filename}`);
    return render();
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

function minify(filename, bundled) {
  const { code } = transform({
    filename,
    code: Buffer.from(bundled),
    minify: true,
    targets,
  });
  return Buffer.from(code).toString('utf8');
}

function writeBundle(out, bundled) {
  const fullOut = path.join(distDir, out);
  const minified = minify(fullOut, bundled);
  const minOut = path.join(distDir, out.replace(/\.css$/, '.min.css'));

  mkdirSync(path.dirname(fullOut), { recursive: true });
  writeFileSync(fullOut, bundled);
  writeFileSync(minOut, minified);

  console.log(
    `${out}: ${Buffer.byteLength(bundled)} B -> ${out.replace(/\.css$/, '.min.css')}: ${Buffer.byteLength(minified)} B`,
  );
}

for (const { file, out } of entries) {
  writeBundle(out, resolveImports(path.join(srcDir, file)));
}

// One base file per family, plus an optional responsive file. The hand-written
// part comes first so the generated long-form names keep their relative order,
// exactly as they do in the aggregate `utilities.css`.
for (const module of UTILITY_MODULES) {
  const parts = [];

  if (module.hand) {
    parts.push(resolveImports(path.join(srcDir, 'utilities', module.hand)));
  }
  if (module.generator) {
    parts.push(renderUtilities({ names: [module.name], mode: 'base' }));
  }

  writeBundle(`utilities/${module.name}.css`, parts.filter(Boolean).join('\n\n'));

  if (module.generator && hasResponsive(module.name)) {
    writeBundle(
      `utilities/${module.name}/responsive.css`,
      renderUtilities({ names: [module.name], mode: 'responsive' }),
    );
  }
}
