import * as csstree from 'css-tree';
import { scanHtml } from './html.mjs';

const NUMERIC_MAX = {
  p: 24,
  px: 24,
  py: 24,
  pt: 24,
  pr: 24,
  pb: 24,
  pl: 24,
  m: 24,
  mx: 24,
  my: 24,
  mt: 24,
  mr: 24,
  mb: 24,
  ml: 24,
  gap: 24,
  'space-y': 24,
  offset: 12,
  order: 12,
  opacity: 10,
  'grid-cols': 24,
  'col-span': 24,
  w: 100,
  h: 100,
  'min-w': 100,
  'max-w': 100,
  'min-h': 100,
  'max-h': 100,
};

const ENUM_VALUES = {
  d: new Set(['block', 'inline', 'inline-block', 'flex', 'inline-flex', 'table', 'table-cell', 'table-row', 'none']),
  display: new Set(['block', 'inline', 'inline-block', 'flex', 'inline-flex', 'table', 'table-cell', 'table-row', 'none']),
  flex: new Set(['row', 'row-reverse', 'column', 'column-reverse', 'wrap', 'nowrap', 'wrap-reverse', 'grow', 'shrink', 'grow-0', 'shrink-0']),
  items: new Set(['start', 'end', 'center', 'baseline', 'stretch']),
  'justify-content': new Set(['start', 'end', 'center', 'between', 'around', 'evenly']),
  'align-content': new Set(['start', 'end', 'center', 'between', 'around', 'evenly', 'baseline', 'stretch']),
  'align-items': new Set(['start', 'end', 'center', 'baseline', 'stretch']),
  'align-self': new Set(['start', 'end', 'center', 'baseline', 'stretch', 'auto']),
  position: new Set(['relative', 'absolute', 'static', 'fixed', 'sticky']),
  overflow: new Set(['auto', 'hidden', 'clip', 'visible', 'scroll']),
  'white-space': new Set(['normal', 'nowrap', 'pre', 'pre-line', 'pre-wrap']),
  'word-break': new Set(['normal', 'break-all', 'keep-all', 'break-word']),
  rounded: new Set(['none', 'sm', 'md', 'lg', 'xl', 'full']),
  cursor: new Set(['auto', 'default', 'pointer', 'wait', 'text', 'move', 'help', 'not-allowed', 'none']),
};

const TEXT_SIZE = /^(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|8xl|9xl)$/;

const ALL_FAMILIES = [
  ...Object.keys(NUMERIC_MAX),
  ...Object.keys(ENUM_VALUES),
  'text',
  'bg',
  'clr',
  'fill',
  'border',
  'radius',
  'shadow',
  'z',
].sort((a, b) => b.length - a.length);

function splitClass(className) {
  for (const family of ALL_FAMILIES) {
    const prefix = `${family}-`;
    if (!className.startsWith(prefix)) continue;

    let rest = className.slice(prefix.length);
    let breakpoint = null;
    const match = rest.match(/^(sm|md|lg|xl|2xl)-(.+)$/);
    if (match) {
      breakpoint = match[1];
      rest = match[2];
    }

    return { family, breakpoint, value: rest };
  }

  return null;
}

function isNightcssShaped(className) {
  const split = splitClass(className);
  if (!split) return false;
  const { family, value } = split;

  if (NUMERIC_MAX[family] !== undefined) {
    if (!/^\d+$/.test(value)) return false;
    return Number(value) > NUMERIC_MAX[family];
  }

  if (family === 'text') {
    return TEXT_SIZE.test(value) && !value.match(/^(xs|sm|base|lg|xl|2xl|3xl|4xl)$/);
  }

  if (family === 'rounded') {
    return /^(2xl|3xl|4xl|5xl|6xl)$/.test(value);
  }

  if (family === 'shadow') {
    const level = value.match(/^level-(\d+)$/);
    return level ? Number(level[1]) > 5 : false;
  }

  if (family === 'z') {
    const z = value.match(/^(plus|minus)-(\d+)$/);
    return z ? Number(z[2]) > 12 : false;
  }

  if (family === 'border') {
    return /^\d+$/.test(value) && Number(value) > 4;
  }

  if (family === 'bg' || family === 'clr' || family === 'fill') {
    const shade = value.match(/-(dark|light)-(\d+)$/);
    return shade ? Number(shade[2]) > 5 : false;
  }

  if (ENUM_VALUES[family]) {
    if (!split.breakpoint) return false;
    if (ENUM_VALUES[family].has(value)) return false;
    // Only flag closed vocabularies with a NightCSS breakpoint infix. A bare
    // `display-current` or `items-card` is more likely a project class.
    return /^[a-z]+$/.test(value) && value.length <= 24;
  }

  return false;
}

function inlineStyleViolations(element, report) {
  const style = element.style?.trim();
  if (!style) return;

  let ast;
  try {
    ast = csstree.parse(`a { ${style} }`, { positions: false });
  } catch {
    report(element, 'inline-style', 'Inline style could not be parsed.');
    return;
  }

  csstree.walk(ast, {
    visit: 'Declaration',
    enter(node) {
      if (node.property.startsWith('--')) return;
      report(
        element,
        'inline-style',
        `Inline style sets \`${node.property}\`. Use a class; inline styles are only for --* knobs.`,
      );
    },
  });
}

/**
 * Check one HTML source.
 * @returns {Array<{line:number,column:number,rule:string,message:string}>}
 */
export function checkHtml({ source, config, api }) {
  const elements = scanHtml(source);
  const violations = [];

  const report = (element, rule, message) => {
    violations.push({
      line: element?.line ?? 1,
      column: element?.column ?? 1,
      rule,
      message,
    });
  };

  const density = config.rules['utility-density'];
  const densityMax = typeof density === 'object' ? density.max ?? 6 : 6;
  let hasMain = false;
  let isRedirect = false;
  let divCount = 0;
  let semanticCount = 0;
  const semanticTags = new Set(['header', 'nav', 'main', 'section', 'article', 'aside', 'footer']);

  for (const element of elements) {
    if (element.tag === 'main') hasMain = true;
    if (element.tag === 'div') divCount += 1;
    if (semanticTags.has(element.tag)) semanticCount += 1;
    if (
      element.tag === 'meta' &&
      (element.attrs['http-equiv'] ?? '').toLowerCase() === 'refresh'
    ) {
      isRedirect = true;
    }

    if (element.style) inlineStyleViolations(element, report);

    if (element.classes.length > 0) {
      let utilities = 0;

      for (const className of element.classes) {
        if (api.classSet.has(className)) {
          utilities += 1;
          continue;
        }

        if (isNightcssShaped(className)) {
          report(
            element,
            'unknown-utility',
            `\`${className}\` looks like a NightCSS utility but is not in the API.`,
          );
        }
      }

      if (utilities > densityMax) {
        report(
          element,
          'utility-density',
          `${utilities} utility classes on one element (max ${densityMax}). Promote the pattern to a semantic class.`,
        );
      }
    }
  }

  if ((divCount >= 6 && semanticCount === 0) || (divCount >= 12 && semanticCount <= 1)) {
    report(
      null,
      'div-soup',
      `${divCount} div elements and ${semanticCount} semantic landmarks. Use header, nav, main, section, article, and footer.`,
    );
  }

  if (!hasMain && source.trim() && !isRedirect) {
    report(null, 'missing-landmark', 'No <main> landmark found. Every page needs one.');
  }

  return violations;
}
