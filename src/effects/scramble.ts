import { play, prefersStillness } from './motion';

const NOISE = '#%&/<>+=0147';
const running = new WeakSet<Element>();

const noise = () => NOISE[Math.floor(Math.random() * NOISE.length)];

/**
 * Shows an element's text as noise, then locks it in from left to right.
 * Use it on headings and links set in the monospaced font, so nothing shifts.
 */
export async function scramble(el: HTMLElement, duration = 500): Promise<void> {
  if (prefersStillness() || running.has(el)) return;
  running.add(el);

  // Only text nodes change, so line breaks and nested markup survive.
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: { node: Text; text: string }[] = [];
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    nodes.push({ node, text: node.data });
  }

  // Screen readers get the real words while the letters are changing.
  const hadLabel = el.hasAttribute('aria-label');
  if (!hadLabel) {
    el.setAttribute('aria-label', (el.textContent ?? '').replace(/\s+/g, ' ').trim());
  }

  await play(duration, (progress) => {
    for (const { node, text } of nodes) {
      const locked = Math.floor(text.length * progress);
      node.data =
        text.slice(0, locked) + text.slice(locked).replace(/\S/g, noise);
    }
  }, 80);

  if (!hadLabel) el.removeAttribute('aria-label');
  running.delete(el);
}
