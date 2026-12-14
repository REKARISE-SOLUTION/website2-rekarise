// Astro owns navigation, history, focus and island hydration. We only wrap
// its loader so the DOM swap cannot happen until the curtain is opaque.
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const easing = 'cubic-bezier(0.76, 0, 0.24, 1)';
let generation = 0;
let covered = false;
let active: Animation | undefined;
let reveals: Animation[] = [];

function curtain() {
  return document.querySelector<HTMLElement>('.page-curtain');
}

function reset() {
  active?.cancel();
  active = undefined;
  covered = false;
  const layer = curtain();
  if (layer) {
    layer.style.transform = 'translateY(100%)';
    layer.style.pointerEvents = 'none';
  }
}

async function move(from: string, to: string, duration: number) {
  const layer = curtain();
  if (!layer) return;
  active?.cancel();
  layer.style.pointerEvents = 'auto';
  layer.style.transform = to;
  const animation = layer.animate(
    [{ transform: from }, { transform: to }],
    { duration, easing },
  );
  active = animation;
  await animation.finished.catch(() => {});
}

document.addEventListener('astro:before-preparation', (event) => {
  const current = ++generation;
  // Hash destinations and history traversal retain Astro's native behavior.
  // Language switches retain SiteLayout's section-relative scroll restoration.
  if (event.navigationType !== 'traverse' && !event.to.hash &&
      !event.sourceElement?.matches('[data-language-switch]')) {
    document.addEventListener('astro:after-swap', () => {
      if (current === generation) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, { once: true, signal: event.signal });
  }
  reveals.forEach((animation) => animation.cancel());
  const loader = event.loader;
  event.signal.addEventListener('abort', () => {
    if (current === generation) reset();
  }, { once: true });

  event.loader = async () => {
    try {
      await loader();
      if (event.signal.aborted || current !== generation || reduced.matches) return;
      await move(covered ? 'translateY(0)' : 'translateY(100%)', 'translateY(0)', 420);
      if (event.signal.aborted || current !== generation) return;
      covered = true;
    } catch (error) {
      if (current === generation) reset();
      throw error;
    }
  };
});

document.addEventListener('astro:page-load', async () => {
  if (!covered || reduced.matches) { reset(); return; }
  const current = generation;
  await move('translateY(0)', 'translateY(-100%)', 620);
  if (current !== generation) return;
  reset();
  // Animate only visible introductory content; do not hide offscreen content.
  const heading = document.querySelector('main h1');
  const parent = heading?.parentElement;
  const items = parent ? Array.from(parent.children).filter((item) =>
    item.getBoundingClientRect().bottom > 0 && item.getBoundingClientRect().top < innerHeight,
  ).slice(0, 4) : [];
  reveals = items.map((item, index) => item.animate(
    [{ opacity: 0, transform: 'translateY(20px)' }, { opacity: 1, transform: 'translateY(0)' }],
    { duration: 460, delay: index * 65, easing, fill: 'backwards' },
  ));
});

reduced.addEventListener('change', () => {
  if (reduced.matches) {
    reveals.forEach((animation) => animation.cancel());
    reset();
  }
});
window.addEventListener('pageshow', (event) => { if (event.persisted) reset(); });
