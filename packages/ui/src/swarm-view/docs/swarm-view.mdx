# Swarm View

Full swarm roster with status filter chips, built on `AgentRosterItem`. Filtering restages the visible rows instead of swapping them silently.

## Installation

```bash
npx shadcn@latest add @kumi/swarm-view
```

## Usage

```tsx
import * as React from "react"
import { SwarmView } from "@kumi/ui/swarm-view"

export function SwarmViewDemo() {
  const [selected, setSelected] = React.useState("Researcher")
  return (
    <SwarmView
      title="Launch swarm"
      selectedName={selected}
      onSelect={(member) => setSelected(member.name)}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Swarm"` | Heading and accessible roster name. |
| `members` | `AgentRosterItemData[]` | four demo members | Roster rows. |
| `selectedName` | `string` | — | Highlighted row. |
| `filter` / `defaultFilter` | `"all" \| "active" \| "waiting" \| "done"` | `"all"` | Controlled or initial filter. |
| `showFilter` | `boolean` | `true` | Hides the chip row when false. |
| `onFilterChange` / `onSelect` | `(filter) => void` / `(member) => void` | — | Change callbacks. |
| `variant` / `size` | `"default" \| "panel" \| "quiet"` / `"sm" \| "md" \| "lg"` | `default` / `md` | Surface and density. |

## Motion

- The roster staggers in (`s02-list-in`, ≤ 290ms) and restages when the filter changes (the list is keyed by the active filter).
- Filter chips tween background, color and shadow over 200ms with `active:scale-[0.96]` press feedback.
- The active/total counter rolls on change; the empty note pops in.
- `prefers-reduced-motion` collapses every tween to its end state.

## Accessibility

- Filter chips are pressed-state buttons in a labelled group, reachable with Tab and operable with Enter/Space.
- Rows come from `AgentRosterItem` (buttons with visible focus); status is carried by text.
- The roster is a labelled list and remains readable at 390px (chips wrap, rows truncate).

## When to use

- Browsing a swarm with a filter when you need the full roster, not just aggregates.

## When not to use

- For a compact summary use `swarm-status`; for a tile board use `swarm-grid`.
