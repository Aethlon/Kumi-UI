# Country Select

Country picker grouped by region, with ISO code and dial-code readouts.

## When to use

- Use it for billing, shipping, and locale settings where the ISO code and dial code both matter.
- Keep `value` as the alpha-2 code so it round-trips into address and phone data.
- Do not use it for subdivisions (states/provinces) — pair it with a text or region field instead.

## Installation

```bash
npx shadcn@latest add @kumi/country-select
```

## Usage

```tsx
import { CountrySelect } from "@kumi/ui/country-select"

<CountrySelect label="Country" defaultValue="US" onValueChange={setCountry} />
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

`size` (`sm`, `default`) via `countrySelectVariants` and the trigger density of the underlying Select.

## Motion & touch

- The popup opens/closes with the staged `s02-menu-in` / `s02-menu-out` tween on `data-open` / `data-closed`; highlighted rows glide with `data-highlighted:translate-x-0.5`; the code/dial readout reveals via `grid-template-rows: 0fr → 1fr` with a `--rx-sky` dot beside the printed code.
- Trigger and rows are at least 44px tall on touch widths; the popup is capped at `100vw` so nothing overflows at 390px.
- The example autoplays a calm 2.6s loop through selected countries, pauses on hover/focus, hands over permanently on first interaction, cleans up its timers, and stays static under `prefers-reduced-motion`.

## Accessibility

- The trigger is a combobox named by `label` (or `aria-label`); arrows, typeahead, `Enter`/`Space`, and `Escape` follow the Base UI select contract.
- Codes and offsets are dotmatrix text, never colour alone, and highlighted items use `data-highlighted` styling.
- Motion is an eased tween only and collapses under `prefers-reduced-motion`.

## Do / Don't

- Do pass your own `options` when the domain list differs; values stay stable strings.
- Don't pass duplicate option values; the readout resolves by value.
