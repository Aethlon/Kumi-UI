# Visual regression tests (planned)

Intent: **Playwright screenshot baselines** for components in a real
browser, catching layout, token, and typography regressions that jsdom
cannot see.

Planned approach:

- Serve the showcase/docs app (root Vite dev server) and screenshot one
  canonical render per component (plus dark/light variants).
- Fixed viewport, fonts loaded, animations frozen
  (`prefers-reduced-motion` enforced) for deterministic captures.
- Baselines committed under a `__snapshots__/` folder; diffs reviewed in
  PRs, never auto-approved.

Entry criteria: add `@playwright/test` as a devDependency with a dedicated
`playwright.config.ts` at the repo root, a `webServer` block pointing at
the Vite dev server, and a pilot over core primitives (Button, Card,
Input, Dialog) before widening coverage.
