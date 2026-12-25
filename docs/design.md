# Design decisions

## Motion

Things scramble, flip or type in. They never fade, slide or bounce.

- Each effect plays once, slowly enough to watch.
- Only headings and short labels scramble. Paragraphs are simply there, ready to read.
- When a page opens, its effects start together and finish one after another.
- With reduced motion turned on, the finished state shows immediately.
- Real text stays in the HTML, so the page reads correctly without JavaScript and with a screen reader.

## Colour and type

| Use | Value |
| --- | --- |
| Light background, and text on dark | `#EEEDE9` |
| Dark background | `#171717` |
| Text on light, and the faint words covering dark backgrounds | `#1F1F1E` |
| Accent, for tiny details only | `#FF4F00` |

- **Departure Mono** for headlines, labels and ASCII art. It's a pixel font, so sizes stay at multiples of 11px to keep its edges sharp.
- **Redaction** to enhance headlines, one part of a headline at a time.
- **Geist Sans** for body text.
- Light areas are plain. Dark areas are covered in slightly lighter words and characters.

All of these are set in [`src/styles/tokens.css`](../src/styles/tokens.css).

## Tools

- **Astro** outputs plain files, so the site runs on ordinary web hosting with no server.
- **TypeScript** in strict mode, checked on every pull request.
- **No animation or UI libraries.** The effects are small and specific to this site.
- Fonts are bundled with the site, so visitors' browsers make no requests to a font service.
