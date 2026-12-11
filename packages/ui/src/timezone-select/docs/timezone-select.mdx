# Timezone Select

IANA timezone picker grouped by region, with a UTC offset readout.

## When to use

- Use it for scheduling, reporting, and notification settings where the IANA identifier matters, not just a city name.
- Do not use it when offsets must reflect daylight saving on a specific date — compute that in your domain code and pass your own `options`.

## Installation

```bash
npx shadcn@latest add @kumi/timezone-select
```

## Usage

```tsx
import { TimezoneSelect } from "@kumi/ui/timezone-select"

<TimezoneSelect label="Timezone" defaultValue="Asia/Kolkata" onValueChange={setZone} />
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

`size` (`sm`, `default`) via `timezoneSelectVariants` and the trigger density of the underlying Select.

## Accessibility

- The trigger is a combobox named by `label` (or `aria-label`); arrows, typeahead, `Enter`/`Space`, and `Escape` follow the Base UI select contract.
- Codes and offsets are dotmatrix text, never colour alone, and highlighted items use `data-highlighted` styling.
- Motion is an eased tween only and collapses under `prefers-reduced-motion`.

## Motion

- The popup is the shared Base UI select surface: `s02-menu-in`/`s02-menu-out` on `data-open`/`data-closed`, items staggered with `s02-list-in`, and `data-highlighted` hover/focus styling (150ms `--ease-snappy`).
- The offset readout pops over 200ms when the selection changes (`timezone-select-readout`, `data-value`), sits behind an emerald dot, and is announced with `aria-live="polite"`.
- Everything collapses to the instant end state under `prefers-reduced-motion`.

## Do / Don't

- Do pass your own `options` when the domain list differs; values stay stable strings.
- Don't pass duplicate option values; the readout resolves by value.
