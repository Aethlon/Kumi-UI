# Toggle Card

An on/off setting as a card: clicking anywhere on the card flips the embedded switch.

## When to use

settings rows such as notifications or feature flags

- Do not use it for momentary actions; use a button there.

## Installation

```tsx
import { ToggleCard } from "@kumi/ui/toggle-card"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `description` / `meta` | `string` | — | Card copy; meta renders in dotmatrix |
| `checked` / `defaultChecked` | `boolean` | `false` | Controlled or uncontrolled state |
| `onCheckedChange` | `(checked: boolean) => void` | — | Fires with the next on/off state |
| `className` | `string` | â€” | Merged after the component classes |

## Variants

`default` and `quiet` presentations in `sm` and `md` sizes, all on semantic tokens.

## Accessibility

The switch keeps `role="switch"` and Space activation; clicking the card body toggles too, while clicks on the switch itself are not double-counted. The title is a `<label>` for the switch, and the selected state carries a brand ring.

- Do: pair every instance with a visible label and keep selections announced by the control itself.
- Do not: remove the focus-visible ring, or rely on color alone to convey the selected state.

## Do / Don't

- Do keep `options` short enough to scan on a 390px viewport, or filter them.
- Don't use this control for free-form long text; use a text field instead.
