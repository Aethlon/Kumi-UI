# Priority Select

Task priority picker with a dotmatrix priority code and a reactive tone dot.

## When to use

- Use it for issue, task, and ticket severity where the code (P0–P3) is what downstream systems sort by.
- Do not encode priority in colour alone — the dotmatrix code is the accessible signal.

## Installation

```bash
npx shadcn@latest add @kumi/priority-select
```

## Usage

```tsx
import { PrioritySelect } from "@kumi/ui/priority-select"

<PrioritySelect label="Priority" defaultValue="normal" onValueChange={setPriority} />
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

`size` (`sm`, `default`) via `prioritySelectVariants` and the trigger density of the underlying Select.

## Accessibility

- The trigger is a combobox named by `label` (or `aria-label`); arrows, typeahead, `Enter`/`Space`, and `Escape` follow the Base UI select contract.
- Codes and offsets are dotmatrix text, never colour alone, and highlighted items use `data-highlighted` styling.
- Motion is an eased tween only and collapses under `prefers-reduced-motion`.

## Do / Don't

- Do pass your own `options` when the domain list differs; values stay stable strings.
- Don't pass duplicate option values; the readout resolves by value.
