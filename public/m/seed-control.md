# Seed control

Numeric deterministic seed input paired with a dice randomize action and lock toggle (`locked` / `onLockedChange`) so operators can freeze or roll reproducible seeds across runs.

## Installation

```bash
npx shadcn@latest add @kumi/seed-control
```

## Usage

```tsx
import { SeedControl } from "@kumi/ui/seed-control"

export default function Demo() {
  return (
    <SeedControl
      defaultValue={42107}
      defaultLocked={false}
      onValueChange={(seed) => console.log("Seed:", seed)}
      onLockedChange={(locked) => console.log("Locked:", locked)}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | Controlled integer seed |
| `defaultValue` | `number` | random 6-digit seed | Initial uncontrolled seed |
| `onValueChange` | `(seed: number) => void` | — | Fires on typed input or randomize click |
| `locked` | `boolean` | — | Controlled seed-lock state (disables randomize rolling) |
| `defaultLocked` | `boolean` | `false` | Initial uncontrolled lock state |
| `onLockedChange` | `(locked: boolean) => void` | — | Fires when lock switch/button toggles |
| `disabled` | `boolean` | `false` | Disables numeric input, roll button, and lock toggle |
| `label` | `string` | `"Seed"` | Field label above the input group |
| `variant` | `"default" \| "quiet"` | `"default"` | Input surface intensity |
| `size` | `"sm" \| "md"` | `"md"` | Base scale |
| `className` | `string` | — | Additional classes on root container |

## Accessibility

- Numeric field renders in `font-dotmatrix` tabular digits (`inputMode="numeric"`).
- Randomize button and lock toggle carry explicit `aria-label` / `aria-pressed` states and lock stops random rolls when active.

## Related

- `variant-grid` for sweeping multiple fixed seeds across visual styles.
- `generation-history` for recalling past run seeds.
