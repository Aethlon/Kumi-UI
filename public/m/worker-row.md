# Worker row

Dense worker row with agent mark, current task, an optional progress hairline and a `worker-status` label.

## Installation

```bash
npx shadcn@latest add @kumi/worker-row
```

## Usage

```tsx
import { WorkerRow } from "@kumi/ui/worker-row"

export default function Demo() {
  return (
    <WorkerRow
      name="Builder"
      role="Implementation"
      task="settings.tsx"
      status="running"
      progress={62}
      meta="03:12"
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Worker display name |
| `role` | `string` | — | Short role shown beside the name |
| `task` | `string` | — | Current task, dotmatrix meta under the name |
| `status` | `WorkerStatusValue` | `idle` | Run state (shared `worker-status` vocabulary) |
| `progress` | `number` | — | 0–100; renders the hairline track when set |
| `meta` | `ReactNode` | — | Trailing dotmatrix meta such as elapsed time |
| `selected` | `boolean` | `false` | Paints the selected background and `aria-current` |
| `onSelect` | `(name: string) => void` | — | When given, the row is a real button |
| `disabled` | `boolean` | `false` | Disables the row button |
| `variant` | `default \| boxed \| quiet` | `default` | Row surface |
| `size` | `compact \| default` | `default` | Row height |

## Accessibility

- Selectable rows are native buttons: Tab to reach, Enter/Space to select, visible focus ring.
- Progress exposes `role="progressbar"` with value attributes; status is text, not colour alone.
- Transitions use `--ease-snappy` and stop under `prefers-reduced-motion`; rows keep a 44px touch height.

## Motion

- Selection and hover/press paint tween over 200ms; the selected row keeps its surface shadow.
- The progress hairline tweens its width over 500ms with `--ease-smooth`, and the percent rolls on change.
- Status changes tween the shared dot/label; `prefers-reduced-motion` collapses everything to the end state.

## When to use

- Roster and fleet lists where many workers must scan at a glance.

## When not to use

- A single worker with rich detail — use `worker-panel` instead.

## Related

- [`worker-status`](#/docs/worker-status) — Worker status
- [`worker-panel`](#/docs/worker-panel) — Worker panel
