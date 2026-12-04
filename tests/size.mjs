import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

let failed = false;

function report(label, raw, gzip, budget) {
  const ok = gzip <= budget;
  console.log(
    `${ok ? 'PASS' : 'FAIL'}  ${label}: ${raw} B raw / ${gzip} B gzip (budget ${budget} B gzip)`,
  );
  if (!ok) failed = true;
}

function measure(label, files, budget) {
  const content = files.map((f) => readFileSync(path.join(dist, f))).join('\n');
  report(label, Buffer.byteLength(content), gzipSync(content).length, budget);
}

// Core (tokens + reset + base) must stay lean.
measure('core (reset+tokens+base)', ['reset.min.css', 'tokens.min.css', 'base.min.css'], 8 * 1024);

// Utilities split: the base bundle is the lean default, the responsive bundle
// is optional, and the full bundle keeps the pre-split surface available.
measure('utilities base', ['utilities.min.css'], 11 * 1024);
measure('utilities responsive', ['utilities.responsive.min.css'], 10 * 1024);

// Lean default (core + layout + base utilities) and the full one-import bundle.
measure('lean (nightcss.min.css)', ['nightcss.min.css'], 16 * 1024);
measure('full (nightcss.full.min.css)', ['nightcss.full.min.css'], 25 * 1024);

process.exit(failed ? 1 : 0);
