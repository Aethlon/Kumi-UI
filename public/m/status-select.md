# Status Select

Workflow status picker with reactive telemetry tones and a dotmatrix status code.

## When to use

- Use it for run, task, and pipeline state where the tone is a reactive telemetry signal, not decoration.
- Do not rely on the tone dot alone — every status also carries a dotmatrix code.

## Installation

```bash
npx shadcn@latest add @kumi/status-select
```

## Usage

```tsx
import { StatusSelect } from "@kumi/ui/status-select"

<StatusSelect label="Status" defaultValue="running" onValueChange={setStatus} />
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

`size` (`sm`, `default`) via `statusSelectVariants` and the trigger density of the underlying Select.

## Accessibility

- The trigger is a combobox named by `label` (or `aria-label`); arrows, typeahead, `Enter`/`Space`, and `Escape` follow the Base UI select contract.
- Codes and offsets are dotmatrix text, never colour alone, and highlighted items use `data-highlighted` styling.
- Motion is an eased tween only and collapses under `prefers-reduced-motion`.

## Do / Don't

- Do pass your own `options` when the domain list differs; values stay stable strings.
- Don't pass duplicate option values; the readout resolves by value.
