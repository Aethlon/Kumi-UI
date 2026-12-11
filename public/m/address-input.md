# Address Input

Street, city, region, and postcode as one responsive grid field (stacked at 390px, two columns on wider screens) with postcode plausibility errors and an uppercase dotmatrix summary once the address is complete.

## When to use

- Use it for delivery/billing address capture where the four parts are edited together.
- Pair `postcode` strictness with `PostcodeInput` when the country pattern must be exact.
- Do not use it for international addresses needing prefecture/province ordering rules — pass your own field layout.

## Installation

```bash
npx shadcn@latest add @kumi/address-input
```

## Usage

```tsx
import { AddressInput } from "@kumi/ui/address-input"

<AddressInput label="Delivery address" onValueChange={setAddress} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Visible group label rendered above the grid. |
| `value` / `defaultValue` | `AddressValue` | `EMPTY_ADDRESS` | Controlled or initial `{ street, city, region, postcode }`. |
| `onValueChange` | `(value: AddressValue) => void` | — | Fired on every field edit with the next full value. |
| `size` | `"sm" \| "default"` | `"default"` | Grid spacing density. |
| `disabled` | `boolean` | `false` | Disables every field in the grid. |

## Variants

`size` (`sm`, `default`) via `addressInputVariants` controlling field spacing.

## Accessibility

- Every field has a visible `label` linked with `htmlFor`; invalid fields use `aria-invalid` and `aria-describedby` pointing at the error text.
- Readouts are dotmatrix text mirrored with `aria-live="polite"` where they announce a result.
- Motion is an eased tween only and collapses under `prefers-reduced-motion`.

## Motion & touch

- The postcode error and the `COMPLETE /` readout stage in with `s02-pop-in` (emerald/destructive dot plus printed words, never colour alone) and collapse instantly under `prefers-reduced-motion`.
- Fields reach 44px touch height below `sm`; the two-column grid stacks at 390px with no horizontal overflow.
- The example autoplays a calm 2.6s cycle of addresses, pauses on hover/focus, and hands over permanently on first interaction.

## Do / Don't

- Do keep values as strings while typing so intermediate states like `-` survive a controlled round-trip.
- Don't parse with `Number()` on every keystroke in consumers — use the exported helpers.
