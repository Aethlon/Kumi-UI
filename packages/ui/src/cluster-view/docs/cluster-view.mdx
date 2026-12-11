# Cluster view

Cluster groups as a selectable card list beside a map-ish scatter, with a dotmatrix centroid readout.

## Installation

```bash
npx shadcn@latest add @kumi/cluster-view
```

## Usage

```tsx
import { ClusterView } from "@kumi/ui/cluster-view"

return (
  <ClusterView
    defaultSelectedId="support"
    clusters={[
      { id: "support", name: "Support", size: 214, centroid: { x: -0.62, y: 0.44 }, tone: "sky", description: "Login failures.", share: 0.57 },
      { id: "billing", name: "Billing", size: 128, centroid: { x: 0.52, y: 0.48 }, tone: "emerald", description: "Invoices and refunds.", share: 0.34 },
    ]}
  />
)
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `clusters` | `ClusterViewCluster[]` | — | Clusters in display order. |
| `heading` | `string` | `"Clusters"` | Panel heading. |
| `selectedId` / `defaultSelectedId` | `string` | — | Controlled or initial selection. |
| `onSelectCluster` | `(cluster) => void` | — | Called when a cluster card is selected. |
| `emptyMessage` | `string` | `"No clusters to show."` | Shown when `clusters` is empty. |

`ClusterViewCluster` is `{ id, name, size, centroid, tone?, description?, share? }` and composes `cluster-card`.

## Accessibility

- Cluster cards are toggle buttons (see `cluster-card`); selection is also printed in the readout.
- The map is labelled and decorative — every value on it also appears as text in the cards/readout.
- Non-selected groups dim by opacity only; their cards stay fully readable.

## Motion

- Group opacity transitions ease with `--ease-snappy` and collapse under reduced motion.

## When to use

- Comparing cluster sizes, shares and positions at a glance.

## When not to use

- Inspecting individual points — use `embedding-view`.

## Interaction

- State changes are tweened (150–300ms, `--ease-snappy` / `--ease-smooth`); reveals are staged and reads use printed words beside every colored indicator, never color alone.
- Bars, meters and progress fills transition their width; lists stagger once on mount (≤300ms total) and the final state always renders under `prefers-reduced-motion`.
- Interactive targets are at least 44px on touch screens, every hover state has a focus/active equivalent, and nothing overflows horizontally at 390px.
- The example is a living preview: a deterministic ~2.6s autoplay loop that pauses on hover/focus, hands over permanently on the first interaction, cleans up its timers on unmount, and stays static (user-driven) under `prefers-reduced-motion: reduce`.
