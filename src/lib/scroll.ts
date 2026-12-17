/** Eased scroll that works regardless of CSS scroll-behavior or reduced-motion settings. */
export function animateScrollTo(target: number, dur = 650) {
  const start = window.scrollY;
  const dist = target - start;
  const t0 = performance.now();
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const step = () => {
    const p = Math.min((performance.now() - t0) / dur, 1);
    window.scrollTo({ top: start + dist * ease(p), behavior: "instant" as ScrollBehavior });
    if (p < 1) setTimeout(step, 16);
  };
  step();
}
