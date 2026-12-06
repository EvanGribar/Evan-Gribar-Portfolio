# Evan Gribar — Portfolio

My professional portfolio focused on business technology, operations, and strategy.

**Website:** https://evan-gribar-portfolio.vercel.app/

## Local development

```sh
npm ci
npm run dev
```

Check lint, tests and the production build (CI runs all three):

```sh
npm run lint
npm test
npm run build
```

## Layout

- `src/content.js` holds all of the site's copy, including the header status items.
- `src/app/` is the Next.js App Router: `layout.jsx`, `page.jsx`, `globals.css`, and the favicon and Open Graph image files.
- `src/components/` holds the page (`Home.jsx`) and its parts: the header status, the About row, and the expanding and link rows.
- `src/lib/weather.js` reads the header's weather, wind and sun times from Open-Meteo (free, no API key).

The site is deployed on Vercel; `vercel.json` sets the Next.js framework preset. UI components come from [ui-sdk](https://ui-sdk.dev); see `AGENTS.md` before using it. The authoring skills under `.agents/skills/` (Codex) and `.claude/skills/` (Claude) are not runtime dependencies.

## Releases

Use Conventional Commit titles for squash merges into `main`. Release Please
opens or updates a release pull request when there are changes such as `fix:`
(patch), `feat:` (minor), or `feat!:` (major). Merging that pull request publishes
a version tag and GitHub release with the updated changelog.
