# Accessibility tests (planned)

Intent: automated a11y coverage for every shipped component using
**axe-core** under Vitest + jsdom.

Planned coverage:

- axe scans (zero violations) for each component in its primary variants
  and states (dark + light where token-dependent).
- Keyboard operability: tabs, arrows, escape, enter/space activation for
  composite widgets (menus, dialogs, comboboxes, sliders).
- Focus-visible ring presence (`focus-visible:ring-3 ring-ring/50` per
  AGENTS.md) and focus trapping in overlays.
- `prefers-reduced-motion` behaviour for animated components.

Entry criteria: add `axe-core` (and `@testing-library/jest-dom` matchers
already present) as devDependencies, extend `vitest.config.ts` include
globs, and land a small pilot suite (e.g. Button, Dialog, Tabs) before
rolling out to all 298 components.
