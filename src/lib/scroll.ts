import Lenis from '@studio-freight/lenis';

const HEADER = 72;
let lenis: Lenis | null = null;

/** Starts eased wheel scrolling. Returns a cleanup function. */
export function startSmoothScroll() {
  const instance = new Lenis({ lerp: 0.12 });
  lenis = instance;
  let frame = requestAnimationFrame(function tick(time) {
    instance.raf(time);
    frame = requestAnimationFrame(tick);
  });
  return () => {
    cancelAnimationFrame(frame);
    instance.destroy();
    lenis = null;
  };
}

function scrollToY(top: number, reducedMotion: boolean) {
  if (lenis && !reducedMotion) lenis.scrollTo(top, { duration: 1.1 });
  else window.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' });
}

export function scrollToId(id: string, reducedMotion: boolean) {
  const el = document.getElementById(id);
  if (!el) return;
  scrollToY(Math.max(0, el.getBoundingClientRect().top + window.scrollY - HEADER + 1), reducedMotion);
}

export function scrollToTop(reducedMotion: boolean) {
  scrollToY(0, reducedMotion);
}
