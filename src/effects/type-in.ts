import { play, prefersStillness } from './motion';

/**
 * Types a line out behind a block cursor. The untyped part stays in the page,
 * only transparent, so the layout never moves and screen readers get all of it.
 */
export async function typeIn(el: HTMLElement, msPerCharacter = 28): Promise<void> {
  if (prefersStillness()) return;

  const text = el.textContent ?? '';
  const typed = document.createTextNode('');
  const cursor = document.createElement('span');
  const rest = document.createElement('span');
  cursor.style.background = 'currentColor';
  rest.style.color = 'transparent';
  el.replaceChildren(typed, cursor, rest);

  await play(text.length * msPerCharacter, (progress) => {
    const count = Math.floor(text.length * progress);
    typed.data = text.slice(0, count);
    cursor.textContent = text.slice(count, count + 1);
    rest.textContent = text.slice(count + 1);
  });

  el.textContent = text;
}
