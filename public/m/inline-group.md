# Inline group

An inline row of items joined by a decorative separator (dot, slash, dash or hairline pipe) with configurable gap, alignment and wrapping.

## When to use

- Use it for compact fact lines: id, time, counts, status.
- Use `MetaRow` when the facts are key-value pairs; use `InlineGroup` for bare values.
- Do not use separators that carry meaning (for example breadcrumb `>` chevrons in `Breadcrumb`).

## Install

```tsx
import { InlineGroup } from "@kumi/ui/inline-group"
```

## Usage

```tsx
<InlineGroup separator="dot" label="Run facts">
  <span>Run A013F</span>
  <span>08:42</span>
  <span>3 checks</span>
</InlineGroup>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `separator` | `"dot" \| "slash" \| "dash" \| "pipe" \| "none"` | `"dot"` | Decorative separator between items |
| `label` | `string` | - | Accessible group label |
| `align` | `"start" \| "center" \| "end"` | `"start"` | Row alignment |
| `gap` | `"sm" \| "default" \| "lg"` | `"default"` | Gap around items and separators |
| `wrap` | `boolean` | `true` | Wrap to the next line, or scroll nowrap |
| `children` | `ReactNode` | - | Items to join |
| `className` | `string` | - | Merged after component classes |

Slots: `inline-group`, `inline-group-item`, `inline-group-separator`. No children renders nothing.

## Accessibility

- Separators are `aria-hidden`; meaning lives in the items. The group carries the optional `label`.
- Wraps cleanly at 390px by default.

## Do / don't

- Do pick one separator style per surface and reuse it.
- Don't join interactive controls that need visible grouping - use `ButtonRow`/`ButtonGroup`.
