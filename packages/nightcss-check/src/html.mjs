const VOID_ELEMENTS = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'param',
  'source',
  'track',
  'wbr',
]);

const RAW_TEXT_ELEMENTS = new Set(['script', 'style', 'textarea', 'title']);

const CLOSES_PARAGRAPH = new Set([
  'address',
  'article',
  'aside',
  'blockquote',
  'details',
  'div',
  'dl',
  'fieldset',
  'figcaption',
  'figure',
  'footer',
  'form',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'header',
  'hr',
  'main',
  'nav',
  'ol',
  'p',
  'pre',
  'section',
  'table',
  'ul',
]);

function buildLineIndex(source) {
  const starts = [0];
  for (let i = 0; i < source.length; i += 1) {
    if (source[i] === '\n') starts.push(i + 1);
  }
  return starts;
}

function positionAt(starts, offset) {
  let low = 0;
  let high = starts.length - 1;

  while (low <= high) {
    const middle = (low + high) >> 1;
    if (starts[middle] <= offset) low = middle + 1;
    else high = middle - 1;
  }

  const lineIndex = Math.max(0, high);
  return {
    line: lineIndex + 1,
    column: offset - starts[lineIndex] + 1,
  };
}

function findTagEnd(source, start) {
  let quote = null;

  for (let i = start; i < source.length; i += 1) {
    const char = source[i];
    if (quote) {
      if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
      continue;
    }
    if (char === '>') return i;
  }

  return -1;
}

function parseTag(raw) {
  let i = 0;
  while (i < raw.length && /\s/.test(raw[i])) i += 1;

  let tag = '';
  while (i < raw.length && !/[\s/>]/.test(raw[i])) {
    tag += raw[i];
    i += 1;
  }

  const attrs = {};
  let selfClosing = false;

  while (i < raw.length) {
    while (i < raw.length && /\s/.test(raw[i])) i += 1;

    if (raw[i] === '/') {
      selfClosing = true;
      i += 1;
      continue;
    }

    if (i >= raw.length) break;

    let name = '';
    while (i < raw.length && !/[\s=/>]/.test(raw[i])) {
      name += raw[i];
      i += 1;
    }

    if (!name) {
      i += 1;
      continue;
    }

    while (i < raw.length && /\s/.test(raw[i])) i += 1;

    let value = '';
    if (raw[i] === '=') {
      i += 1;
      while (i < raw.length && /\s/.test(raw[i])) i += 1;

      const quote = raw[i];
      if (quote === '"' || quote === "'") {
        i += 1;
        const start = i;
        while (i < raw.length && raw[i] !== quote) i += 1;
        value = raw.slice(start, i);
        if (raw[i] === quote) i += 1;
      } else {
        const start = i;
        while (i < raw.length && !/[\s>]/.test(raw[i])) i += 1;
        value = raw.slice(start, i);
      }
    }

    attrs[name.toLowerCase()] = value;
  }

  return { tag: tag.toLowerCase(), attrs, selfClosing };
}

/**
 * A small, dependency-free HTML scanner. It is not a DOM: it records elements,
 * attributes and parent links, which is all the checker needs.
 */
export function scanHtml(source) {
  const lower = source.toLowerCase();
  const starts = buildLineIndex(source);
  const elements = [];
  const stack = [];
  let i = 0;

  while (i < source.length) {
    const lt = source.indexOf('<', i);
    if (lt === -1) break;

    if (source.startsWith('<!--', lt)) {
      const end = source.indexOf('-->', lt + 4);
      i = end === -1 ? source.length : end + 3;
      continue;
    }

    if (source.startsWith('<!', lt) || source.startsWith('<?', lt)) {
      const end = source.indexOf('>', lt + 2);
      i = end === -1 ? source.length : end + 1;
      continue;
    }

    if (source.startsWith('</', lt)) {
      const end = findTagEnd(source, lt + 2);
      if (end === -1) break;
      const name = source.slice(lt + 2, end).trim().split(/\s/)[0].toLowerCase();

      for (let index = stack.length - 1; index >= 0; index -= 1) {
        if (stack[index].tag === name) {
          stack.length = index;
          break;
        }
      }

      i = end + 1;
      continue;
    }

    const end = findTagEnd(source, lt + 1);
    if (end === -1) break;

    const { tag, attrs, selfClosing } = parseTag(source.slice(lt + 1, end));
    if (!tag) {
      i = end + 1;
      continue;
    }

    if (CLOSES_PARAGRAPH.has(tag) && stack[stack.length - 1]?.tag === 'p') {
      stack.pop();
    }

    if (tag === 'li' && stack[stack.length - 1]?.tag === 'li') stack.pop();
    if ((tag === 'td' || tag === 'th') && ['td', 'th'].includes(stack[stack.length - 1]?.tag)) {
      stack.pop();
    }
    if (tag === 'tr' && stack[stack.length - 1]?.tag === 'tr') stack.pop();
    if (tag === 'option' && stack[stack.length - 1]?.tag === 'option') stack.pop();

    const parent = stack[stack.length - 1] ?? null;
    const classes = (attrs.class ?? '').split(/\s+/).filter(Boolean);
    const element = {
      tag,
      attrs,
      classes,
      id: attrs.id,
      role: attrs.role,
      style: attrs.style,
      parent,
      ...positionAt(starts, lt),
    };

    elements.push(element);

    if (!selfClosing && !VOID_ELEMENTS.has(tag)) {
      stack.push(element);
      if (RAW_TEXT_ELEMENTS.has(tag)) {
        const close = lower.indexOf(`</${tag}`, end + 1);
        i = close === -1 ? source.length : close;
        continue;
      }
    }

    i = end + 1;
  }

  return elements;
}
