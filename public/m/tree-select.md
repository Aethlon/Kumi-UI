# Tree Select

A combobox over nested options, indented by depth so the hierarchy reads at a glance.

## When to use

picking a node in a category or folder tree

- Do not use it for flat option lists with no hierarchy.

## Installation

```tsx
import { TreeSelect } from "@kumi/ui/tree-select"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `TreeSelectOption[]` with `children` | — | Nested option tree |
| `value` / `defaultValue` | `string` | `""` | Selected node value |
| `onValueChange` | `(value: string) => void` | — | Fires when a node is chosen |
| `className` | `string` | â€” | Merged after the component classes |

## Variants

`default` and `quiet` presentations in `sm` and `md` sizes, all on semantic tokens.

## Accessibility

Options render in one listbox with `aria-level` per depth and growing left padding. Arrow keys move through the flattened visible rows, Enter selects, Escape closes. Typing filters labels while keeping their depth.

- Do: pair every instance with a visible label and keep selections announced by the control itself.
- Do not: remove the focus-visible ring, or rely on color alone to convey the selected state.

## Motion

- The listbox is a staged floating surface: it enters with `s02-menu-in` on `data-open` and exits with `s02-menu-out` on `data-closed` (200ms), staying mounted for the exit before unmounting; reopening mid-exit restarts cleanly. Under `prefers-reduced-motion` it unmounts instantly at the same end state.
- Rows are 44px touch targets with 150ms `--ease-snappy` hover/highlight tweens and press feedback; the chevron rotates 180° while open; the selected check uses the brand tone with a pop.
- The list scrolls inside itself (`overscroll-contain`, max height capped) so nothing overflows at 390px.

## Do / Don't

- Do keep `options` short enough to scan on a 390px viewport, or filter them.
- Don't use this control for free-form long text; use a text field instead.
