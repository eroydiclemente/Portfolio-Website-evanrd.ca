import { play, prefersStillness } from './motion';

const CELL_WIDTH = 8;
const CELL_HEIGHT = 13;
const FONT_SIZE = 11;
/** How many rows loose letters reach on either side of the edge. */
const REACH = 10;

/** Repeatable "random" number from 0 to 1, so every redraw looks the same. */
function hash(a: number, b: number): number {
  const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

/**
 * Fills a canvas with a grid of characters that flips from light to dark,
 * climbing from the bottom and stopping at a torn, skyline-like edge.
 * Colours and font come from the design tokens.
 */
export async function skyline(
  canvas: HTMLCanvasElement,
  words: string,
  duration: number,
): Promise<void> {
  const context = canvas.getContext('2d');
  if (!context) return;

  const style = getComputedStyle(canvas);
  const token = (name: string) => style.getPropertyValue(name).trim();
  const colours = {
    dark: token('--dark'),
    textOnLight: token('--text-on-light'),
    textOnDark: token('--text-on-dark'),
    faint: token('--faint-on-dark'),
    accent: token('--accent'),
  };
  const font = `${FONT_SIZE}px ${token('--font-label')}`;
  // If the font can't load, the canvas still draws with the fallback.
  await document.fonts.load(font).catch(() => undefined);

  let progress = prefersStillness() ? 1 : 0;

  const draw = () => {
    const { width, height } = canvas.getBoundingClientRect();
    const scale = window.devicePixelRatio || 1;
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.scale(scale, scale);
    context.font = font;
    context.textAlign = 'center';
    context.textBaseline = 'middle';

    const columns = Math.ceil(width / CELL_WIDTH);
    const rows = Math.ceil(height / CELL_HEIGHT);

    for (let x = 0; x < columns; x++) {
      const block = Math.floor(x / 3);
      const roofline =
        rows * 0.56 +
        Math.sin(x * 0.075 + 1) * 2.7 +
        Math.sin(x * 0.027) * 3.4 +
        (hash(block, 9) - 0.5) * 5.5;
      // Columns climb at different speeds and all arrive by the end.
      const speed = 1 + hash(block, 4) * 0.8;
      const edge = roofline * Math.min(1, progress * speed);

      for (let row = 0; row < rows; row++) {
        const distance = row - edge;
        const cluster = hash(Math.floor(x / 4), row + 3);
        const grain = hash(x, row);

        let filled = distance < 0;
        // A few cells flip early or late, which tears the edge.
        if (Math.abs(distance) < 3.6 && cluster < 0.22) filled = !filled;

        const left = x * CELL_WIDTH;
        const top = Math.ceil(height) - (row + 1) * CELL_HEIGHT; // whole pixels keep letters sharp
        if (top < 0) continue; // no half-cut letters along the top
        if (filled) {
          context.fillStyle = colours.dark;
          context.fillRect(left, top, CELL_WIDTH + 0.5, CELL_HEIGHT + 0.5);
        }

        const character = words[(x + row * 17) % words.length];
        if (character === ' ') continue;

        // Letters light up near the edge, and stay faint deeper in the dark.
        const lit =
          distance < 0
            ? distance > -REACH && cluster + grain * 0.25 < 0.75 * (1 + distance / REACH)
            : cluster * 0.7 + grain * 0.4 < 0.7 * (1 - distance / REACH);
        if ((!lit && !filled) || progress === 0) continue;

        if (!filled) context.fillStyle = colours.textOnLight;
        else if (!lit) context.fillStyle = colours.faint;
        else context.fillStyle = grain < 0.03 ? colours.accent : colours.textOnDark;
        context.fillText(character, left + CELL_WIDTH / 2, top + CELL_HEIGHT / 2);
      }
    }
  };

  new ResizeObserver(draw).observe(canvas);

  if (progress < 1) {
    await play(duration, (next) => {
      progress = next;
      draw();
    }, 80);
  }
}
