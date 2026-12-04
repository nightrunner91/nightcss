import { readFileSync } from 'node:fs';
import { loadConfig } from './config.mjs';
import { checkProject } from './index.mjs';
import { formatHuman, formatJson } from './report.mjs';

const packageJson = JSON.parse(
  readFileSync(new URL('../package.json', import.meta.url), 'utf8'),
);

const HELP = `nightcss-check ${packageJson.version}

Validate NightCSS output in CSS and built HTML.

Usage:
  nightcss-check [css paths or globs...] [options]

Options:
  --html <path>       HTML file, directory, or glob to check (repeatable).
  --config <path>     Config file. Defaults to .nightcssrc.json.
  --strict            Treat warnings as errors.
  --json              Machine-readable output.
  --quiet             Summary only.
  -h, --help          Show this help.
  -v, --version       Show the version.

Defaults:
  CSS   src/**/*.css
  HTML  dist/**/*.html

Examples:
  nightcss-check
  nightcss-check --strict
  nightcss-check src/styles/card.css --html dist/index.html
  nightcss-check --json
`;

function parseArgs(argv) {
  const options = {
    css: [],
    html: [],
    configPath: null,
    strict: false,
    json: false,
    quiet: false,
    help: false,
    version: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];

    if (arg === '--') {
      options.css.push(...argv.slice(i + 1));
      break;
    }

    if (arg === '--html') {
      const value = argv[i + 1];
      if (!value) throw new Error('--html needs a path or glob');
      options.html.push(value);
      i += 1;
      continue;
    }

    if (arg === '--config') {
      const value = argv[i + 1];
      if (!value) throw new Error('--config needs a path');
      options.configPath = value;
      i += 1;
      continue;
    }

    if (arg === '--strict') {
      options.strict = true;
      continue;
    }

    if (arg === '--json') {
      options.json = true;
      continue;
    }

    if (arg === '--quiet') {
      options.quiet = true;
      continue;
    }

    if (arg === '--help' || arg === '-h') {
      options.help = true;
      continue;
    }

    if (arg === '--version' || arg === '-v') {
      options.version = true;
      continue;
    }

    if (arg.startsWith('-')) {
      throw new Error(`Unknown option: ${arg}`);
    }

    options.css.push(arg);
  }

  return options;
}

export function run(argv = process.argv.slice(2)) {
  let options;

  try {
    options = parseArgs(argv);
  } catch (error) {
    process.stderr.write(`nightcss-check: ${error.message}\n\n${HELP}`);
    return 2;
  }

  if (options.help) {
    process.stdout.write(HELP);
    return 0;
  }

  if (options.version) {
    process.stdout.write(`${packageJson.version}\n`);
    return 0;
  }

  let config;

  try {
    config = loadConfig({ cwd: process.cwd(), configPath: options.configPath });
  } catch (error) {
    process.stderr.write(`nightcss-check: ${error.message}\n`);
    return 2;
  }

  const result = checkProject({
    cwd: process.cwd(),
    config,
    cssPatterns: options.css.length > 0 ? options.css : config.css,
    htmlPatterns: options.html.length > 0 ? options.html : config.html,
    strict: options.strict,
  });

  const output = options.json
    ? formatJson(result, { version: packageJson.version })
    : formatHuman(result, { version: packageJson.version, quiet: options.quiet });

  process.stdout.write(output);
  return result.errors > 0 ? 1 : 0;
}
