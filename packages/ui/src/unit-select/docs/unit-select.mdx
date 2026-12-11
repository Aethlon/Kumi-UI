# Unit Select

Measurement unit picker grouped by quantity kind, with a dotmatrix symbol readout.

## When to use

- Use it for measurement settings where the stored value is a unit code and the symbol is display-only.
- Groups follow quantity kind (Length, Mass, Temperature…) so mixed systems stay scannable.
- Do not use it for free-text quantities — pair it with a numeric input and convert at the boundary.

## Installation

```bash
npx shadcn@latest add @kumi/unit-select
```

## Usage

```tsx
import { UnitSelect } from "@kumi/ui/unit-select"

<UnitSelect label="Unit" defaultValue="kg" onValueChange={setUnit} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `...Option[]` | `DEFAULT_...OPTIONS` | Curated options; pass your own to override the list. |
| `value` / `defaultValue` | `string \| null` | — | Controlled or initial selected value. |
| `onValueChange` | `(value: string \| null) => void` | — | Fired with the next selected value. |
| `label` | `string` | — | Visible field label; also names the trigger. |
| `placeholder` | `string` | — | Shown when nothing is selected. |
| `showReadout` | `boolean` | `true` | Toggles the dotmatrix readout under the trigger. |
| `size` | `"sm" \| "default"` | `"default"` | Trigger density. |
| `disabled` | `boolean` | `false` | Disables the whole control. |

## Variants

`size` (`sm`, `default`) via `unitSelectVariants` and the trigger density of the underlying Select.

## Accessibility

- The trigger is a combobox named by `label` (or `aria-label`); arrows, typeahead, `Enter`/`Space`, and `Escape` follow the Base UI select contract.
- Codes and offsets are dotmatrix text, never colour alone, and highlighted items use `data-highlighted` styling.
- Motion is an eased tween only and collapses under `prefers-reduced-motion`.

## Motion

- The popup is the shared Base UI select surface: `s02-menu-in`/`s02-menu-out` on `data-open`/`data-closed`, items staggered with `s02-list-in`, and `data-highlighted` hover/focus styling (150ms `--ease-snappy`).
- The symbol readout pops over 200ms when the selection changes (`unit-select-readout`, `data-value`), sits behind a brand dot, and is announced with `aria-live="polite"`.
- Everything collapses to the instant end state under `prefers-reduced-motion`.

## Do / Don't

- Do pass your own `options` when the domain list differs; values stay stable strings.
- Don't pass duplicate option values; the readout resolves by value.
