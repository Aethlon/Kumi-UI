# Test Results Card

Per-test rows with pass, fail, and skip states, durations, failure messages, and built-in All/Passed/Failed/Skipped filtering.

## Installation

```bash
npx shadcn@latest add @kumi/test-results-card
```

## Usage

```tsx
import { TestResultsCard } from "@kumi/ui/test-results-card"

<TestResultsCard
  tests={[{ id: "t1", name: "renders gutter numbers", state: "pass", duration: "812ms" }]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tests` | `TestResultsCardTest[]` | — | `{ id, name, state, duration?, error? }` rows |
| `title` | string | `"Test results"` | Panel heading |
| `filterable` | boolean | `true` | Show the All/Passed/Failed/Skipped chip row |
| `variant` | `"card" \| "plain"` | `"card"` | Card chrome or flat well |
| `density` | `"default" \| "compact"` | `"default"` | Panel padding |

## Variants

- `variant`: `card` or `plain`.
- `density`: `compact` for sidebars.

## Accessibility

- Filter chips are real buttons with `aria-pressed` and a visible focus ring; they are reachable by `Tab` and activatable with `Enter`/`Space`, with 44px touch targets.
- Every row state icon is exposed as an image named Passed/Failed/Skipped, and tinted state plates carry meaning beyond colour.
- The `Np · Nf · Ns` summary is a polite live region; test names render in the mono (dotmatrix) face.

## Motion

- The row list remounts per filter, staging rows in with the `s02-list-in` stagger (≤290ms total).
- The summary rolls in on change (keyed 240ms tween) and rows ease their hover tint over 150ms.
- Long result lists scroll inside `max-h-80` with `overscroll-contain`; `prefers-reduced-motion` collapses every tween to its end state.

## Do / Don't

- Do pass the runner's exact test names and durations.
- Don't overload `error` with stack traces — one-line summaries read better; link out for full logs.

## Related

- [`test-run-panel`](#/docs/test-run-panel) — Suite-level progress above per-test rows
- [`lint-result-card`](#/docs/lint-result-card) — Lint findings with severities
