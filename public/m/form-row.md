# Form Row

One responsive grid row of fields. Columns stack on narrow screens so the layout stays usable at 390px and below.

## Install

```tsx
import { FormRow } from "@kumi/ui/form-row"
```

## Usage

```tsx
<FormRow columns="two">
  <div className="grid gap-1.5">
    <FieldLabel htmlFor="first">First name</FieldLabel>
    <Input id="first" />
  </div>
  <div className="grid gap-1.5">
    <FieldLabel htmlFor="last">Last name</FieldLabel>
    <Input id="last" />
  </div>
</FormRow>
```

## When to use

- Use for fields that share a line on desktop (name pairs, city/postcode, start/end).
- Use `columns="three"` only for short fields; it collapses 3 → 2 → 1.
- Do not use for a full form layout — stack multiple rows in a `grid gap-*` container instead.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `"single" \| "two" \| "three"` | `"two"` | Column count at `sm`/`lg` breakpoints |
| `gap` | `"sm" \| "default" \| "lg"` | `"default"` | Gap between fields |
| `children` | `ReactNode` | — | Field blocks |
| `className` | `string` | — | Merged after the variant classes |

All native `<div>` attributes are forwarded. The active column preset is exposed as `data-columns`.

## Accessibility

- DOM order is the reading order regardless of the visual grid — keep related fields adjacent.
- Each field keeps its own label/hint/error wiring; the row adds layout only.

## Do / Don't

- Do keep fields in a row short and comparable in width.
- Every child is kept shrinkable (`[&>*]:min-w-0`) so long values cannot force horizontal overflow at 390px; the row adds layout only and introduces no layout-property transitions. The example autoplays a calm 2.6s cycle (two fields filling, then a third column popping in), pauses on hover/focus, and hands over permanently on first interaction.
- Don't rely on visual columns to imply a relationship assistive tech cannot see — group with `FormGroup` when the relationship matters.
