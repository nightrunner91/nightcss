import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

const budgets = {
  // Core (tokens + reset + base + themes) must stay lean.
  'nightcss.min.css': 8 * 1024,
};

let failed = false;

for (const [file, budget] of Object.entries(budgets)) {
  const raw = readFileSync(path.join(dist, file)).length;
  const gzip = gzipSync(readFileSync(path.join(dist, file))).length;
  const ok = gzip <= budget;
  console.log(
    `${ok ? 'PASS' : 'FAIL'}  ${file}: ${raw} B raw / ${gzip} B gzip (budget ${budget} B gzip)`,
  );
  if (!ok) failed = true;
}

process.exit(failed ? 1 : 0);
