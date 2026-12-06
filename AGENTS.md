# AGENTS.md

## ui-sdk

Before using ui-sdk, follow the `ui-sdk` skill if it's installed (`.agents/skills/ui-sdk/`, also copied to `.claude/skills/ui-sdk/`), and read `node_modules/@ui-sdk/react/docs/llms.txt`.

To build a new component, also search `node_modules/@ui-sdk/react/docs/core.md` by heading (it's large, so don't read it whole), and read `rendering.md` next to it.

The default ui-sdk styles are imported once in `src/app/layout.jsx` (`@ui-sdk/core/web.css`). They sit in the `ui-sdk` cascade layer, so the site's own styles in `src/index.css` win over them.

The site draws its own look, so `src/index.css` has a small "ui-sdk parts" block of zero-specificity rules that take back web.css's defaults on the parts the site uses (`.hit`, `.more`, `.copy`, `.drop`). When you use a new ui-sdk part with the site's own styling, add its class there too. The expanding rows and the bio use `Collapsible`; their panel animation is the `.drop` rules, keyed on `data-starting-style` and `data-ending-style`.
