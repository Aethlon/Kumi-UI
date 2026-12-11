# Signal List

A **list** of metric signals as dense rows: status dot, label, polarity-aware delta, a compact sparkline, and the current value. Use it to scan many signals at once; use [`signal-card`](#/docs/signal-card) when one signal deserves a full tile.

## Installation

```bash
npx shadcn@latest add @kumi/signal-list
```

## Usage

```tsx
import { SignalList } from "@kumi/ui/signal-list"

export function Example() {
  return (
    <SignalList
      items={[
        {
          id: "s1",
          label: "Checkout latency",
          value: "184",
          unit: "ms p95",
          delta: -8.2,
          invertDelta: true,
          status: "healthy",
          data: [240, 228, 221, 210, 198, 184],
        },
      ]}
      onSelect={(item) => {}}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `SignalListItem[]` | — | `{ id, label, value, unit?, delta?, invertDelta?, status?, data? }`. |
| `selectedId` | string | — | Id of the highlighted row (`aria-current`). |
| `onSelect` | (item) => void | — | Fired when a row is activated. |
| `emptyLabel` | string | `"No signals to show."` | Shown when `items` is empty. |
| `ariaLabel` | string | `"Signals"` | Accessible name for the `<ul>`. |
| `variant` | `"default" \| "quiet"` | `"default"` | Surface treatment. |

Rows without `data` simply omit the sparkline; the sparkline column hides below 360px so the value always fits at mobile widths.

## Accessibility

- Rows are native buttons with visible inset focus rings and `aria-current` on selection.
- Status is a dot plus the delta/status text beneath the label — colour is never the only signal.
- Sparklines are labelled `"<label> trend"` and are reduced-motion safe.

## Motion

- Background transitions ease (`--ease-snappy`) with a press tint and settle; sparkline animation collapses under reduced motion. Status is also spelled out for assistive tech, not colour alone.

## When to use

- Signal sidebars, monitoring strips, and detail panes listing sibling metrics.

## When not to use

- One hero metric — use `signal-card`.
- Comparing movement across a period with sorting — use `trend-panel`.
