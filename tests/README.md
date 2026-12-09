# Tests

Test suites for the Kumi component library. Everything runs under
**Vitest 5 + jsdom + React Testing Library**, driven by the root
`vitest.config.ts`.

There are two roots for tests:

- **`tests/`** — cross-cutting suites and the repository contract guard.
- **`packages/ui/src/<slug>/`** — unit tests co-located with the component
  they cover.

Both are picked up by `test.include`
(`tests/**/*.test.tsx` and `packages/ui/src/**/*.test.tsx`).

## Layout

| Location | Kind | What it proves |
| --- | --- | --- |
| `tests/architecture.test.tsx` | Repository contract guard (node env) | Filesystem assertions that fail the build on a structural regression: every `packages/ui/src/<slug>/` folder exposes `<slug>.tsx` + `index.ts` + `registry.json`; every `registry.json` agrees with its folder (name, `registry:ui`, files, capabilities); package sources never import the app alias (`@/...`) and resolve foundations only through `@kumi/*`; every legacy `src/components/ui/*.tsx` is a pointer into `packages/ui`. Fast, deterministic, no rendering. |
| `tests/*.test.tsx` (flat) | Cross-cutting suites | Whole-library sweeps that span many components at once (`smoke.test.tsx`, `interactions.test.tsx`). Keep cross-cutting suites here, not in component folders. |
| `packages/ui/src/<slug>/<slug>.test.tsx` | Component smoke / unit | Every folder ships one. Generated files render the canonical example from `examples/` and check that `aria-labelledby` / `aria-describedby` references resolve; `button`, `dialog` and `switch` carry hand-written interaction and focus suites. |
| `tests/accessibility/` | Planned stub | axe-core scans and keyboard/focus checks (see its README). |
| `tests/visual/` | Planned stub | Playwright screenshot baselines (see its README). |
| `tests/integration/` | Planned stub | RTL composed, multi-component flows (see its README). |
| `tests/setup.ts` | Shared setup | `@testing-library/jest-dom` matchers, RTL `cleanup`, and the jsdom stubs (matchMedia, ResizeObserver, pointer capture, clipboard) that Base UI needs. Wired via `test.setupFiles`. |

The `accessibility/`, `visual/`, and `integration/` directories currently
hold only intent READMEs — no runner lands until each subdirectory's entry
criteria are met.

## Commands

```bash
npm test                                              # full suite (vitest run)
npx vitest run tests/architecture.test.tsx            # repository contract guard only
npx vitest run packages/ui/src/button/button.test.tsx # a single component unit
npx vitest run --reporter=dot                          # compact CI-style output
```

`npm test` runs the whole include set (cross-cutting suites, the architecture
guard, and every co-located component test). The architecture guard is the one
suite that must stay green regardless of in-flight component work — run it on
its own when you only touched structure, config, or package boundaries.

## Rules

- **A component PR ships its test.** Any change to
  `packages/ui/src/<slug>/<slug>.tsx` must add or update
  `packages/ui/src/<slug>/<slug>.test.tsx` in the same PR. A component does
  not merge without a co-located test.
- Component tests import from `./<slug>` (or `@kumi/ui/<slug>`) and query by
  role/label/text first; test ids only where no accessible query exists.
- Nothing in `packages/ui/` imports from the app — the architecture guard
  enforces "no `@/` imports" and a `@kumi/*`-only foundation allowlist.
- Cross-cutting suites stay flat under `tests/`. Only move a suite into a
  subdirectory once that subdirectory's runner and entry criteria exist.
- No `.only` or skipped tests on `main`; screenshot/axe fixtures regenerate
  deliberately and their diffs are reviewed, never auto-approved.
