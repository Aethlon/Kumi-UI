# Surface Well

An inset tonal well for secondary, grouped content — settings clusters,
telemetry digests and nested detail that should read as recessed, not raised.

## When to use

- Use it to recess a supporting group inside a panel or page.
- Do not use it for primary actions or anything that needs elevation; use
  `Card` instead.

## Install

```tsx
import { SurfaceWell } from "@kumi/ui/surface-well"
```

## Usage

```tsx
<SurfaceWell label="Relay group" meta="INLET 02" variant="deep">
  <p>Secondary telemetry content.</p>
</SurfaceWell>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Row label beside the icon tile |
| `meta` | `string` | — | Dotmatrix readout opposite the label |
| `icon` | `ReactNode` | — | Icon rendered in a bordered tile |
| `footer` | `ReactNode` | — | Footer row below the children |
| `active` | `boolean` | `false` | Brand hairline + accent fill |
| `variant` | `"default" \| "quiet" \| "deep" \| "accent" \| "card"` | `"default"` | Tonal depth |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Padding |

## Accessibility

The well is a plain container; keep interactive elements inside it real
buttons/inputs with visible focus rings. `active` is visual only — expose the
selected state on the controlling element (for example `aria-pressed`).

## Motion

- Tonal and active changes tween background, border and ring at 200ms `--ease-snappy`; the header stages in once on mount.
- The example autoplays the tonal variants (~2.6s), pauses on hover or focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.

## Do / Don't

- Do use one depth step at a time; stacking wells reads as mud.
- Don't nest a well inside another well.
