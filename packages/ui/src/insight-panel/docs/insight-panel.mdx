# Insight Panel

A **panel**: a bordered container with a heading, category filter chips, and a scrollable stack of insight rows. Use it when a whole feed of insights needs browsing in one place. Contrast with [`insight-card`](#/docs/insight-card) (a single prominent insight) and [`insight-list`](#/docs/insight-list) (dense rows without header, filters, or scrolling).

## Installation

```bash
npx shadcn@latest add @kumi/insight-panel
```

## Usage

```tsx
import { InsightPanel } from "@kumi/ui/insight-panel"

export function Example() {
  return (
    <InsightPanel
      title="Insights"
      items={[
        { id: "i1", title: "Retries rose", category: "risk", confidence: 87, time: "08:42" },
      ]}
      onSelect={(item) => {}}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `subtitle` | string | `"Insights"` / — | Panel heading and subline. |
| `items` | `InsightPanelItem[]` | — | `{ id, title, description?, category?, confidence?, time?, source? }`. |
| `filter` / `defaultFilter` | string | `"all"` | Controlled or initial category filter. |
| `onFilterChange` | (filter) => void | — | Fired on chip clicks. |
| `selectedId` / `onSelect` | string / (item) => void | — | Row selection state. |
| `emptyLabel` | string | `"No insights in this category."` | Shown when the filter matches nothing. |
| `variant` | `"default" \| "quiet"` | `"default"` | Surface treatment. |
| `className` | string | — | Merged onto the root `<section>`. |

Filter chips are derived from the item categories (plus `All`) and show per-category counts.

## Accessibility

- Chips are toggle buttons (`aria-pressed`) inside a labelled group.
- Rows are buttons with visible focus rings; selection is `aria-pressed` and a brand hairline, never colour alone.
- Confidence and timestamps are dotmatrix text, not icons.

## Motion

- Colour transitions only (`--ease-snappy`), reduced-motion safe. Scrolling is native.

## Motion & touch

- Filter chips and rows are at least 44px tall with 150ms `--ease-snappy` press feedback; filtered rows re-stage once with `s02-list-in` (≤300ms stagger) and the list scrolls inside its own container (`overscroll-contain`).
- `--brand` appears only on the selected row's icon beside its printed title and CONF percentage; colour is never the only signal.
- The example autoplays filter + selection every 2.6s, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.

## When to use

- An inbox-like feed of insights that a user filters and picks from.

## When not to use

- A single insight — use `insight-card`. Dense navigation rows — use `insight-list`.
- Do not nest cards inside the rows; rows stay flat `bg-muted/35` wells.
