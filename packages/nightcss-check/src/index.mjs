import { readFileSync } from 'node:fs';
import path from 'node:path';
import { loadApi } from './api.mjs';
import { checkCss } from './css.mjs';
import { checkHtml } from './html-rules.mjs';
import { expandFiles, matchesAny, relativeTo } from './files.mjs';

export { loadConfig, normalizeConfig } from './config.mjs';

function severityFor(rule, config, strict) {
  const setting = config.rules[rule];
  let severity;

  if (setting === undefined) {
    severity = rule === 'parse-error' ? 'error' : 'off';
  } else if (typeof setting === 'string') {
    severity = setting;
  } else {
    severity = setting.severity ?? 'warn';
  }

  if (strict && severity === 'warn') return 'error';
  return severity;
}

/**
 * Run the checker over a project.
 *
 * @param {object} options
 * @param {string} [options.cwd]
 * @param {object} options.config  A normalized config.
 * @param {string[]} [options.cssPatterns]
 * @param {string[]} [options.htmlPatterns]
 * @param {boolean} [options.strict]
 */
export function checkProject({
  cwd = process.cwd(),
  config,
  cssPatterns = config.css,
  htmlPatterns = config.html,
  strict = false,
}) {
  const api = loadApi();

  const cssFiles = expandFiles({
    cwd,
    patterns: cssPatterns,
    extension: '.css',
    ignore: config.ignore,
  });
  const htmlFiles = expandFiles({
    cwd,
    patterns: htmlPatterns,
    extension: '.html',
    ignore: config.ignore,
  });

  const violations = [];

  for (const file of cssFiles) {
    const relative = relativeTo(cwd, file);
    const source = readFileSync(file, 'utf8');
    const tokenFile = matchesAny(relative, config.tokenFiles);

    for (const violation of checkCss({
      source,
      filename: relative,
      config,
      api,
      tokenFile,
    })) {
      violations.push({ ...violation, file: relative });
    }
  }

  for (const file of htmlFiles) {
    const relative = relativeTo(cwd, file);
    const source = readFileSync(file, 'utf8');

    for (const violation of checkHtml({ source, config, api })) {
      violations.push({ ...violation, file: relative });
    }
  }

  const filtered = [];

  for (const violation of violations) {
    const severity = severityFor(violation.rule, config, strict);
    if (severity === 'off') continue;
    filtered.push({ ...violation, severity });
  }

  filtered.sort(
    (a, b) =>
      a.file.localeCompare(b.file) ||
      a.line - b.line ||
      a.column - b.column ||
      a.rule.localeCompare(b.rule),
  );

  const errors = filtered.filter((violation) => violation.severity === 'error').length;
  const warnings = filtered.filter((violation) => violation.severity === 'warn').length;

  return {
    cwd: path.resolve(cwd),
    strict,
    files: { css: cssFiles.length, html: htmlFiles.length },
    violations: filtered,
    errors,
    warnings,
  };
}
