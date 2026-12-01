import { compileString } from 'sass';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Exercise the public SCSS API through its entry point, exactly as a consumer
// would (`@use 'nightcss/scss'`), but resolving the local source tree.
const fixture = `
@use 'src/scss' as nc;

.demo {
  padding: nc.nc-space(4, 8);
  border-radius: nc.nc-radius('md');
  box-shadow: nc.nc-shadow('md');
  color: nc.nc-color('text');
  background: nc.nc-tint(nc.nc-color('accent'), 92%);
  transition: nc.nc-transition(transform, base, emphasized);
  z-index: nc.nc-z('modal');
  font-family: nc.nc-font('sans');
}

.legacy {
  padding-block: nc.nc-space(2);
  line-height: nc.nc-line-height(75);
  border-radius: nc.nc-radius('large');
  box-shadow: nc.nc-shadow('level-3');
  background: nc.nc-gradient('primary_success');
  border-color: nc.nc-shade-level(nc.nc-palette('primary'), 'light', 3);
  opacity: nc.nc-opacity(5);
  transition: nc.nc-motion(transform, slow, standard);
  font-family: nc.nc-font('headings');
}

.demo .icon { @include nc.icon-size(20px); }
.demo .trunc { @include nc.text-truncate(200px); }
@include nc.font-face('Demo', 'demo-regular');

@media (min-width: #{nc.nc-breakpoint('md')}) {
  .demo { width: 50%; }
}
`;

const mapsFixture = `
@use 'src/scss' as nc;
@use 'sass:map';
.token { padding-top: #{map.get(nc.$nc-space, 8)}; }
`;

let failed = false;

function check(ok, label) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}`);
  if (!ok) failed = true;
}

const warnings = [];
const logger = {
  warn(message) {
    warnings.push(String(message));
  },
  debug() {},
};

const result = compileString(fixture, { loadPaths: [root], logger });
const css = result.css;

check(css.includes('var(--nc-'), 'emits var(--nc-*) references');
check(css.includes('color-mix(in oklch'), 'emits color-mix(in oklch)');
check(!css.includes('!important'), 'no !important in output');
check(!css.includes('map-get('), 'no legacy map-get()');
check(!css.includes('@import'), 'no legacy @import');
check(!css.includes('lighten('), 'no legacy lighten()');
check(!css.includes('scale-color('), 'no legacy scale-color()');
check(warnings.length === 0, `no Sass warnings (${warnings.length})`);

const maps = compileString(mapsFixture, { loadPaths: [root] });
check(maps.css.includes('2rem'), 'token maps are re-exported for compile-time use');

process.exit(failed ? 1 : 0);
