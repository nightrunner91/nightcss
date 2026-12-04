import { copyFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// `llms.txt` lives at the repo root so it ships in the npm package. The docs
// site needs the same file at its public root, so the docs build copies it
// without keeping a second copy in the repository.

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'llms.txt');
const targetDir = path.join(root, 'docs', 'public');
const target = path.join(targetDir, 'llms.txt');

mkdirSync(targetDir, { recursive: true });
copyFileSync(source, target);
console.log(`synced ${path.relative(root, target)}`);
