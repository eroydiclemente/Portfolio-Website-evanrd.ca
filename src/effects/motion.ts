/** True when the visitor has asked their device for less animation. */
export const prefersStillness = (): boolean =>
  matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Calls `draw` with progress from 0 to 1, at a low frame rate on purpose:
 * characters should visibly swap, not glide.
 */
export function play(
  duration: number,
  draw: (progress: number) => void,
  frameMs = 40,
): Promise<void> {
  return new Promise((resolve) => {
    const start = performance.now();
    let last = -Infinity;
    const tick = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - start) / duration));
      if (progress === 1 || now - last >= frameMs) {
        last = now;
        draw(progress);
      }
      if (progress < 1) requestAnimationFrame(tick);
      else resolve();
    };
    requestAnimationFrame(tick);
  });
}
