# Insight List

A **list**: dense, divided rows for scanning many insights at once — confidence dot, title, one-line description, confidence %, and time. There is no heading, filter, or scroll region; embed it inside a page section or a panel of your own. For a single prominent insight use [`insight-card`](#/docs/insight-card); for heading + filters + scrolling use [`insight-panel`](#/docs/insight-panel).

## Installation

```bash
npx shadcn@latest add @kumi/insight-list
```

## Usage

```tsx
import { InsightList } from "@kumi/ui/insight-list"

export function Example() {
  return (
    <InsightList
      items={[
        { id: "i1", title: "Retries rose", confidence: 87, time: "08:42" },
      ]}
      onSelect={(item) => {}}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `InsightListItem[]` | — | `{ id, title, description?, category?, confidence?, time?, source? }`. |
| `selectedId` | string | — | Id of the highlighted row (`aria-current`). |
| `onSelect` | (item) => void | — | Fired when a row is activated. |
| `emptyLabel` | string | `"No insights to show."` | Shown when `items` is empty. |
| `ariaLabel` | string | `"Insights"` | Accessible name for the `<ul>`. |
| `variant` | `"default" \| "quiet"` | `"default"` | Surface treatment. |
| `className` | string | — | Merged onto the root `<ul>`. |

The status dot colour encodes confidence (high emerald, medium amber, low rose) but the percentage beside it carries the same information as text.

## Accessibility

- Rows are native buttons with visible inset focus rings and `aria-current` on the selected row.
- Confidence is always text; the dot is decorative (`aria-hidden`).

## Motion

- Background colour transitions only (`--ease-snappy`), reduced-motion safe.

## Motion & touch

- Rows are at least 44px tall with a 150ms `--ease-snappy` background/press tween (`active:scale-[0.98]`, cancelled under reduced motion); the list stages in once with `s02-list-in` (≤300ms stagger).
- The confidence dot always sits beside its printed percentage (plus an sr-only "confidence" label), so state never reads by colour alone.
- The example autoplays selection every 2.6s, pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.

## When to use

- Embedding a compact insight feed inside a larger surface, or as the clickable companion to a detail pane.

## When not to use

- Filtering or scrolling a long feed — use `insight-panel`.
- Long-form explanations — rows truncate; use `insight-card` for the selected item.
