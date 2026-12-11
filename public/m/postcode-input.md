# Postcode Input

A single postcode field with three enforced patterns — US ZIP (`94105`, `94105-1234`), UK postcode (`SW1A 1AA`), and IN PIN (`110001`) — plus live formatting, a country dotmatrix badge, and per-pattern error copy.

## When to use

- Use it when the destination country is already known and the code must validate exactly.
- Pair it with `CountrySelect` and pass the selected country straight through.
- Do not use it for unknown-country capture — use `AddressInput`'s permissive postcode instead.

## Installation

```bash
npx shadcn@latest add @kumi/postcode-input
```

## Usage

```tsx
import { PostcodeInput } from "@kumi/ui/postcode-input"

<PostcodeInput label="ZIP code" country="US" onValueChange={setZip} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Postcode"` | Visible field label. |
| `country` | `"US" \| "UK" \| "IN"` | `"US"` | Pattern, formatting, placeholder, and error copy switch. |
| `value` / `defaultValue` | `string` | — | Controlled or initial postcode (formatted on edit). |
| `onValueChange` | `(value: string) => void` | — | Fired with the formatted value on every edit. |
| `onValidityChange` | `(value: string, valid: boolean) => void` | — | Fired with value + pattern validity. |
| `size` | `"sm" \| "default"` | `"default"` | Field spacing density. |
| `disabled` | `boolean` | `false` | Disables the field. |

## Variants

`size` (`sm`, `default`) via `postcodeInputVariants` controlling field spacing.

## Accessibility

- Every field has a visible `label` linked with `htmlFor`; invalid fields use `aria-invalid` and `aria-describedby` pointing at the error text.
- Validity is announced in dotmatrix text, never colour alone.
- Motion is an eased tween only and collapses under `prefers-reduced-motion`.

## Do / Don't

- Do validate on blur and keep the formatted value in state so consumers store the canonical form.
- Don't widen the pattern set silently — switch `country` (or pass the right pattern) instead.

## Micro-interactions

- The input is 44px tall on touch widths; the country badge re-keys and pops in when the pattern switches.
- A valid postcode pops the emerald check in **with the printed readout** (`US · VALID · 94105`) — color never stands alone; the root exposes `data-valid`. Errors pop in once with `role="alert"`.
- The example autoplays a calm 2.6s loop through US → UK → IN → empty; it pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.
