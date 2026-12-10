# Form Actions

The submit/cancel bar at the foot of a form, with an optional status line and alignment presets.

## Install

```tsx
import { FormActions } from "@kumi/ui/form-actions"
```

## Usage

```tsx
<FormActions align="between" status="2 fields remaining">
  <Button type="button" variant="ghost">Cancel</Button>
  <Button type="submit">Save changes</Button>
</FormActions>
```

## When to use

- Use once per form, at the end, for its primary and secondary actions.
- Use `variant="sticky"` on long forms so submit stays reachable while scrolling.
- Do not use for toolbars inside a section — plain `Button`s in a flex row are clearer there.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `"start" \| "end" \| "between"` | `"end"` | Horizontal alignment of the actions |
| `variant` | `"default" \| "quiet" \| "sticky"` | `"default"` | Hairline-topped bar, bare row, or sticky bar |
| `status` | `ReactNode` | — | Leading status text (e.g. fields remaining) |
| `children` | `ReactNode` | — | Action buttons |
| `className` | `string` | — | Merged after the variant classes |

All native `<div>` attributes are forwarded.

## Accessibility

- Buttons keep their native semantics and focus rings; the bar itself is not a landmark.
- Announce changing status through the status text itself (or an `aria-live` region you control) — the bar does not guess what is urgent.

## Do / Don't

- Do put the primary action last in DOM order for `align="end"`/`"between"`.
- Don't crowd more than three actions into the bar; move overflow elsewhere.
