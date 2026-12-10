# Tips panel

Actionable improvement cards that transition cleanly to done, with a live applied-count meter.

## Installation

```bash
npx shadcn@latest add @kumi/tips-panel
```

## Usage

```tsx
import { TipsPanel } from "@kumi/ui/tips-panel"

export default function TipsPanelDemo() {
  return (
    <TipsPanel
      onApply={(id) => console.log("applied", id)}
      tips={[
        { id: "t1", title: "Pin retry budget", description: "Limit fallback chains to 3 hops to keep p95 under 800 ms.", actionLabel: "Apply cap" },
        { id: "t2", title: "Mask secrets", description: "Redact tokens before trace spans leave sandbox.", actionLabel: "Enable rule" },
        { id: "t3", title: "Cache embeddings", description: "Deduplicate repo reads across worker shards.", actionLabel: "Turn on" },
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tips` | `TipItem[]` | - | Cards with `id`, `title`, `description` and `actionLabel` |
| `title` | `string` | `"Quick improvements"` | Section label and accessible name |
| `onApply` | `(id: string) => void` | - | Called when a tip is applied (not when it is undone) |
| `className` | `string` | - | Merged after component classes |

## States

- Applying a tip swaps the button to a checked `Done` state (`aria-pressed="true"`) and dims the card; clicking again undoes it.
- The header meter is a real `progressbar` (`aria-valuenow`) plus a printed `n/total applied` count, so status never relies on color alone.
- The emerald fill is an indicator only; the count carries the same meaning in words.

## Accessibility

- Cards stay in reading order at 390px (`grid-cols-1` below `sm`); nothing overflows.
- Every action is a real button with a visible focus-visible ring and a 44px touch target on phones.
- The count is a polite live region, so applying a tip is announced without stealing focus.

## Motion

- Cards stagger in once on mount (`s02-list-in`, ≤290ms total).
- The progress fill tweens its width over 300ms `--ease-smooth`; the check pops in with `s02-check-pop` and the trailing arrow nudges 2px over 150ms `--ease-snappy`.
- `prefers-reduced-motion: reduce` collapses every tween to its final state; data is never gated behind animation.
