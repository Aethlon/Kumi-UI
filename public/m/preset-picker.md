# Preset Picker

Filter presets by category, select one from a radiogroup, inspect its settings, then apply it.

## Install

```tsx
import { PresetPicker } from "@kumi/ui/preset-picker"
```

## Usage

```tsx
const [id, setId] = React.useState("calm")
<PresetPicker value={id} onValueChange={setId} onPresetApply={(p) => applySettings(p.settings)} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | string | `"Presets"` | Visible picker label |
| `value` / `defaultValue` | string | first preset | Controlled selected preset id |
| `onValueChange` | `(id: string) => void` | — | Called when selection changes |
| `onPresetApply` | `(preset) => void` | — | Called by "Apply preset" |
| `presets` | `{ id, label, description?, category?, settings? }[]` | starter set | Presets offered |
| `disabled` | boolean | `false` | Disables everything |

## Accessibility

- Presets are a `radiogroup` of `radio` buttons; category chips use `aria-pressed`.
- Applied state is a visible badge announced via `aria-live`.
- Settings render as a definition list in dotmatrix type.
- Every control is a 44px touch target on phones.

## Motion

- The settings summary is an inline reveal: `grid-template-rows: 0fr → 1fr` plus opacity, driven by the selected preset.
- Filtering a category re-enters the preset grid with the staggered `s02-list-in` cascade; the check and badges pop.
- Chips and tiles press to `scale(0.98)` on a 150ms snappy tween.
- `prefers-reduced-motion` collapses the reveal, cascade and pops to the end state.

## Do / Don't

- Do keep `settings` values short tokens — they render as `key=value` rows.
- Don't auto-apply on select; "Apply preset" is the explicit commit.
