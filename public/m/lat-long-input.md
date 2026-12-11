# Lat Long Input

A validated latitude/longitude field pair (−90…90 / −180…180) with live hemisphere letters, per-field range errors, and a DMS (degrees-minutes-seconds) dotmatrix readout once both values parse.

## Interaction

- Validation errors and the valid DMS readout reveal on a staged grid-rows tween (rose dot for errors, emerald dot for valid, never colour alone); the hemisphere letter fades as the sign changes.

## When to use

- Use it for places, depots, and sensor positions stored as decimal degrees.
- Use `CoordinateInput` for arbitrary Cartesian X/Y instead.
- Do not feed it altitude or bearing — keep the pair strictly geographic.

## Installation

```bash
npx shadcn@latest add @kumi/lat-long-input
```

## Usage

```tsx
import { LatLongInput } from "@kumi/ui/lat-long-input"

<LatLongInput label="Site location" defaultValue={{ latitude: "51.5074", longitude: "-0.1278" }} onValueChange={setSite} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` / `latitudeLabel` / `longitudeLabel` | `string` | `"Latitude"` / `"Longitude"` | Visible labels for the pair and each field. |
| `value` / `defaultValue` | `LatLongValue` | — | Controlled or initial `{ latitude, longitude }` string pair. |
| `onValueChange` | `(value: LatLongValue) => void` | — | Fired on every edit with the next pair. |
| `onValidityChange` | `(valid: boolean, value: LatLongValue) => void` | — | Fired with pair validity alongside the value. |
| `size` | `"sm" \| "default"` | `"default"` | Field spacing density. |
| `disabled` | `boolean` | `false` | Disables both fields. |

## Variants

`size` (`sm`, `default`) via `latLongInputVariants` controlling field spacing.

## Accessibility

- Every field has a visible `label` linked with `htmlFor`; invalid fields use `aria-invalid` and `aria-describedby` pointing at the error text.
- Readouts are dotmatrix text mirrored with `aria-live="polite"` where they announce a result.
- Motion is an eased tween only and collapses under `prefers-reduced-motion`.

## Do / Don't

- Do keep values as strings while typing so intermediate states like `-` survive a controlled round-trip.
- Don't parse with `Number()` on every keystroke in consumers — use the exported helpers.
