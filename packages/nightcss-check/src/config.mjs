import { readFileSync } from 'node:fs';
import path from 'node:path';

export const DEFAULT_CONFIG = {
  css: ['src/**/*.css'],
  html: ['dist/**/*.html'],
  tokenFiles: ['src/tokens/**/*.css', 'src/themes/**/*.css'],
  ignore: [],
  allowedLayers: [
    'nightcss.reset',
    'nightcss.tokens',
    'nightcss.base',
    'nightcss.layout',
    'nightcss.utilities',
  ],
  rules: {
    'unknown-property': 'error',
    'invalid-value': 'error',
    'important': 'error',
    'raw-color': 'error',
    'layer': 'error',
    'inline-style': 'error',
    'unknown-utility': 'error',
    'utility-density': { severity: 'warn', max: 6 },
    'div-soup': 'warn',
    'missing-landmark': 'warn',
    'magic-number': 'warn',
    'component-tokens': 'warn',
    'property-order': 'warn',
  },
};

const SEVERITIES = new Set(['error', 'warn', 'off']);

function normalizeSeverity(value, rule) {
  if (typeof value === 'string' && SEVERITIES.has(value)) return value;
  if (value && typeof value === 'object') {
    return normalizeSeverity(value.severity ?? 'warn', rule);
  }
  throw new Error(`Rule "${rule}" has an invalid severity: ${JSON.stringify(value)}`);
}

export function normalizeConfig(input = {}) {
  const merged = {
    ...DEFAULT_CONFIG,
    ...input,
    rules: Object.fromEntries(
      Object.entries(DEFAULT_CONFIG.rules).map(([rule, value]) => [
        rule,
        value && typeof value === 'object' ? { ...value } : value,
      ]),
    ),
  };

  for (const [rule, value] of Object.entries(input.rules ?? {})) {
    const base = DEFAULT_CONFIG.rules[rule];
    if (base === undefined) {
      throw new Error(`Unknown rule "${rule}" in .nightcssrc.json`);
    }
    if (base && typeof base === 'object' && value && typeof value === 'object') {
      merged.rules[rule] = { ...base, ...value, severity: normalizeSeverity(value.severity ?? base.severity, rule) };
    } else {
      merged.rules[rule] = normalizeSeverity(value, rule);
    }
  }

  for (const [rule, value] of Object.entries(merged.rules)) {
    if (value && typeof value === 'object') {
      value.severity = normalizeSeverity(value.severity, rule);
    }
  }

  return merged;
}

export function loadConfig({ cwd, configPath }) {
  const explicit = configPath ? path.resolve(cwd, configPath) : null;
  const discovered = explicit ?? path.join(cwd, '.nightcssrc.json');
  let raw;

  try {
    raw = readFileSync(discovered, 'utf8');
  } catch (error) {
    if (explicit) throw new Error(`Cannot read config ${configPath}: ${error.message}`);
    return normalizeConfig();
  }

  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (error) {
    throw new Error(`Invalid JSON in ${path.relative(cwd, discovered)}: ${error.message}`);
  }

  return normalizeConfig(parsed);
}
