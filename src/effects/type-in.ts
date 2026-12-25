import { play, prefersStillness } from './motion';

/**
 * Types a line out behind a block cursor. The untyped part stays in the page,
 * only transparent, so the layout never moves and screen readers get all of it.
 * The line is hidden straight away, and typing starts once `after` resolves.
 */
export async function typeIn(
  el: HTMLElement,
  after: Promise<void> = Promise.resolve(),
  msPerCharacter = 28,
): Promise<void> {
  if (prefersStillness()) return;

  const text = el.textContent ?? '';
  const typed = document.createTextNode('');
  const cursor = document.createElement('span');
  const rest = document.createElement('span');
  cursor.style.background = 'currentColor';
  rest.style.color = 'transparent';
  rest.textContent = text;
  el.replaceChildren(typed, cursor, rest);

  await after;
  await play(text.length * msPerCharacter, (progress) => {
    const count = Math.floor(text.length * progress);
    typed.data = text.slice(0, count);
    cursor.textContent = text.slice(count, count + 1);
    rest.textContent = text.slice(count + 1);
  });

  el.textContent = text;
}
