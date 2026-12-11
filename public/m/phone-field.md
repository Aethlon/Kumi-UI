# Phone Field

A calling-code prefix select (curated country list, dotmatrix dial codes) beside a national-number input that groups digits as you type and validates 7–15 digits, with an E.164-style dotmatrix readout.

## When to use

- Use it for contact/signup phone capture where the stored shape is `{ countryCode, dialCode, number }`.
- The prefix trigger stays compact (`+1 US`) so the number field keeps the width at 390px.
- Do not store the formatted string — persist `dialCode + digits` from the value object.

## Installation

```bash
npx shadcn@latest add @kumi/phone-field
```

## Usage

```tsx
import { PhoneField } from "@kumi/ui/phone-field"

<PhoneField label="Mobile phone" defaultValue={{ countryCode: "US", dialCode: "+1", number: "" }} onValueChange={setPhone} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Phone"` | Visible label for the number input. |
| `countries` | `PhoneCountryOption[]` | `DEFAULT_PHONE_COUNTRIES` | Calling-code options grouped by region. |
| `value` / `defaultValue` | `PhoneFieldValue` / `Partial<…>` | — | Controlled value or partial initial value (defaults US/+1). |
| `onValueChange` | `(value: PhoneFieldValue) => void` | — | Fired with the full next phone value. |
| `showReadout` | `boolean` | `true` | Toggles the dotmatrix readout under the field. |
| `size` | `"sm" \| "default"` | `"default"` | Prefix trigger density. |
| `disabled` | `boolean` | `false` | Disables prefix select and number input. |

## Variants

`size` (`sm`, `default`) via `phoneFieldVariants` controlling field spacing.

## Accessibility

- Every field has a visible `label` linked with `htmlFor`; invalid fields use `aria-invalid` and `aria-describedby` pointing at the error text.
- Validity is announced in dotmatrix text, never colour alone.
- Motion is an eased tween only and collapses under `prefers-reduced-motion`.

## Do / Don't

- Do validate on blur and keep the formatted value in state so consumers store the canonical form.
- Don't widen the pattern set silently — switch `country` (or pass the right pattern) instead.

## Micro-interactions

- The country trigger and number input are 44px tall on touch widths; the trigger presses at scale(0.98) and country rows are 44px with `data-highlighted` tint + 2px translate over 150ms (`--ease-snappy`).
- The floating country list animates via the shared select popover tiers (`s02-menu-in`/`s02-menu-out` on `data-open`/`data-closed`).
- The E.164-style readout and the error line pop in keyed by value over 200ms; the root exposes `data-valid`.
- The example autoplays a calm 2.6s loop through US/GB/IN numbers; it pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.
