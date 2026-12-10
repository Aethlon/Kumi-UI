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

## Do / Don't

- Do keep `options` short enough to scan on a 390px viewport, or filter them.
- Don't use this control for free-form long text; use a text field instead.
