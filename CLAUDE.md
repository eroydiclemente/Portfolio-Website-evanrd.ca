# Project rules

Evan's software engineering portfolio, published at evanrd.ca. Lead with software, not hardware or robotics.

## Commands

- `npm run dev`, `npm run check`, `npm run build`
- Run `check` and `build` before opening a pull request.

## Rules

- Motion: scramble, flip or type in. Never fade, slide or bounce. See `docs/design.md`.
- Every effect goes in `src/effects/`, respects `prefers-reduced-motion`, and leaves real text in the HTML.
- Colours, fonts and sizes come from `src/styles/tokens.css`. Don't hard-code them in components.
- Departure Mono sizes are multiples of 11px. Orange is for tiny details only.
- Projects are Markdown files in `src/content/projects/`. Adding one must not require touching effects or layout code.
- Don't invent facts about Evan, projects, numbers or results. Ask when something is missing.
- `main` holds the live version. Work on a branch, one piece per pull request, with screenshots of visual changes.
- Never commit passwords, hosting details or `dist/`.
