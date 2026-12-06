# Evan Gribar — Portfolio

My professional portfolio focused on business technology, operations, and strategy.

**Website:** https://evan-gribar-portfolio.vercel.app/

Project showcases are temporarily hidden from the site. Their source is retained for future use.

## Local development

```sh
npm ci
npm run dev
```

Run lint and build checks:

```sh
npm run lint
npm run build
```

Vercel uses the Next.js preset. A separate `npm run build:gh` command creates the static GitHub Pages export in `out/`. Visual demo source lives under `src/demos/` and `src/stageshow/`; authoring tools under `.agents/skills/` (Codex) and `.claude/skills/` (Claude) are not runtime dependencies.

## Releases

Use Conventional Commit titles for squash merges into `main`. Release Please
opens or updates a release pull request when there are changes such as `fix:`
(patch), `feat:` (minor), or `feat!:` (major). Merging that pull request publishes
a version tag and GitHub release with the updated changelog.
