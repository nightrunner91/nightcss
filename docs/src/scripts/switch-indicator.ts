/* Sliding active-state layer for the theme and language switches.
 *
 * Each switch owns one .switch-indicator. On every state change the script
 * measures the active segment and moves the layer there, so the highlight
 * glides instead of jumping (the vanilla counterpart of motion-primitives'
 * AnimatedBackground, which animates a shared layoutId in Framer Motion).
 *
 * The animation is enabled only after the first visible placement; otherwise
 * the indicator would slide in from the container origin on page load. */

const SELECTOR = '[data-switch]';
const ITEM_SELECTOR = '[aria-pressed="true"], [aria-current="true"]';
const INDICATOR_SELECTOR = '.switch-indicator';

const mounted = new WeakSet<HTMLElement>();

function place(sw: HTMLElement): boolean {
  const item = sw.querySelector<HTMLElement>(ITEM_SELECTOR);
  const indicator = sw.querySelector<HTMLElement>(INDICATOR_SELECTOR);
  if (!item || !indicator) return false;

  const box = sw.getBoundingClientRect();
  const rect = item.getBoundingClientRect();

  /* Hidden switches (mobile menus, the language switch on narrow headers)
     have no rect. Skip them until they are shown again. */
  if (!box.width || !rect.width) return false;

  const style = getComputedStyle(sw);
  const borderStart = parseFloat(style.borderInlineStartWidth) || 0;
  const borderTop = parseFloat(style.borderBlockStartWidth) || 0;

  sw.style.setProperty('--switch-x', `${rect.left - box.left - borderStart}px`);
  sw.style.setProperty('--switch-y', `${rect.top - box.top - borderTop}px`);
  sw.style.setProperty('--switch-w', `${rect.width}px`);
  sw.style.setProperty('--switch-h', `${rect.height}px`);
  sw.dataset.switchReady = '';

  return true;
}

function mount(sw: HTMLElement): void {
  let animateQueued = false;

  const sync = (): void => {
    if (!place(sw) || animateQueued || sw.hasAttribute('data-switch-animate')) return;

    animateQueued = true;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        sw.dataset.switchAnimate = '';
      });
    });
  };

  sync();

  /* Theme toggles rewrite aria-pressed; language links carry aria-current. */
  new MutationObserver(sync).observe(sw, {
    subtree: true,
    attributes: true,
    attributeFilter: ['aria-pressed', 'aria-current'],
  });

  new ResizeObserver(sync).observe(sw);
}

export function initSwitchIndicator(): void {
  document.querySelectorAll<HTMLElement>(SELECTOR).forEach((sw) => {
    if (mounted.has(sw)) return;
    mounted.add(sw);
    mount(sw);
  });
}
