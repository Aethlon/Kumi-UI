# Testing standard

Four layers. Each layer proves something the others cannot; passing one
never substitutes for another. Current tooling: Vitest + RTL (unit and
co-located smoke suites). axe-core and Playwright are not installed yet; the
accessibility and visual layers are documented targets, not current gates.
See root `AGENTS.md` for commands.

## Layers

| Layer | Tool | Location | Covers | Does not cover |
| --- | --- | --- | --- | --- |
| Unit | Vitest + Testing Library | `<slug>.test.tsx` beside source (298 files) | Example render, aria-reference resolution, plus hand-written interaction/focus suites | Layout pixels, real browser behavior |
| Accessibility | axe-core inside unit suite | same file (`render` + axe assertion) | Automated WCAG violations (planned: axe is not a dependency yet) | Screen reader quality, focus order (manual) |
| Integration | Vitest/RTL cross-component + Playwright flows | `tests/` in repo root | Blocks composed from `ui`, theme toggling, multi-component flows | Single-component internals |
| Visual | Playwright screenshots | `tests/visual/` + `packages/ui/<slug>/examples/` | Light/dark rendering, breakpoints, regression snapshots | Behavior, semantics |

Registry output is covered by validation plus a smoke install (see
[registry-standard.md](./registry-standard.md)), not by visual tests.

## Naming and style

| Rule | Example |
| --- | --- |
| File | `<slug>.test.tsx` co-located with `<slug>.tsx` |
| Visual spec | `<slug>.visual.spec.ts` under `tests/visual/` |
| Describe block | component name: `describe("Button", ...)` |
| Test titles | Behavior, not implementation: `"closes on Escape and restores focus"` |
| Queries | role/label/text first; test ids only where no accessible query exists |
| Interaction | user-event (typing, clicking, tabbing); no direct DOM event dispatch |
| A11y assertion | generated suites assert `aria-labelledby` / `aria-describedby` targets resolve; add axe when it lands |

## Fixtures

- Prefer the component's own `examples/*.tsx` as fixtures — the same code
  consumers copy is the code under test.
- Shared fixtures live in `tests/fixtures/`; they are deterministic (fixed
  data, fixed dates) and make no network calls.
- Time/randomness are seeded or faked explicitly; a test that needs the
  network or wall-clock luck belongs in Playwright with a stubbed route.

## Required evidence before merge

| Check | Evidence |
| --- | --- |
| Type safety | `typecheck` passes (0 errors) |
| Lint | `lint` passes (0 errors) |
| Unit | `test` passes: the folder's co-located suite plus the shared suites |
| Visual | Planned: Playwright baseline updates arrive with the PR and a stated reason |
| Library build | `build:lib` passes; `dist/index.css` contains any new classes |
| Registry | registry build + validation passes when metadata changed |
| UI change | Screenshot or short recording in the PR description |

## Failure policy

- No skipped tests and no `.only` reaching `main`.
- A flaky test is a bug: fix it or quarantine it with a linked issue in the
  same PR — silent retries are not a fix.
- Baseline (screenshot) updates require reviewer eyes on the diff image;
  blanket `--update-snapshots` without inspection is rejected.
- A failing axe violation blocks merge until fixed or the component's
  `status` is downgraded with a docs note (see accessibility.md).
