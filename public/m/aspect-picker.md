# Aspect picker

Aspect ratio selector displaying proportional matte wireframe boxes alongside pixel ratio labels and orientation hints. Supports both controlled (`value` + `onValueChange`) and uncontrolled (`defaultValue`) selection.

## Installation

```bash
npx shadcn@latest add @kumi/aspect-picker
```

## Usage

```tsx
import { AspectPicker } from "@kumi/ui/aspect-picker"

export default function Demo() {
  return (
    <AspectPicker
      defaultValue="16:9"
      onValueChange={(id) => console.log("Selected ratio:", id)}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `AspectPickerOption[]` | `DEFAULT_ASPECT_OPTIONS` | Aspect options (`id`, `label`, `width`, `height`, `description?`) |
| `value` | `string` | — | Controlled selected aspect id |
| `defaultValue` | `string` | `"1:1"` | Initial selected aspect id when uncontrolled |
| `onValueChange` | `(id: string) => void` | — | Fires when a ratio card is selected |
| `disabled` | `boolean` | `false` | Disables all ratio options |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface contrast (`default` or recessed `quiet`) |
| `size` | `"sm" \| "md"` | `"md"` | Compact or standard label scale |
| `className` | `string` | — | Additional classes merged on the `radiogroup` root |

## Accessibility

- Exposes `role="radiogroup"` with individual `role="radio"` tiles and `aria-checked` state.
- Supports `ArrowRight` / `ArrowLeft` / `Home` / `End` focus movement cleanly with `focus-visible:ring-3 focus-visible:ring-ring/50`.
- Active state uses semantic `--brand` border hairline plus label highlight — never color alone.

## Related

- `canvas-frame` for inspecting the chosen ratio with safe-area guides and zoom.
- `steps-slider` and `guidance-slider` for pairing ratio controls with diffusion parameters.
