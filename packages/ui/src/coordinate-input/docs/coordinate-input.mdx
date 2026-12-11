# Coordinate Input

A validated X/Y numeric pair for canvas points, survey marks, and map editors — with a swap control, `parseCoordinatePair`/`formatCoordinatePair` helpers for pasted "x, y" text, and a dotmatrix readout once both sides parse.

## When to use

- Use it for a single Cartesian point where both axes are plain numbers.
- Reach for `LatLongInput` instead when the values are geographic degrees.
- Do not use it for ranges or bounding boxes — model those as two coordinate pairs.

## Installation

```bash
npx shadcn@latest add @kumi/coordinate-input
```

## Usage

```tsx
import { CoordinateInput } from "@kumi/ui/coordinate-input"

<CoordinateInput label="Canvas point" defaultValue={{ x: "12.5", y: "-3.25" }} onValueChange={setPoint} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` / `xLabel` / `yLabel` | `string` | `"X"` / `"Y"` | Visible labels for the pair and each axis. |
| `value` / `defaultValue` | `CoordinatePairValue` | — | Controlled or initial `{ x, y }` string pair. |
| `onValueChange` | `(value: CoordinatePairValue) => void` | — | Fired on every edit with the next pair. |
| `size` | `"sm" \| "default"` | `"default"` | Field spacing density. |
| `disabled` | `boolean` | `false` | Disables both fields and the swap button. |

## Variants

`size` (`sm`, `default`) via `coordinateInputVariants` controlling field spacing.

## Motion & touch

- The readout/error line animates in with a staged `grid-template-rows: 0fr → 1fr` + opacity tween (`--ease-smooth`, 200ms) instead of snapping; the swap glyph rotates on hover and the button presses with `active:scale-[0.98]`.
- Fields and the swap button are at least 44px tall on touch widths and nothing overflows at 390px.
- The example autoplays a calm 2.6s loop through preset points, pauses on hover/focus, hands over permanently on first interaction, cleans up its timers, and stays static under `prefers-reduced-motion`.

## Accessibility

- Every field has a visible `label` linked with `htmlFor`; invalid fields use `aria-invalid` and `aria-describedby` pointing at the error text.
- Readouts are dotmatrix text mirrored with `aria-live="polite"` where they announce a result.
- Motion is an eased tween only and collapses under `prefers-reduced-motion`.

## Do / Don't

- Do keep values as strings while typing so intermediate states like `-` survive a controlled round-trip.
- Don't parse with `Number()` on every keystroke in consumers — use the exported helpers.
