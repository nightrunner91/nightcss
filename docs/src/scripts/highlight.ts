/* A pocket-sized syntax highlighter for the two code samples on the landing
 * page: the live :root block and the source tree. It is not a general parser —
 * the samples are short and the grammar here is deliberately narrow — but it
 * runs both at build time (first paint, no JS) and in the browser (the token
 * block is rewritten while the sliders move).
 *
 * Every value is escaped before it is wrapped, so the output is safe to hand
 * to innerHTML and set:html. The palette lives in landing.css under --tok-*. */

const escapeHtml = (value: string) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const span = (kind: string, text: string) =>
  `<span class="tok-${kind}">${escapeHtml(text)}</span>`;

/* CSS: selectors, custom properties, declarations and their values. The scan
 * walks the source left to right; comments and whitespace pass through first,
 * then the outermost selector is taken up to its brace, then every declaration
 * inside a block is split into property, punctuation, function, number and
 * identifier tokens. */
export function highlightCss(source: string): string {
  let html = '';
  let pos = 0;
  let depth = 0;

  while (pos < source.length) {
    const rest = source.slice(pos);
    let match: RegExpExecArray | null;

    if ((match = /^\s+/.exec(rest))) {
      html += match[0];
      pos += match[0].length;
      continue;
    }

    if ((match = /^\/\*[\s\S]*?(?:\*\/|$)/.exec(rest))) {
      html += span('comment', match[0]);
      pos += match[0].length;
      continue;
    }

    if (depth === 0) {
      const open = source.indexOf('{', pos);
      if (open === -1) {
        html += span('selector', source.slice(pos));
        break;
      }
      const selector = source.slice(pos, open);
      html += selector.trim() ? span('selector', selector) : selector;
      html += span('punct', '{');
      pos = open + 1;
      depth = 1;
      continue;
    }

    if (rest[0] === '}') {
      html += span('punct', '}');
      pos += 1;
      depth -= 1;
      continue;
    }

    if (rest[0] === '{') {
      html += span('punct', '{');
      pos += 1;
      depth += 1;
      continue;
    }

    if ((match = /^[{}();:,]/.exec(rest))) {
      html += span('punct', match[0]);
      pos += match[0].length;
      continue;
    }

    if ((match = /^--[\w-]+/.exec(rest))) {
      html += span('var', match[0]);
      pos += match[0].length;
      continue;
    }

    if ((match = /^[a-zA-Z-][\w-]*(?=\s*:)/.exec(rest))) {
      html += span('prop', match[0]);
      pos += match[0].length;
      continue;
    }

    if ((match = /^-?(?:\d*\.)?\d+(?:%|[a-zA-Z]+)?/.exec(rest))) {
      html += span('num', match[0]);
      pos += match[0].length;
      continue;
    }

    if ((match = /^[a-zA-Z_-][\w-]*(?=\()/.exec(rest))) {
      html += span('func', match[0]);
      pos += match[0].length;
      continue;
    }

    if ((match = /^[a-zA-Z_-][\w-]*/.exec(rest))) {
      html += span('ident', match[0]);
      pos += match[0].length;
      continue;
    }

    /* Anything the grammar does not know is kept verbatim, one character at a
       time, so the code never loses a symbol. */
    html += escapeHtml(rest[0]);
    pos += 1;
  }

  return html;
}

/* The source tree: guides, folder and file names, extensions, and the size
 * notes that trail a folder. */
export function highlightTree(source: string): string {
  return source
    .split('\n')
    .map((line) => {
      const parts = /^([\s│├└─]*)(.*)$/.exec(line);
      const guide = parts?.[1] ?? '';
      const rest = parts?.[2] ?? '';

      let html = guide ? span('guide', guide) : '';

      const trail = /^(\S+)(\s+)(.*)$/.exec(rest);
      const name = trail ? trail[1] : rest;
      const gap = trail ? trail[2] : '';
      const note = trail ? trail[3] : '';

      if (name.endsWith('/')) {
        html += span('dir', name);
      } else {
        const dot = name.lastIndexOf('.');
        html +=
          dot > 0
            ? span('file', name.slice(0, dot)) + span('ext', name.slice(dot))
            : span('file', name);
      }

      if (gap) html += gap;
      if (note) html += span('comment', note);

      return html;
    })
    .join('\n');
}
