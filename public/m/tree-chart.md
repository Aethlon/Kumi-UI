# Tree Chart

An indented, expandable tree with connector rules, child-count badges on
collapsed branches and a dotmatrix value readout per row. Rows are
`treeitem`s; chevrons expand and collapse, clicking a row selects it.

## Installation

```bash
npx shadcn@latest add @kumi/tree-chart
```

## Usage

```tsx
import { TreeChart } from "@kumi/ui/tree-chart"

<TreeChart
  data={[
    {
      id: "src",
      label: "src",
      value: 128,
      children: [{ id: "ui", label: "ui", value: 86 }],
    },
  ]}
/>
```

## API

- `data` — `TreeChartNode[]`: `{ id, label, sublabel?, value?, children? }`.
- `expandedIds` / `defaultExpandedIds` / `onExpandedChange(ids)` — expansion state (defaults to fully expanded).
- `selectedId` / `defaultSelectedId` / `onSelectionChange(id, node)` — selection state.
- `formatValue(value)` — formats the right-hand dotmatrix readout.
- `variant` — `default` | `quiet`. `size` — `sm` | `md`.

## Accessibility

- The forest is `role="tree"`; toggles expose `aria-expanded`, rows expose `aria-selected`, and every control is a native button with a visible focus ring.
- Keyboard: `Tab` moves through toggles and rows; `Enter`/`Space` activates. Collapsed child counts are announced via the badge text inside the row label.

## Motion

- Chevron rotation is an eased snappy tween that collapses under `prefers-reduced-motion`.

## When to use

- File trees, metric breakdowns, nested categories with values.

## When not to use

- People hierarchies — use `organization-chart`. Free-form relations — use `network-graph`.
