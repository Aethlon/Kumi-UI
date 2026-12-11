# Creatable Select

A combobox that filters existing options and creates a new one from typed text.

## When to use

values that users may extend, such as tags or teams

- Do not use it for long free-form text.

## Installation

```tsx
import { CreatableSelect } from "@kumi/ui/creatable-select"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `{ value, label, disabled? }[]` | — | Existing choices |
| `value` / `defaultValue` | `string` | `""` | Controlled or uncontrolled selection |
| `onValueChange` | `(value: string) => void` | — | Fires on select and on create |
| `onCreate` | `(label: string) => void` | — | Fires when a new option is created |
| `className` | `string` | — | Merged after the component classes |

## Variants

`default` and `quiet` presentations in `sm` and `md` sizes, all on semantic tokens.

## Motion & touch

- The listbox mounts with `s02-menu-in` on `data-open` (the exit collapses instantly only because the hand-rolled list unmounts on close), capped at `100vw` with `overscroll-contain`; the chevron rotates 180° while open and rows press with `active:scale-[0.98]` over 150ms `--ease-snappy`.
- Input and option rows are at least 44px tall; the selected status line reveals via `grid-template-rows: 0fr → 1fr` with an emerald dot beside the printed value.
- The example autoplays a calm 2.6s loop through existing teams, pauses on hover/focus, hands over permanently on first interaction, cleans up its timers, and stays static under `prefers-reduced-motion`.

## Accessibility

The input is a combobox with an attached listbox. Arrow keys move the highlight, Enter selects or creates the typed option, and Escape closes the list restoring the current selection. The selected value is echoed in a dotmatrix status line.

- Do: pair every instance with a visible label and keep selections announced by the control itself.
- Do not: remove the focus-visible ring, or rely on color alone to convey the selected state.

## Do / Don't

- Do keep `options` short enough to scan on a 390px viewport, or filter them.
- Don't use this control for free-form long text; use a text field instead.
