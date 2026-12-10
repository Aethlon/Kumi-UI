# Test Run Panel

Suites with pass/fail counts, a per-suite progress bar, and an overall progress summary. Fully controlled: pass `running` while a run is in flight and `onRerun` to wire the re-run button.

## Installation

```bash
npx shadcn@latest add @kumi/test-run-panel
```

## Usage

```tsx
import { TestRunPanel } from "@kumi/ui/test-run-panel"

<TestRunPanel
  suites={[{ id: "unit", name: "unit", passed: 118, failed: 2, skipped: 1 }]}
  onRerun={() => queueRun()}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `suites` | `TestRunPanelSuite[]` | — | `{ id, name, passed, failed, skipped?, total?, state?, duration? }` |
| `title` | string | `"Test run"` | Panel heading |
| `running` | boolean | `false` | Shows spinner, "running" badge, and disables Re-run |
| `onRerun` | `() => void` | — | Shows the Re-run button when provided |
| `variant` | `"card" \| "plain"` | `"card"` | Card chrome or flat well |
| `density` | `"default" \| "compact"` | `"default"` | Panel padding |

## Variants

- `variant`: `card` or `plain`.
- `density`: `compact` for sidebars.

## Accessibility

- Overall and per-suite progress bars carry text labels (`118 of 121 tests passed`); counts are dotmatrix text, not colour alone.
- The spinner is `motion-safe:animate-spin` only; progress transitions follow the global reduced-motion collapse.
- Re-run is a real `Button`; while `running` it is disabled with "Running…" text.

## Motion

- Suite rows stage in on mount (`s02-list-in`, ≤290ms total) with a per-suite progress fill that tweens on `--ease-smooth`.
- State hues live on indicators only: a status dot (emerald passing, rose failing, sky running, muted pending) with an accessible state name, and a matching bar-segment tone; every state also has a printed count or badge word.
- The overall percentage rolls in on change (keyed 240ms tween) and the badge dot eases between tones; long runs scroll inside `max-h-72` with `overscroll-contain`.
- `prefers-reduced-motion` collapses every tween to its final state.

## Do / Don't

- Do pass `total` for suites still in flight so progress is honest.
- Don't fake counts — derive them from the runner result you report.

## Related

- [`test-results-card`](#/docs/test-results-card) — Per-test rows behind the suites
- [`pr-status`](#/docs/pr-status) — CI checks list
