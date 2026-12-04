// Generated utility families.
//
// These are the enumerable utilities that used to live in NightVue's Sass maps.
// They are generated at build time so the class surface and the token surface
// cannot drift, while the published package stays plain CSS.
//
// Naming is NightVue's own: `opacity-5`, `speed-short`, `timing-standard`,
// `radius-tl-large`, `shadow-level-3`, `z-plus-2`, `rotate-minus-90`,
// `gradient-primary_success`, `p-md-4`, `d-md-flex`. Existing NightCSS names are
// left untouched; the two vocabularies coexist.
//
// Values come from `--nc-*` tokens wherever the value is themeable. Literal
// scales (opacity, rotation, numeric z-index) stay literal but still accept a
// short knob, e.g. `style="--opacity: .4"`.
//
// Each family is rendered independently: the build emits one base file and one
// optional responsive file per family, plus aggregate base / responsive / full
// bundles. Keep the family names in sync with `UTILITY_MODULES`.

const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

const OPACITIES = [
  ['0', 0],
  ['1', 5],
  ['2', 15],
  ['3', 25],
  ['4', 35],
  ['5', 45],
  ['6', 55],
  ['7', 65],
  ['8', 75],
  ['9', 85],
  ['10', 95],
];

const SPEEDS = ['shortest', 'shorter', 'short', 'base', 'slow', 'slower', 'lazy'];

const TIMINGS = [
  'linear',
  'ease',
  'ease-in',
  'ease-out',
  'ease-in-out',
  'standard',
  'emphasized',
  'decelerated',
  'accelerated',
  'sharp',
];

const RADIUS_SIZES = ['zero', 'small', 'base', 'large', 'circle'];

const RADIUS_SIDES = {
  '': ['border-radius'],
  t: ['border-top-left-radius', 'border-top-right-radius'],
  r: ['border-top-right-radius', 'border-bottom-right-radius'],
  b: ['border-bottom-left-radius', 'border-bottom-right-radius'],
  l: ['border-top-left-radius', 'border-bottom-left-radius'],
  tl: ['border-top-left-radius'],
  tr: ['border-top-right-radius'],
  bl: ['border-bottom-left-radius'],
  br: ['border-bottom-right-radius'],
};

const ROTATIONS = [-270, -180, -90, 0, 90, 180, 270, 360];

const GRADIENTS = [
  ['primary_success', 'primary-success'],
  ['primary-light-3_primary', 'primary-light-3-primary'],
  ['red_yellow_blue', 'red-yellow-blue'],
  ['info_transparent', 'info-transparent'],
];

const LINE_HEIGHTS = ['1', '25', '50', '75', '2'];

const FONT_WEIGHTS = [
  ['lighter', 'lighter'],
  ['bolder', 'bolder'],
  ['100', '100'],
  ['200', '200'],
  ['300', '300'],
  ['400', '400'],
  ['500', '500'],
  ['600', '600'],
  ['700', '700'],
  ['800', '800'],
  ['900', '900'],
];

const LETTER_SPACINGS = [
  ['normal', 'normal'],
  ['tight', '-0.05em'],
  ['wide', '0.1em'],
  ['wider', '0.5em'],
];

const TEXT_TRANSFORMS = ['lowercase', 'uppercase', 'capitalize'];
const TEXT_DECORATIONS = ['underline', 'line-through', 'none'];
const WHITE_SPACES = ['normal', 'nowrap', 'pre', 'pre-line', 'pre-wrap'];
const WORD_BREAKS = ['normal', 'break-all', 'keep-all', 'break-word'];
const FONT_STYLES = ['italic', 'oblique'];

const DISPLAYS = [
  'block',
  'inline',
  'inline-block',
  'flex',
  'inline-flex',
  'table',
  'table-cell',
  'table-row',
  'none',
];

const DIRECTIONS = ['row', 'row-reverse', 'column', 'column-reverse'];
const JUSTIFIES = ['start', 'end', 'center', 'between', 'around'];
const ALIGNS = ['start', 'end', 'center', 'baseline', 'stretch'];
const WRAPS = ['nowrap', 'wrap', 'wrap-reverse'];
const POSITIONS = ['relative', 'absolute', 'static', 'fixed', 'sticky'];

const PALETTE = [
  'red',
  'pink',
  'orange',
  'yellow',
  'green',
  'brown',
  'teal',
  'cyan',
  'blue',
  'pine',
  'white',
  'gray-1',
  'gray-2',
  'gray-3',
  'gray-4',
  'gray-5',
  'gray-6',
  'gray-7',
  'gray-8',
  'gray-9',
  'gray-10',
  'black',
  'primary',
  'secondary',
  'success',
  'info',
  'warning',
  'danger',
  'light',
  'dark',
];

const THEME_COLORS = [
  'primary',
  'secondary',
  'success',
  'info',
  'warning',
  'danger',
  'light',
  'dark',
];

const SHADE_LEVELS = [
  ['1', 10],
  ['2', 20],
  ['3', 30],
  ['4', 40],
  ['5', 50],
];

const SPACE_STEPS = Array.from({ length: 25 }, (_, i) => String(i));

const PERCENT_STEPS = ['25', '50', '75', '100'];
const VIEWPORT_STEPS = ['25', '50', '75', '100'];

const HEADINGS = [
  ['h1', '4.5rem'],
  ['h2', '2.5rem'],
  ['h3', '1.75rem'],
  ['h4', '1.25rem'],
  ['h5', '1rem'],
  ['h6', '0.875rem'],
];

const DISPLAY_SIZES = [
  ['1', '74px'],
  ['2', '62px'],
  ['3', '48px'],
  ['4', '34px'],
];

const rule = (selector, body) => `${selector} { ${body} }`;
const percent = (fraction) => `${Number(((fraction / 12) * 100).toFixed(4))}%`;

function render(selector, declarations) {
  return `${selector} { ${declarations.join(' ')} }`;
}

/** A family returns { base: string[], responsive: (bp) => string[] }. */
const families = [
  // --- Opacity -----------------------------------------------------------
  {
    name: 'opacity',
    base: () => OPACITIES.map(([key, percent]) => rule(`.opacity-${key}`, `opacity: var(--opacity, ${percent / 100});`)),
    responsive: (bp) =>
      OPACITIES.map(([key, percent]) => rule(`.opacity-${bp}-${key}`, `opacity: ${percent / 100};`)),
  },

  // --- Motion ------------------------------------------------------------
  {
    name: 'motion',
    base: () => [
      ...SPEEDS.map((key) => rule(`.speed-${key}`, `transition-duration: var(--speed, var(--nc-speed-${key}));`)),
      ...TIMINGS.map((key) => rule(`.timing-${key}`, `transition-timing-function: var(--timing, var(--nc-timing-${key}));`)),
    ],
    responsive: () => [],
  },

  // --- Radius ------------------------------------------------------------
  {
    name: 'radius',
    base: () =>
      RADIUS_SIZES.flatMap((size) =>
        Object.entries(RADIUS_SIDES).map(([side, properties]) => {
          const selector = `.radius${side ? `-${side}` : ''}-${size}`;
          return render(
            selector,
            properties.map((property) => `${property}: var(--radius, var(--nc-radius-${size}));`),
          );
        }),
      ),
    responsive: (bp) =>
      RADIUS_SIZES.flatMap((size) =>
        Object.entries(RADIUS_SIDES).map(([side, properties]) => {
          const selector = `.radius${side ? `-${side}` : ''}-${bp}-${size}`;
          return render(
            selector,
            properties.map((property) => `${property}: var(--nc-radius-${size});`),
          );
        }),
      ),
  },

  // --- Shadows -----------------------------------------------------------
  {
    name: 'shadow',
    base: () =>
      SHADE_LEVELS.map(([level]) =>
        rule(`.shadow-level-${level}`, `box-shadow: var(--shadow, var(--nc-shadow-level-${level}));`),
      ),
    responsive: () => [],
  },

  // --- Gradients ---------------------------------------------------------
  {
    name: 'gradient',
    base: () =>
      GRADIENTS.map(([name, token]) =>
        rule(`.gradient-${name}`, `background-image: var(--gradient, var(--nc-gradient-${token}));`),
      ),
    responsive: () => [],
  },

  // --- Z-index -----------------------------------------------------------
  {
    name: 'z',
    base: () => {
      const rules = [];
      for (let i = -1; i <= 12; i += 1) {
        const selector = i < 0 ? `.z-minus-${Math.abs(i)}` : i === 0 ? '.z-0' : `.z-plus-${i}`;
        rules.push(rule(selector, `z-index: var(--z, ${i});`));
      }
      return rules;
    },
    responsive: (bp) => {
      const rules = [];
      for (let i = -1; i <= 12; i += 1) {
        const name = i < 0 ? `minus-${Math.abs(i)}` : i === 0 ? '0' : `plus-${i}`;
        rules.push(rule(`.z-${bp}-${name}`, `z-index: ${i};`));
      }
      return rules;
    },
  },

  // --- Rotation ----------------------------------------------------------
  {
    name: 'rotation',
    base: () =>
      ROTATIONS.map((angle) => {
        const selector =
          angle < 0 ? `.rotate-minus-${Math.abs(angle)}` : angle === 0 ? '.rotate-0' : `.rotate-plus-${angle}`;
        return rule(selector, `rotate: var(--rotate, ${angle}deg);`);
      }),
    responsive: () => [],
  },

  // --- Typography --------------------------------------------------------
  {
    name: 'typography',
    base: () => [
      ...LINE_HEIGHTS.map((key) =>
        rule(`.line-height-${key}`, `line-height: var(--line-height, var(--nc-line-height-${key}));`),
      ),
      ...FONT_WEIGHTS.map(([key, value]) => rule(`.font-weight-${key}`, `font-weight: var(--font-weight, ${value});`)),
      ...LETTER_SPACINGS.map(([key, value]) => rule(`.spacing-${key}`, `letter-spacing: var(--spacing, ${value});`)),
      ...TEXT_TRANSFORMS.map((value) => rule(`.text-${value}`, `text-transform: ${value};`)),
      ...TEXT_DECORATIONS.map((value) => rule(`.text-${value}`, `text-decoration: ${value};`)),
      ...WHITE_SPACES.map((value) => rule(`.white-space-${value}`, `white-space: ${value};`)),
      ...WORD_BREAKS.map((value) => rule(`.word-break-${value}`, `word-break: ${value};`)),
      ...FONT_STYLES.map((value) => rule(`.font-${value}`, `font-style: ${value};`)),
      rule('.text-justify', 'text-align: justify;'),
      rule('.text-truncate', 'display: inline-block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;'),
      rule('.list-unstyled', 'list-style: none; padding-inline-start: 0;'),
      ...['base', 'headings', 'displays'].map((key) => rule(`.font-${key}`, `font-family: var(--nc-font-${key});`)),
      ...HEADINGS.map(([tag, size]) =>
        render(`.${tag}`, [
          `font-size: var(--font-size, ${size});`,
          'line-height: var(--line-height, var(--nc-line-height-25));',
          'font-weight: var(--font-weight, 500);',
        ]),
      ),
      ...DISPLAY_SIZES.map(([key, size]) =>
        render(`.display-${key}`, [
          `font-size: var(--font-size, ${size});`,
          'line-height: var(--line-height, var(--nc-line-height-25));',
          'font-weight: var(--font-weight, 500);',
        ]),
      ),
    ],
    responsive: (bp) => [
      ...LINE_HEIGHTS.map((key) => rule(`.line-height-${bp}-${key}`, `line-height: var(--nc-line-height-${key});`)),
      ...FONT_WEIGHTS.map(([key, value]) => rule(`.font-weight-${bp}-${key}`, `font-weight: ${value};`)),
      ...LETTER_SPACINGS.map(([key, value]) => rule(`.spacing-${bp}-${key}`, `letter-spacing: ${value};`)),
      ...TEXT_TRANSFORMS.map((value) => rule(`.text-${bp}-${value}`, `text-transform: ${value};`)),
      ...TEXT_DECORATIONS.map((value) => rule(`.text-${bp}-${value}`, `text-decoration: ${value};`)),
      ...WHITE_SPACES.map((value) => rule(`.white-space-${bp}-${value}`, `white-space: ${value};`)),
      ...WORD_BREAKS.map((value) => rule(`.word-break-${bp}-${value}`, `word-break: ${value};`)),
      ...FONT_STYLES.map((value) => rule(`.font-${bp}-${value}`, `font-style: ${value};`)),
      ...['left', 'center', 'right', 'justify'].map((value) => rule(`.text-${bp}-${value}`, `text-align: ${value};`)),
    ],
  },

  // --- Spacing sides and offsets -----------------------------------------
  {
    name: 'spacing',
    base: () => {
      const rules = [];
      const sides = [
        ['pt', 'padding-top'],
        ['pr', 'padding-right'],
        ['pb', 'padding-bottom'],
        ['pl', 'padding-left'],
      ];
      for (const [prefix, property] of sides) {
        for (const step of SPACE_STEPS) {
          rules.push(rule(`.${prefix}-${step}`, `${property}: var(--p, var(--nc-space-${step}));`));
        }
      }

      const margins = [
        ['mt', 'margin-top'],
        ['mr', 'margin-right'],
        ['mb', 'margin-bottom'],
        ['ml', 'margin-left'],
      ];
      for (const [prefix, property] of margins) {
        for (const step of SPACE_STEPS) {
          rules.push(rule(`.${prefix}-${step}`, `${property}: var(--m, var(--nc-space-${step}));`));
        }
      }

      const autoMargins = [
        ['m-auto', 'margin'],
        ['mx-auto', 'margin-inline'],
        ['my-auto', 'margin-block'],
        ['mt-auto', 'margin-top'],
        ['mr-auto', 'margin-right'],
        ['mb-auto', 'margin-bottom'],
        ['ml-auto', 'margin-left'],
      ];
      for (const [selector, property] of autoMargins) {
        rules.push(rule(`.${selector}`, `${property}: var(--m, auto);`));
      }

      const offsets = [
        ['top', 'top'],
        ['right', 'right'],
        ['bottom', 'bottom'],
        ['left', 'left'],
      ];
      for (const [prefix, property] of offsets) {
        for (const step of [...SPACE_STEPS, 'auto']) {
          const value = step === 'auto' ? 'auto' : `var(--nc-space-${step})`;
          rules.push(rule(`.${prefix}-${step}`, `${property}: var(--inset, ${value});`));
        }
      }

      return rules;
    },
    responsive: (bp) => {
      const rules = [];
      for (const [prefix, property] of [
        ['p', 'padding'],
        ['px', 'padding-inline'],
        ['py', 'padding-block'],
        ['m', 'margin'],
        ['mx', 'margin-inline'],
        ['my', 'margin-block'],
      ]) {
        for (const step of SPACE_STEPS) {
          rules.push(rule(`.${prefix}-${bp}-${step}`, `${property}: var(--nc-space-${step});`));
        }
      }
      for (const [selector, property] of [
        ['m-auto', 'margin'],
        ['mx-auto', 'margin-inline'],
        ['my-auto', 'margin-block'],
        ['mt-auto', 'margin-top'],
        ['mr-auto', 'margin-right'],
        ['mb-auto', 'margin-bottom'],
        ['ml-auto', 'margin-left'],
      ]) {
        rules.push(rule(`.${selector.replace('-auto', `-${bp}-auto`)}`, `${property}: auto;`));
      }
      return rules;
    },
  },

  // --- Sizing ------------------------------------------------------------
  {
    name: 'sizing',
    base: () => {
      const rules = [];
      const percentProperties = [
        ['w', 'inline-size', '--w'],
        ['max-w', 'max-inline-size', '--max-w'],
        ['min-w', 'min-inline-size', '--min-w'],
        ['h', 'block-size', '--h'],
        ['max-h', 'max-block-size', '--max-h'],
        ['min-h', 'min-block-size', '--min-h'],
      ];
      for (const [prefix, property, knob] of percentProperties) {
        for (const step of PERCENT_STEPS) {
          rules.push(rule(`.${prefix}-${step}`, `${property}: var(${knob}, ${step}%);`));
        }
      }

      const viewportProperties = [
        ['vw', 'inline-size', '--w', 'vw'],
        ['max-vw', 'max-inline-size', '--max-w', 'vw'],
        ['min-vw', 'min-inline-size', '--min-w', 'vw'],
        ['vh', 'block-size', '--h', 'vh'],
        ['max-vh', 'max-block-size', '--max-h', 'vh'],
        ['min-vh', 'min-block-size', '--min-h', 'vh'],
      ];
      for (const [prefix, property, knob, unit] of viewportProperties) {
        for (const step of VIEWPORT_STEPS) {
          rules.push(rule(`.${prefix}-${step}`, `${property}: var(${knob}, ${step}${unit});`));
        }
      }

      for (const [prefix, property, knob] of [
        ['min-w', 'min-inline-size', '--min-w'],
        ['min-h', 'min-block-size', '--min-h'],
      ]) {
        rules.push(rule(`.${prefix}-auto`, `${property}: var(${knob}, auto);`));
      }

      return rules;
    },
    responsive: (bp) => {
      const rules = [];
      for (const [prefix, property] of [
        ['w', 'inline-size'],
        ['max-w', 'max-inline-size'],
        ['min-w', 'min-inline-size'],
        ['h', 'block-size'],
        ['max-h', 'max-block-size'],
        ['min-h', 'min-block-size'],
      ]) {
        for (const step of PERCENT_STEPS) {
          rules.push(rule(`.${prefix}-${bp}-${step}`, `${property}: ${step}%;`));
        }
      }
      for (const [prefix, property, unit] of [
        ['vw', 'inline-size', 'vw'],
        ['max-vw', 'max-inline-size', 'vw'],
        ['min-vw', 'min-inline-size', 'vw'],
        ['vh', 'block-size', 'vh'],
        ['max-vh', 'max-block-size', 'vh'],
        ['min-vh', 'min-block-size', 'vh'],
      ]) {
        for (const step of VIEWPORT_STEPS) {
          rules.push(rule(`.${prefix}-${bp}-${step}`, `${property}: ${step}${unit};`));
        }
      }
      for (const [prefix, property] of [
        ['min-w', 'min-inline-size'],
        ['min-h', 'min-block-size'],
      ]) {
        rules.push(rule(`.${prefix}-${bp}-auto`, `${property}: auto;`));
      }
      return rules;
    },
  },

  // --- Display -----------------------------------------------------------
  {
    name: 'display',
    base: () => DISPLAYS.map((value) => rule(`.d-${value}`, `display: ${value};`)),
    responsive: (bp) => DISPLAYS.map((value) => rule(`.d-${bp}-${value}`, `display: ${value};`)),
  },

  // --- Flex --------------------------------------------------------------
  {
    name: 'flex',
    base: () => [
      ...['column', 'column-reverse'].map((value) => rule(`.flex-${value}`, `flex-direction: ${value};`)),
      ...JUSTIFIES.map((value) =>
        rule(
          `.justify-content-${value}`,
          `justify-content: ${value === 'between' || value === 'around' ? `space-${value}` : value};`,
        ),
      ),
      ...ALIGNS.flatMap((value) => [
        rule(`.align-items-${value}`, `align-items: ${value};`),
        rule(`.align-self-${value}`, `align-self: ${value};`),
        rule(`.align-content-${value}`, `align-content: ${value};`),
      ]),
      ...['0', '1'].flatMap((value) => [
        rule(`.flex-grow-${value}`, `flex-grow: ${value};`),
        rule(`.flex-shrink-${value}`, `flex-shrink: ${value};`),
      ]),
      rule('.flex-center', 'display: flex; justify-content: center; align-items: center;'),
    ],
    responsive: (bp) => [
      ...DIRECTIONS.map((value) => rule(`.flex-${bp}-${value}`, `flex-direction: ${value};`)),
      ...JUSTIFIES.map((value) =>
        rule(
          `.justify-content-${bp}-${value}`,
          `justify-content: ${value === 'between' || value === 'around' ? `space-${value}` : value};`,
        ),
      ),
      ...ALIGNS.flatMap((value) => [
        rule(`.align-items-${bp}-${value}`, `align-items: ${value};`),
        rule(`.align-self-${bp}-${value}`, `align-self: ${value};`),
        rule(`.align-content-${bp}-${value}`, `align-content: ${value};`),
      ]),
      ...WRAPS.map((value) => rule(`.flex-${bp}-${value}`, `flex-wrap: ${value};`)),
      ...['0', '1'].flatMap((value) => [
        rule(`.flex-${bp}-grow-${value}`, `flex-grow: ${value};`),
        rule(`.flex-${bp}-shrink-${value}`, `flex-shrink: ${value};`),
      ]),
      rule(`.flex-${bp}-center`, 'display: flex; justify-content: center; align-items: center;'),
    ],
  },

  // --- Position ----------------------------------------------------------
  {
    name: 'position',
    base: () => POSITIONS.map((value) => rule(`.position-${value}`, `position: ${value};`)),
    responsive: (bp) => POSITIONS.map((value) => rule(`.position-${bp}-${value}`, `position: ${value};`)),
  },

  // --- Palette -----------------------------------------------------------
  {
    name: 'color',
    base: () => {
      const rules = [];
      for (const name of PALETTE) {
        rules.push(rule(`.bg-${name}`, `background-color: var(--bg, var(--nc-${name}));`));
        rules.push(rule(`.clr-${name}`, `color: var(--clr, var(--nc-${name}));`));
        rules.push(rule(`.fill-${name}`, `fill: var(--fill, var(--nc-${name}));`));
      }
      for (const name of THEME_COLORS) {
        for (const [level, percent] of SHADE_LEVELS) {
          const lighter = `color-mix(in oklch, var(--nc-${name}), white ${percent}%)`;
          const darker = `color-mix(in oklch, var(--nc-${name}), black ${percent}%)`;
          rules.push(rule(`.bg-${name}-light-${level}`, `background-color: var(--bg, ${lighter});`));
          rules.push(rule(`.clr-${name}-light-${level}`, `color: var(--clr, ${lighter});`));
          rules.push(rule(`.fill-${name}-light-${level}`, `fill: var(--fill, ${lighter});`));
          rules.push(rule(`.bg-${name}-dark-${level}`, `background-color: var(--bg, ${darker});`));
          rules.push(rule(`.clr-${name}-dark-${level}`, `color: var(--clr, ${darker});`));
          rules.push(rule(`.fill-${name}-dark-${level}`, `fill: var(--fill, ${darker});`));
        }
      }
      return rules;
    },
    responsive: () => [],
  },

  // --- Legacy flex grid --------------------------------------------------
  {
    name: 'grid',
    base: () => {
      const rules = [
        rule('.row', 'display: flex; flex-wrap: wrap; margin-inline: calc(var(--nc-space-2) * -1);'),
        rule('.col', 'flex: 1 0 0%; max-width: 100%; padding-inline: var(--nc-space-2);'),
      ];
      for (let i = 1; i <= 12; i += 1) {
        const width = percent(i);
        rules.push(
          rule(`.col-${i}`, `flex: 0 0 ${width}; max-width: ${width}; padding-inline: var(--nc-space-2);`),
        );
      }
      for (let i = 0; i <= 12; i += 1) {
        rules.push(rule(`.offset-${i}`, `margin-left: ${percent(i)};`));
        if (i > 0) rules.push(rule(`.order-${i}`, `order: ${i};`));
      }
      return rules;
    },
    responsive: (bp) => {
      const rules = [];
      for (let i = 1; i <= 12; i += 1) {
        const width = percent(i);
        rules.push(
          rule(
            `.col-${bp}-${i}`,
            `flex: 0 0 ${width}; max-width: ${width}; padding-inline: var(--nc-space-2);`,
          ),
        );
      }
      for (let i = 0; i <= 12; i += 1) {
        rules.push(rule(`.offset-${bp}-${i}`, `margin-left: ${percent(i)};`));
        if (i > 0) rules.push(rule(`.order-${bp}-${i}`, `order: ${i};`));
      }
      return rules;
    },
  },
];

const familyByName = new Map(families.map((family) => [family.name, family]));

// Order of the generated families in the aggregate bundles. The hand-written
// files keep their own order in `src/utilities.css`; this order only covers the
// generated families and matches the pre-split output.
export const GENERATOR_ORDER = [
  'opacity',
  'motion',
  'radius',
  'shadow',
  'gradient',
  'z',
  'rotation',
  'typography',
  'spacing',
  'sizing',
  'display',
  'flex',
  'position',
  'color',
  'grid',
];

// Public family modules. `hand` is a file under `src/utilities/`, `generator`
// marks a family rendered by `renderUtilities`. Exported for the build and the
// module-boundary test.
export const UTILITY_MODULES = [
  { name: 'a11y', hand: 'a11y.css' },
  { name: 'border', hand: 'border.css' },
  { name: 'color', hand: 'color.css', generator: true },
  { name: 'display', hand: 'display.css', generator: true },
  { name: 'flex', hand: 'flex.css', generator: true },
  { name: 'gradient', generator: true },
  { name: 'grid', generator: true },
  { name: 'interaction', hand: 'interaction.css' },
  { name: 'motion', generator: true },
  { name: 'opacity', generator: true },
  { name: 'overflow', hand: 'overflow.css' },
  { name: 'position', hand: 'position.css', generator: true },
  { name: 'radius', generator: true },
  { name: 'rotation', generator: true },
  { name: 'shadow', hand: 'shadow.css', generator: true },
  { name: 'sizing', hand: 'sizing.css', generator: true },
  { name: 'spacing', hand: 'spacing.css', generator: true },
  { name: 'typography', hand: 'typography.css', generator: true },
  { name: 'z', generator: true },
];

export { BREAKPOINTS };

function assertFamily(name) {
  const family = familyByName.get(name);
  if (!family) {
    throw new Error(`Unknown utility family: ${name}`);
  }
  return family;
}

function renderBase(names) {
  return names.flatMap((name) => assertFamily(name).base()).join('\n');
}

function renderResponsive(names) {
  const blocks = [];

  for (const [breakpoint, minWidth] of Object.entries(BREAKPOINTS)) {
    const rules = names.flatMap((name) => assertFamily(name).responsive(breakpoint));
    if (!rules.length) continue;
    blocks.push(`@media (min-width: ${minWidth}px) {`, ...rules, '}', '');
  }

  return blocks.join('\n');
}

function wrapInLayer(body) {
  return body ? `@layer nightcss.utilities {\n${body}\n}` : '';
}

/**
 * Render the generated utilities.
 *
 * mode: "base" | "responsive" | "full"
 * names: which generated families to include (defaults to all).
 */
export function renderUtilities({ names = GENERATOR_ORDER, mode = 'full' } = {}) {
  const parts = [];

  if (mode !== 'responsive') parts.push(renderBase(names));
  if (mode !== 'base') parts.push(renderResponsive(names));

  return wrapInLayer(parts.filter(Boolean).join('\n\n'));
}

/** True when the family emits any breakpoint rules. */
export function hasResponsive(name) {
  return Object.keys(BREAKPOINTS).some((breakpoint) => assertFamily(name).responsive(breakpoint).length > 0);
}
