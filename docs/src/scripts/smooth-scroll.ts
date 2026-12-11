/* Smooth scrolling for the landing page. Lenis wraps the browser's own scroll
 * instead of replacing it, so the fixed header, sticky plates, IntersectionObserver
 * reveals and the native scrollbar keep working as before.
 *
 * The import lives behind LandingPage.astro, so the docs shell never ships it.
 * Anchor offsets come from scroll-padding-top on html (landing.css), which the
 * library reads per click and which also works without JS. */

import Lenis from 'lenis';

export function initSmoothScroll(): Lenis {
  return new Lenis({
    autoRaf: true,
    // Take over in-page anchors, so a click lands on the target even while a
    // wheel scroll is still easing. The offset comes from scroll-padding-top.
    anchors: true,
    // Wheel and touch over an inner scroller (code blocks, tables) stay native.
    allowNestedScroll: true,
    // Clicking an in-page link mid-flight should land where the link points.
    stopInertiaOnNavigate: true,
  });
}
