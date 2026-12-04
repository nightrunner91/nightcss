import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkProject, loadConfig, normalizeConfig } from '../src/index.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..', '..', '..');
const bin = path.join(root, 'packages', 'nightcss-check', 'bin', 'nightcss-check.mjs');
const fixtures = path.join(root, 'tests', 'fixtures', 'agent-page');

function run(cwd, args) {
  return spawnSync(process.execPath, [bin, ...args], {
    cwd,
    encoding: 'utf8',
  });
}

let passed = 0;

function check(name, fn) {
  fn();
  passed += 1;
  console.log(`PASS  ${name}`);
}

check('sloppy fixture fails with the seeded violations', () => {
  const result = run(path.join(fixtures, 'sloppy'), ['styles.css', '--html', 'index.html']);
  assert.equal(result.status, 1);
  assert.match(result.stdout, /14 errors, 11 warnings/);

  for (const fragment of [
    'New @layer "components"',
    'Raw colour `#f4f4f2`',
    '`!important` is never needed',
    'Unknown property `widht`. Did you mean `width`?',
    'Magic number `13px`',
    '`padding` is out of order',
    'Component `.card` has visual declarations',
    'Inline style sets `color`',
    '`gap-99` looks like a NightCSS utility',
    '10 utility classes on one element',
    'div elements and 0 semantic landmarks',
    'No <main> landmark',
  ]) {
    assert.ok(result.stdout.includes(fragment), `missing output: ${fragment}`);
  }
});

check('sloppy fixture is valid JSON and reports every rule family', () => {
  const result = run(path.join(fixtures, 'sloppy'), [
    'styles.css',
    '--html',
    'index.html',
    '--json',
  ]);
  assert.equal(result.status, 1);
  const report = JSON.parse(result.stdout);
  assert.equal(report.summary.files.css, 1);
  assert.equal(report.summary.files.html, 1);

  const rules = new Set(report.violations.map((violation) => violation.rule));
  for (const rule of [
    'layer',
    'raw-color',
    'important',
    'unknown-property',
    'magic-number',
    'property-order',
    'component-tokens',
    'inline-style',
    'unknown-utility',
    'utility-density',
    'div-soup',
    'missing-landmark',
  ]) {
    assert.ok(rules.has(rule), `missing rule: ${rule}`);
  }
});

check('clean fixture passes, including --strict', () => {
  for (const args of [
    ['styles.css', '--html', 'index.html'],
    ['styles.css', '--html', 'index.html', '--strict'],
    ['styles.css', '--html', 'index.html', '--json'],
  ]) {
    const result = run(path.join(fixtures, 'clean'), args);
    assert.equal(result.status, 0, result.stdout + result.stderr);

    if (args.includes('--json')) {
      const report = JSON.parse(result.stdout);
      assert.equal(report.summary.errors, 0);
      assert.equal(report.summary.warnings, 0);
    } else {
      assert.match(result.stdout, /No problems found/);
    }
  }
});

check('strict promotes warnings to errors', () => {
  const result = run(path.join(fixtures, 'sloppy'), [
    'styles.css',
    '--html',
    'index.html',
    '--strict',
  ]);
  assert.equal(result.status, 1);
  assert.match(result.stdout, /25 errors, 0 warnings/);
});

check('quiet mode keeps the summary and drops the file list', () => {
  const result = run(path.join(fixtures, 'sloppy'), [
    'styles.css',
    '--html',
    'index.html',
    '--quiet',
  ]);
  assert.equal(result.status, 1);
  assert.match(result.stdout, /14 errors, 11 warnings/);
  assert.ok(!result.stdout.includes('styles.css'));
});

check('help and version work without a project', () => {
  const help = run(root, ['--help']);
  assert.equal(help.status, 0);
  assert.match(help.stdout, /nightcss-check 0\.1\.0/);

  const version = run(root, ['--version']);
  assert.equal(version.status, 0);
  assert.equal(version.stdout.trim(), '0.1.0');
});

check('the shipped API snapshot is complete', () => {
  const api = JSON.parse(
    readFileSync(path.join(root, 'packages', 'nightcss-check', 'api', 'nightcss-api.json'), 'utf8'),
  );
  assert.ok(api.classes.length > 3000);
  assert.ok(api.tokens.length > 100);
  assert.ok(api.classes.includes('stack'));
  assert.ok(api.classes.includes('grid-cols-12'));
  assert.ok(api.tokens.includes('--nc-space-4'));
});

check('the shipped API matches the frozen CSS snapshot', () => {
  const api = JSON.parse(
    readFileSync(path.join(root, 'packages', 'nightcss-check', 'api', 'nightcss-api.json'), 'utf8'),
  );
  const snapshot = JSON.parse(readFileSync(path.join(root, 'tests', 'api-snapshot.json'), 'utf8'));
  assert.deepEqual(api.classes, snapshot.classes);
  assert.deepEqual(api.tokens, snapshot.customProperties);
});

check('config normalisation keeps rule options and defaults', () => {
  const config = normalizeConfig({
    rules: {
      'utility-density': { max: 10 },
      'magic-number': 'off',
    },
  });
  assert.equal(config.rules['utility-density'].max, 10);
  assert.equal(config.rules['utility-density'].severity, 'warn');
  assert.equal(config.rules['magic-number'], 'off');
  assert.equal(config.rules['property-order'], 'warn');
  assert.ok(config.allowedLayers.includes('nightcss.layout'));
});

check('programmatic API checks a project', () => {
  const cwd = path.join(fixtures, 'clean');
  const config = loadConfig({ cwd });
  const result = checkProject({
    cwd,
    config,
    cssPatterns: ['styles.css'],
    htmlPatterns: ['index.html'],
    strict: true,
  });
  assert.equal(result.errors, 0);
  assert.equal(result.warnings, 0);
  assert.equal(result.files.css, 1);
  assert.equal(result.files.html, 1);
});

console.log(`\n${passed} checker tests passed`);
