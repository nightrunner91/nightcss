import { readFileSync } from 'node:fs';

const apiUrl = new URL('../api/nightcss-api.json', import.meta.url);

let cached;

/** The NightCSS class and token API shipped with the checker. */
export function loadApi() {
  if (cached) return cached;

  const data = JSON.parse(readFileSync(apiUrl, 'utf8'));
  cached = {
    version: data.version,
    classes: data.classes,
    tokens: data.tokens,
    classSet: new Set(data.classes),
    tokenSet: new Set(data.tokens),
  };
  return cached;
}
