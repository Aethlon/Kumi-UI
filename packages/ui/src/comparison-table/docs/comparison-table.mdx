# Comparison Table

Features as rows, options as columns, built on the shared Table primitives. Booleans render as check (included), cross (not included) or dash (not applicable) glyphs with screen-reader words beside them; strings and numbers render as text. The highlighted column is badged "Recommended" and tinted, consecutive rows sharing a `group` get a spanning group header, and cells report their typed value on selection. The table scrolls horizontally inside the card at narrow widths.

## Installation

```bash
npx shadcn@latest add @kumi/comparison-table
```

## Usage

```tsx
import { ComparisonTable } from "@kumi/ui/comparison-table"

export default function ComparisonTableDemo() {
  return (
    <ComparisonTable
      label="Plan comparison"
      columns={[
        { id: "starter", label: "Starter", sublabel: "$29/mo" },
        { id: "pro", label: "Pro", sublabel: "$99/mo", highlight: true },
        { id: "enterprise", label: "Enterprise", sublabel: "Custom" },
      ]}
      rows={[
        { id: "sso", label: "SSO / SAML", group: "Security", values: [false, true, true] },
        { id: "storage", label: "Storage", group: "Core", values: ["10 GB", "200 GB", "2 TB"] },
      ]}
    />
  )
}
```

## API

| Prop | Type | Notes |
| --- | --- | --- |
| `columns` | `ComparisonColumn[]` | `{ id, label, sublabel?, highlight? }` options across the top. |
| `rows` | `ComparisonRow[]` | `{ id, label, group?, values }`; one value per column. |
| `featureHeader` | `string` | First-column header. Defaults to "Feature". |
| `label` | `string` | Visible label and table summary. |
| `onCellSelect` | `(selection) => void` | Fired with feature, column and the typed value. |

Values: `true` check, `false` cross, `null` dash, anything else printed as text (numbers in dotmatrix).

## Accessibility

- Every cell is a button named "feature, plan: Included / Not included / Not applicable / value".
- Check/cross/dash glyphs carry `role="img"` labels, so meaning is never icon-only.
- A screen-reader caption lists plans, feature count and the glyph key.

## Motion

- Cell hover/selection transitions use 150ms eased tweens and collapse under `prefers-reduced-motion`.

## When to use

- Pricing and feature matrices where included/not-included reads at a glance.

## When not to use

- For numeric rollups with totals - use `pivot-table`.
- For heatmap intensity - use `matrix-table`.

## Interaction

- Value cells are 44px toggle buttons with hover, focus and press feedback and a `data-selected` ring. The selection readout stages in with a grid-rows reveal; data rows fade in with a capped stagger. Check, cross and dash glyphs always pair with accessible words.
