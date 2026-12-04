import * as csstree from 'css-tree';

const COLOR_FUNCTIONS = new Set([
  'rgb',
  'rgba',
  'hsl',
  'hsla',
  'hwb',
  'lab',
  'lch',
  'oklab',
  'oklch',
  'device-cmyk',
  'color',
]);

// CSS named colours. `transparent`, `currentcolor`, and the CSS-wide keywords
// are handled separately because they are legitimate in component CSS.
const COLOR_KEYWORDS = new Set(
  `aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue
  blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk
  crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki
  darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen
  darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue
  dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite
  gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki
  lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan
  lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen
  lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen
  magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen
  mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream
  mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid
  palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum
  powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown
  seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen
  steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow
  yellowgreen`
    .split(/\s+/)
    .filter(Boolean),
);

const ALLOWED_COLOR_KEYWORDS = new Set([
  'transparent',
  'currentcolor',
  'inherit',
  'initial',
  'unset',
  'revert',
  'revert-layer',
  'none',
  'canvas',
  'canvastext',
  'linktext',
  'visitedtext',
  'activetext',
  'buttonface',
  'buttontext',
  'buttonborder',
  'field',
  'fieldtext',
  'highlight',
  'highlighttext',
  'selecteditem',
  'selecteditemtext',
  'mark',
  'marktext',
  'graytext',
  'accentcolor',
  'accentcolortext',
]);

const COLOR_PROPERTY =
  /^(color|background|background-color|background-image|border|border-color|border-top|border-right|border-bottom|border-left|border-block|border-inline|border-radius|outline|outline-color|box-shadow|text-shadow|text-decoration-color|fill|stroke|caret-color|accent-color|column-rule|column-rule-color|stop-color|flood-color|lighting-color)$/;

const MAGIC_PROPERTY =
  /^(margin|margin-top|margin-right|margin-bottom|margin-left|margin-block|margin-inline|padding|padding-top|padding-right|padding-bottom|padding-left|padding-block|padding-inline|gap|row-gap|column-gap|width|height|min-width|min-height|max-width|max-height|inline-size|block-size|font-size|line-height|border-radius|top|right|bottom|left|inset|inset-inline|inset-block)$/;

const ALLOWED_PX = new Set([0, 1, 2, 3, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128]);

// At-rules whose blocks contain descriptors, not normal declarations. Their
// names do not follow the seven property groups and several are intentionally
// absent from the CSS property table.
const DESCRIPTOR_ATRULES = new Set([
  'property',
  'font-face',
  'font-feature-values',
  'font-palette-values',
  'page',
  'counter-style',
  'color-profile',
  'position-try',
  'view-transition',
]);

const ORDER = new Map();

function addOrder(group, names) {
  names.forEach((name, index) => ORDER.set(name, { group, index }));
}

addOrder(1, ['position', 'top', 'right', 'bottom', 'left', 'float', 'z-index', 'inset']);
addOrder(2, [
  'display',
  'flex-direction',
  'flex-flow',
  'flex-wrap',
  'flex-grow',
  'flex-shrink',
  'flex-basis',
  'flex',
  'grid-template-columns',
  'grid-template-rows',
  'grid-template-areas',
  'grid-auto-flow',
  'grid-auto-columns',
  'grid-auto-rows',
  'grid-column',
  'grid-column-start',
  'grid-column-end',
  'grid-row',
  'grid-row-start',
  'grid-row-end',
  'gap',
  'row-gap',
  'column-gap',
  'justify-content',
  'justify-items',
  'justify-self',
  'align-content',
  'align-items',
  'align-self',
  'place-content',
  'place-items',
  'place-self',
  'order',
]);
addOrder(3, [
  'width',
  'max-width',
  'min-width',
  'inline-size',
  'max-inline-size',
  'min-inline-size',
  'height',
  'max-height',
  'min-height',
  'block-size',
  'max-block-size',
  'min-block-size',
  'margin',
  'margin-top',
  'margin-right',
  'margin-bottom',
  'margin-left',
  'margin-block',
  'margin-block-start',
  'margin-block-end',
  'margin-inline',
  'margin-inline-start',
  'margin-inline-end',
  'padding',
  'padding-top',
  'padding-right',
  'padding-bottom',
  'padding-left',
  'padding-block',
  'padding-block-start',
  'padding-block-end',
  'padding-inline',
  'padding-inline-start',
  'padding-inline-end',
]);
addOrder(5, [
  'background',
  'background-color',
  'background-image',
  'background-position',
  'background-repeat',
  'background-size',
  'background-attachment',
  'background-clip',
  'background-origin',
  'background-blend-mode',
  'opacity',
  'box-shadow',
  'object-fit',
  'object-position',
  'mix-blend-mode',
  'filter',
  'backdrop-filter',
]);
addOrder(6, [
  'color',
  'font',
  'font-size',
  'line-height',
  'letter-spacing',
  'font-style',
  'font-family',
  'font-weight',
  'font-variant',
  'text-decoration',
  'text-transform',
  'text-shadow',
  'text-align',
  'white-space',
  'word-break',
  'overflow-wrap',
  'text-wrap',
  'text-overflow',
  'text-indent',
  'text-underline-offset',
  'font-feature-settings',
  'font-variation-settings',
  'text-rendering',
  'font-synthesis',
  'hyphens',
  'direction',
  'unicode-bidi',
]);
addOrder(7, ['cursor', 'transition', 'transform', 'animation', 'will-change']);

function orderOf(property) {
  if (property.startsWith('--')) return { group: 0, index: 0 };
  if (property === 'border') return { group: 4, index: 0 };
  if (/^border-(width|style|color)$/.test(property)) return { group: 4, index: 1 };
  if (property.startsWith('border-radius')) return { group: 4, index: 10 };
  if (property.startsWith('border-')) {
    const side = property.match(/^border-(top|right|bottom|left|block|inline)/)?.[1];
    const sideIndex = { top: 2, right: 3, bottom: 4, left: 5, block: 6, inline: 7 }[side] ?? 8;
    return { group: 4, index: sideIndex };
  }
  if (property === 'outline' || property.startsWith('outline-')) return { group: 4, index: 9 };
  if (property === 'overflow' || property.startsWith('overflow-')) return { group: 4, index: 11 };
  return ORDER.get(property) ?? null;
}

function isColorProperty(property) {
  if (property.startsWith('--')) return true;
  return COLOR_PROPERTY.test(property);
}

function collectColorNodes(value) {
  const nodes = [];

  csstree.walk(value, {
    enter(node) {
      if (node.type === 'Hash') {
        nodes.push(node);
        return;
      }

      if (node.type === 'Function') {
        const name = node.name.toLowerCase();
        if (COLOR_FUNCTIONS.has(name)) nodes.push(node);
        return;
      }

      if (node.type === 'Identifier') {
        const name = node.name.toLowerCase();
        if (COLOR_KEYWORDS.has(name) && !ALLOWED_COLOR_KEYWORDS.has(name)) nodes.push(node);
      }
    },
  });

  return nodes;
}

function generate(node) {
  try {
    return csstree.generate(node);
  } catch {
    return '';
  }
}

function levenshtein(a, b) {
  const previous = Array.from({ length: b.length + 1 }, (_, i) => i);

  for (let i = 1; i <= a.length; i += 1) {
    let last = previous[0];
    previous[0] = i;

    for (let j = 1; j <= b.length; j += 1) {
      const saved = previous[j];
      previous[j] = Math.min(
        previous[j] + 1,
        previous[j - 1] + 1,
        last + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
      last = saved;
    }
  }

  return previous[b.length];
}

const KNOWN_PROPERTIES = Object.keys(csstree.lexer.properties).filter(
  (property) => !property.startsWith('--') && !property.startsWith('-'),
);

function commonPrefixLength(a, b) {
  const limit = Math.min(a.length, b.length);
  let index = 0;
  while (index < limit && a[index] === b[index]) index += 1;
  return index;
}

function suggestProperty(property) {
  let best = null;
  let bestScore = { distance: 3, prefix: 0 };

  for (const candidate of KNOWN_PROPERTIES) {
    if (Math.abs(candidate.length - property.length) > 2) continue;
    const distance = levenshtein(property, candidate);
    const prefix = commonPrefixLength(property, candidate);

    if (
      distance < bestScore.distance ||
      (distance === bestScore.distance && prefix > bestScore.prefix)
    ) {
      best = candidate;
      bestScore = { distance, prefix };
    }
  }

  return bestScore.distance <= 2 ? best : null;
}

function isVisualProperty(property) {
  return (
    isColorProperty(property) ||
    property.startsWith('font') ||
    property.startsWith('padding') ||
    property.startsWith('margin') ||
    property === 'gap' ||
    property === 'border-radius'
  );
}

/**
 * Check one CSS source.
 * @returns {Array<{line:number,column:number,rule:string,message:string}>}
 */
export function checkCss({ source, filename, config, api, tokenFile = false }) {
  const violations = [];
  const report = (node, rule, message) => {
    violations.push({
      line: node?.loc?.start?.line ?? 1,
      column: node?.loc?.start?.column ?? 1,
      rule,
      message,
    });
  };

  let ast;
  try {
    ast = csstree.parse(source, {
      positions: true,
      filename,
      parseCustomProperty: true,
    });
  } catch (error) {
    return [
      {
        line: error.line ?? 1,
        column: error.column ?? 1,
        rule: 'parse-error',
        message: `Could not parse CSS: ${error.message}`,
      },
    ];
  }

  const allowedLayers = new Set(config.allowedLayers ?? []);
  const descriptorDeclarations = new Set();

  csstree.walk(ast, {
    visit: 'Atrule',
    enter(node) {
      if (!DESCRIPTOR_ATRULES.has(node.name.toLowerCase())) return;

      for (const child of node.block?.children ?? []) {
        if (child.type === 'Declaration') descriptorDeclarations.add(child);
      }
    },
  });

  csstree.walk(ast, {
    visit: 'Atrule',
    enter(node) {
      if (node.name.toLowerCase() !== 'layer') return;

      if (!node.prelude) {
        report(node, 'layer', 'Anonymous @layer blocks are not allowed; use the NightCSS layers or no layer.');
        return;
      }

      const names = generate(node.prelude)
        .split(',')
        .map((name) => name.trim())
        .filter(Boolean);

      for (const name of names) {
        if (!allowedLayers.has(name)) {
          report(node, 'layer', `New @layer "${name}". NightCSS already defines the layer order; do not add layers.`);
        }
      }
    },
  });

  csstree.walk(ast, {
    visit: 'Rule',
    enter(node) {
      const declarations = [];

      for (const child of node.block?.children ?? []) {
        if (child.type === 'Declaration') declarations.push(child);
      }

      if (declarations.length === 0) return;

      let last = null;
      for (const declaration of declarations) {
        const order = orderOf(declaration.property);
        if (!order) continue;

        if (
          last &&
          (order.group < last.group || (order.group === last.group && order.index < last.index))
        ) {
          const groupName = ['custom properties', 'position', 'type', 'size and spacing', 'borders', 'appearance', 'text', 'motion'][order.group] ?? 'unknown';
          report(
            declaration,
            'property-order',
            `\`${declaration.property}\` is out of order; it belongs to the ${groupName} group.`,
          );
        }

        last = order;
      }

      if (tokenFile) return;

      const selector = generate(node.prelude);
      const classes = [...selector.matchAll(/\.([a-zA-Z_][\w-]*)/g)].map((match) => match[1]);
      const customClass = classes.find((name) => !api.classSet.has(name));
      const values = declarations.map((declaration) => generate(declaration.value)).join(' ');
      const usesToken = /var\(\s*--nc-/.test(values);

      if (
        customClass &&
        declarations.length >= 2 &&
        declarations.some((declaration) => isVisualProperty(declaration.property)) &&
        !usesToken
      ) {
        report(
          node,
          'component-tokens',
          `Component \`${selector.trim()}\` has visual declarations but no --nc-* token. Use the token layer.`,
        );
      }
    },
  });

  csstree.walk(ast, {
    visit: 'Declaration',
    enter(node) {
      if (descriptorDeclarations.has(node)) return;
      const property = node.property;

      if (!property.startsWith('--')) {
        if (node.important) {
          report(node, 'important', '`!important` is never needed with NightCSS layers. Remove it.');
        }

        if (!property.startsWith('-') && !property.startsWith('*') && !property.startsWith('_')) {
          const known = csstree.lexer.getProperty(property);
          if (!known) {
            const suggestion = suggestProperty(property);
            report(
              node,
              'unknown-property',
              `Unknown property \`${property}\`.${suggestion ? ` Did you mean \`${suggestion}\`?` : ''}`,
            );
          } else {
            const value = generate(node.value);
            const skipValidation = /var\(|env\(|attr\(|constant\(/.test(value);
            if (!skipValidation) {
              let match;
              try {
                match = csstree.lexer.matchProperty(property, value);
              } catch {
                match = null;
              }
              if (match?.error) {
                report(node, 'invalid-value', `Invalid value for \`${property}\`: \`${value}\`.`);
              }
            }
          }
        }
      }

      if (!tokenFile && isColorProperty(property)) {
        for (const colorNode of collectColorNodes(node.value)) {
          report(
            colorNode,
            'raw-color',
            `Raw colour \`${generate(colorNode)}\` outside a token file. Use a --nc-* token.`,
          );
        }
      }

      if (!tokenFile && MAGIC_PROPERTY.test(property)) {
        csstree.walk(node.value, {
          visit: 'Dimension',
          enter(dimension) {
            if (dimension.unit.toLowerCase() !== 'px') return;
            const value = Number(dimension.value);
            if (!Number.isFinite(value) || ALLOWED_PX.has(Math.abs(value))) return;
            report(
              dimension,
              'magic-number',
              `Magic number \`${dimension.value}px\`; use a --nc-* token or a documented scale.`,
            );
          },
        });
      }
    },
  });

  return violations;
}
