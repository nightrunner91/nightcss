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

// Core (tokens + reset + base) must stay lean.
const core = ['reset.min.css', 'tokens.min.css', 'base.min.css']
  .map((f) => readFileSync(path.join(dist, f)))
  .join('\n');
report('core (reset+tokens+base)', Buffer.byteLength(core), gzipSync(core).length, 8 * 1024);

// Full bundle (core + layout + utilities) has a larger, still-tight budget.
const full = readFileSync(path.join(dist, 'nightcss.min.css'));
report('full (nightcss.min.css)', full.length, gzipSync(full).length, 25 * 1024);

process.exit(failed ? 1 : 0);
