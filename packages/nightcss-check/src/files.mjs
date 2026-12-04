import { readdirSync, statSync } from 'node:fs';
import path from 'node:path';

const ALWAYS_IGNORED = ['node_modules', '.git', '.astro', 'coverage', 'playwright-report'];

export function toPosix(value) {
  return value.split(path.sep).join('/');
}

export function globToRegExp(glob) {
  const normalized = glob.replace(/\\/g, '/').replace(/^\.\//, '');
  let source = '';

  for (let i = 0; i < normalized.length; i += 1) {
    const char = normalized[i];

    if (char === '*') {
      if (normalized[i + 1] === '*') {
        i += 1;
        if (normalized[i + 1] === '/') {
          i += 1;
          source += '(?:.*/)?';
        } else {
          source += '.*';
        }
      } else {
        source += '[^/]*';
      }
      continue;
    }

    if (char === '?') {
      source += '[^/]';
      continue;
    }

    if ('\\^$+.|()[]{}'.includes(char)) {
      source += `\\${char}`;
      continue;
    }

    source += char;
  }

  return new RegExp(`^${source}$`);
}

export function matchesAny(relativePath, patterns = []) {
  const value = toPosix(relativePath).replace(/^\.\//, '');
  return patterns.some((pattern) => globToRegExp(pattern).test(value));
}

function isIgnored(relativePath, ignore) {
  const parts = toPosix(relativePath).split('/');
  if (parts.some((part) => ALWAYS_IGNORED.includes(part))) return true;
  return matchesAny(relativePath, ignore);
}

function walk(directory, files) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (ALWAYS_IGNORED.includes(entry.name)) continue;
      walk(absolute, files);
    } else if (entry.isFile()) {
      files.push(absolute);
    }
  }
}

/**
 * Resolve files, directories and glob patterns to absolute file paths.
 * Directories are searched recursively for the requested extension.
 */
export function expandFiles({ cwd, patterns = [], extension, ignore = [] }) {
  const found = new Set();

  for (const pattern of patterns) {
    const absolute = path.resolve(cwd, pattern);
    let stat;

    try {
      stat = statSync(absolute);
    } catch {
      stat = null;
    }

    if (stat?.isFile()) {
      found.add(absolute);
      continue;
    }

    if (stat?.isDirectory()) {
      const files = [];
      walk(absolute, files);
      for (const file of files) {
        if (!extension || file.endsWith(extension)) found.add(file);
      }
      continue;
    }

    if (!/[?*[\]{}]/.test(pattern)) continue;

    const normalized = pattern.replace(/\\/g, '/');
    const firstGlob = normalized.search(/[?*[\]{}]/);
    const prefix = normalized.slice(0, firstGlob);
    const base = path.resolve(cwd, prefix.includes('/') ? prefix.slice(0, prefix.lastIndexOf('/')) : '.');
    const files = [];

    try {
      if (statSync(base).isDirectory()) walk(base, files);
    } catch {
      continue;
    }

    const matcher = globToRegExp(pattern);
    for (const file of files) {
      const relative = toPosix(path.relative(cwd, file));
      if (matcher.test(relative)) found.add(file);
    }
  }

  return [...found]
    .filter((file) => {
      const relative = toPosix(path.relative(cwd, file));
      return !isIgnored(relative, ignore);
    })
    .sort();
}

export function relativeTo(cwd, file) {
  const relative = path.relative(cwd, file);
  return relative.startsWith('..') ? file : toPosix(relative);
}
