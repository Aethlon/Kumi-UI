# Cluster card

A single-cluster card with member count, centroid coordinates and population share in dotmatrix.

## Installation

```bash
npx shadcn@latest add @kumi/cluster-card
```

## Usage

```tsx
import { ClusterCard } from "@kumi/ui/cluster-card"

return (
  <ClusterCard
    name="Billing"
    size={128}
    centroid={{ x: 0.52, y: -0.18 }}
    tone="emerald"
    description="Invoices, refunds and seat billing questions."
    share={0.34}
    selected
    onSelect={() => selectCluster("billing")}
  />
)
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Cluster name. |
| `size` | `number` | — | Member count, shown as `n=…`. |
| `centroid` | `{ x, y }` | — | Centroid in −1…1 space, shown signed in dotmatrix. |
| `tone` | `ClusterTone` | `"sky"` | Reactive tone for the icon tile. |
| `description` | `string` | — | Supporting line under the name. |
| `share` | `number` | — | Population share 0–1, shown as a percent. |
| `selected` | `boolean` | `false` | Selected ring state. |
| `onSelect` | `() => void` | — | Makes the card a keyboard-accessible toggle button. |

## Accessibility

- With `onSelect`, the card is a button with `aria-pressed`, Enter/Space activation and a visible focus ring.
- Size, centroid and share print as text — tone colour is decorative support only.

## Motion

- Background and border transitions ease with `--ease-snappy`; reduced motion collapses them.

## When to use

- One cluster at a time: lists, pickers and detail headers.

## When not to use

- Whole-cluster maps — use `cluster-view`, which composes this card.

## Interaction

- State changes are tweened (150–300ms, `--ease-snappy` / `--ease-smooth`); reveals are staged and reads use printed words beside every colored indicator, never color alone.
- Bars, meters and progress fills transition their width; lists stagger once on mount (≤300ms total) and the final state always renders under `prefers-reduced-motion`.
- Interactive targets are at least 44px on touch screens, every hover state has a focus/active equivalent, and nothing overflows horizontally at 390px.
- The example is a living preview: a deterministic ~2.6s autoplay loop that pauses on hover/focus, hands over permanently on the first interaction, cleans up its timers on unmount, and stays static (user-driven) under `prefers-reduced-motion: reduce`.
