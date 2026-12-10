# PR Status

Checks list for a pull request with pass, fail, running, pending, and skipped states, plus an overall summary badge. Pass `onRerun` to show a re-run action the consumer wires to their CI.

## Installation

```bash
npx shadcn@latest add @kumi/pr-status
```

## Usage

```tsx
import { PrStatus } from "@kumi/ui/pr-status"

<PrStatus
  checks={[{ id: "ci", name: "CI / vitest", state: "pass", duration: "2m 14s" }]}
  onRerun={() => queueChecks()}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checks` | `PrStatusCheck[]` | — | `{ id, name, state, duration?, detail? }` rows |
| `title` | string | `"Checks"` | Panel heading |
| `onRerun` | `() => void` | — | Shows the "Re-run checks" button when provided |
| `variant` | `"card" \| "plain"` | `"card"` | Card chrome or flat well |
| `density` | `"default" \| "compact"` | `"default"` | Panel padding |

## Variants

- `variant`: `card` or `plain`.
- `density`: `compact` for sidebars.

## Accessibility

- Each state is an icon plus spelled-out text (`passed`, `failed`, `running`…); colour/background tints are never the only signal.
- The running spinner uses `motion-safe:animate-spin`, so it collapses under `prefers-reduced-motion`.
- The header summary is a polite live region, and the re-run control is a real `Button` with a visible focus ring, 44px tall on touch.

## Motion

- Rows cascade in once on mount (`s02-list-in`, ≤ 290ms).
- When a check changes state, its icon re-enters with a short eased rise and the row tints in with `--ease-snappy`; nothing loops except the running spinner while a check is actually running.

## Do / Don't

- Do update `state` values in place when CI reports back — the panel is fully controlled.
- Don't infer states from names; pass explicit `state` per check.

## Related

- [`pr-card`](#/docs/pr-card) — Summary card with checks progress
- [`test-run-panel`](#/docs/test-run-panel) — Suite-level test progress
