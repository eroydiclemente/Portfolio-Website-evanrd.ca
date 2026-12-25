# evanrd.ca

My software engineering portfolio, coming soon to [evanrd.ca](https://evanrd.ca). It's an ASCII-inspired site where text scrambles, sections flip like pixels, and an app opens up to show its interface, API and database.

![The coming soon page: my name in large pixel letters above a jagged skyline made of characters](docs/screenshots/coming-soon.png)

## How it works

The site behaves like one machine made of text characters. A character screen can't fade or bounce, it can only swap one character for another, so every animation is a version of that swap:

| Move | Used for | Code |
| --- | --- | --- |
| **Scramble** | Headings and links | [`scramble.ts`](src/effects/scramble.ts) |
| **Type in** | Short lines where the site "talks" | [`type-in.ts`](src/effects/type-in.ts) |
| **Flip** | Big changes, like the skyline above | [`skyline.ts`](src/effects/skyline.ts) |

The effects are plain TypeScript with no animation library. Visitors who have animations turned off on their device see the finished page straight away.

It's built with [Astro](https://astro.build), which turns the project into plain HTML, CSS and JavaScript that any web host can serve. The reasoning behind the design is in [docs/design.md](docs/design.md).

## Run it

You need Node.js 22.23.4 or newer.

```sh
npm install
npm run dev      # local site at http://localhost:4321
npm run check    # type check
npm run build    # finished site in dist/
```

## Where things live

```
docs/                    design decisions and screenshots
public/                  files served as they are, like the icon
src/content/projects/    one Markdown file per project
src/effects/             the animations
src/layouts/             the shared page frame
src/pages/               one file per page
src/styles/tokens.css    every colour, font and size
```

To add a project, copy `src/content/projects/_template.md`, rename it and fill it in. Projects will show on the site once the project pages are built.

## Progress

- [x] Project setup and a coming soon page
- [ ] Publishing to evanrd.ca
- [ ] Every section with real content
- [ ] The character divider between sections
- [ ] The app that opens up into its layers
- [ ] Project pages
- [ ] Phones, speed, accessibility and link previews

Built with help from [Claude](https://claude.ai).
