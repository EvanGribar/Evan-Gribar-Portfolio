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

The site is a Next.js app (App Router, `src/app/`) deployed on Vercel; `vercel.json` sets the Next.js framework preset. UI components come from [ui-sdk](https://ui-sdk.dev); see `AGENTS.md` before using it. Visual demo source lives under `src/demos/` and `src/stageshow/`; authoring tools under `.agents/skills/` (Codex) and `.claude/skills/` (Claude) are not runtime dependencies.

## Releases

Use Conventional Commit titles for squash merges into `main`. Release Please
opens or updates a release pull request when there are changes such as `fix:`
(patch), `feat:` (minor), or `feat!:` (major). Merging that pull request publishes
a version tag and GitHub release with the updated changelog.
