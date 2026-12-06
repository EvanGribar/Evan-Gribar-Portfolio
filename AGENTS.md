# AGENTS.md

## ui-sdk

Before using ui-sdk, follow the `ui-sdk` skill if it's installed (`.agents/skills/ui-sdk/`, also copied to `.claude/skills/ui-sdk/`), and read `node_modules/@ui-sdk/react/docs/llms.txt`.

To build a new component, also search `node_modules/@ui-sdk/react/docs/core.md` by heading (it's large, so don't read it whole), and read `rendering.md` next to it.

The site draws its own look, so `src/app/layout.jsx` imports only `@ui-sdk/core/layer.css` (the few rules server-rendered parts need, in the `ui-sdk` cascade layer), not the 87 KB `web.css` default theme. A new ui-sdk part gets no default look: style it in `src/app/globals.css`. The expanding rows and the bio use `Collapsible`; their panel animation is the `.drop` rules, keyed on `data-starting-style` and `data-ending-style`.

## Project layout

All copy lives in `src/content.js`; keep components presentational. The page is `src/components/Home.jsx`, a server component built from `Rows.jsx` (groups, link rows, labels; server-rendered) and the client components `Status.jsx` (the cycling header status), `Bio.jsx` (the About row), `ExpandRow.jsx` (expanding rows and the shared `Drop` panel), `CopyButton.jsx` and `Seen.jsx`. Add `'use client'` only to parts that need state, effects or event handlers. Styles are one file, `src/app/globals.css`.

`src/app/page.jsx` fetches the header weather on the server and is regenerated at most every 15 minutes (`revalidate`); the browser only calls Open-Meteo when that is missing or stale. Inter is self-hosted with `next/font/local` from `src/app/fonts/inter-latin.woff2`, the exact file Google Fonts serves.

Run `npm run lint`, `npm test` and `npm run build` before opening a pull request. Tests mock `fetch`, so they never reach Open-Meteo.
