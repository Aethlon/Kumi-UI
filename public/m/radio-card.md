# Radio Card

A single-select card presenting a radio choice with title, description and meta.

## When to use

choosing one option presented as a card

- Do not use it for multi-select choices; use Checkbox Card there.

## Installation

```tsx
import { RadioCard } from "@kumi/ui/radio-card"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | Value reported when checked |
| `title` / `description` / `meta` | `string` | — | Card copy; meta renders in dotmatrix |
| `checked` / `defaultChecked` | `boolean` | `false` | Controlled or uncontrolled state |
| `onCheckedChange` | `(checked: boolean, value: string) => void` | — | Fires when the card becomes checked |
| `className` | `string` | â€” | Merged after the component classes |

## Variants

`default` and `quiet` presentations in `sm` and `md` sizes, all on semantic tokens.

## Accessibility

Each card owns a one-item radio group whose visible radio sits beside the copy, so it exposes `role="radio"` with `aria-checked` and Space/Enter activation; clicking the card body selects too. Bind several cards to shared state to get single-select behavior; for roving arrow-key groups use Plan Picker.

- Do: pair every instance with a visible label and keep selections announced by the control itself.
- Do not: remove the focus-visible ring, or rely on color alone to convey the selected state.

## Do / Don't

- Do keep `options` short enough to scan on a 390px viewport, or filter them.
- Don't use this control for free-form long text; use a text field instead.
