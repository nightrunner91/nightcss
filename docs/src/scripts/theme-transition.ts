/* One crossfade for a theme flip: the old state is snapshotted, the theme
   changes, and the two states crossfade. Instant when the viewer asked for
   reduced motion or the browser has no View Transitions. */

type ViewTransitionDocument = Document & {
  startViewTransition?: (
    callback: () => void,
  ) => { finished: Promise<void> };
};

export function commitTheme(callback: () => void): void {
  const doc = document as ViewTransitionDocument;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || typeof doc.startViewTransition !== 'function') {
    callback();
    return;
  }
  const root = document.documentElement;
  /* Every transition on the page is disabled for the snapshot: a property that
     is still easing would be captured mid-way, and the incoming frame would
     show the old colours again. */
  root.classList.add('is-theme-swapping');
  const transition = doc.startViewTransition(callback);
  const done = () => root.classList.remove('is-theme-swapping');
  transition.finished.then(done, done);
}
