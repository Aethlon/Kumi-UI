# Option Card

A pressable card for option grids, with an icon well, check mark and selected ring.

## When to use

choosing one add-on or preset in a grid the parent manages

- Do not use it for form submission groups; use Choice Card there.

## Installation

```tsx
import { OptionCard } from "@kumi/ui/option-card"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `description` / `meta` | `string` | — | Card copy; meta renders in dotmatrix |
| `icon` | `ReactNode` | — | Leading icon well content |
| `selected` / `defaultSelected` | `boolean` | `false` | Controlled or uncontrolled pressed state |
| `onSelectedChange` | `(selected: boolean, value?: string) => void` | — | Fires with the next pressed state |
| `className` | `string` | â€” | Merged after the component classes |

## Variants

`default` and `quiet` presentations in `sm` and `md` sizes, all on semantic tokens.

## Accessibility

The card is a real button with `aria-pressed`, so Space and Enter toggle it and focus rings stay visible. Exclusivity is the parent job: bind `selected` per card to one shared value, as in the example.

- Do: pair every instance with a visible label and keep selections announced by the control itself.
- Do not: remove the focus-visible ring, or rely on color alone to convey the selected state.

## Do / Don't

- Do keep `options` short enough to scan on a 390px viewport, or filter them.
- Don't use this control for free-form long text; use a text field instead.
