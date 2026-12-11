# Model picker gen

Checkpoint selector for generative pipelines displaying checkpoint file size (`sizeGb`) and required VRAM (`vramGb`) in `font-dotmatrix`, with automatic `EXCEEDS BUDGET` telemetry flagging when `vramBudgetGb` is set.

## Installation

```bash
npx shadcn@latest add @kumi/model-picker-gen
```

## Usage

```tsx
import { ModelPickerGen, DEFAULT_MODEL_OPTIONS } from "@kumi/ui/model-picker-gen"

export default function Demo() {
  return (
    <ModelPickerGen
      options={DEFAULT_MODEL_OPTIONS}
      defaultValue="illustrious-xl"
      vramBudgetGb={12}
      onValueChange={(id) => console.log("Checkpoint:", id)}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `ModelPickerGenOption[]` | `DEFAULT_MODEL_OPTIONS` | Model list (`id`, `label`, `provider?`, `sizeGb`, `vramGb`) |
| `value` | `string` | — | Controlled selected checkpoint id |
| `defaultValue` | `string` | first option id | Initial uncontrolled checkpoint id |
| `onValueChange` | `(id: string) => void` | — | Fires when another model card is chosen |
| `vramBudgetGb` | `number` | — | Flags options where `option.vramGb > vramBudgetGb` with `EXCEEDS BUDGET` |
| `disabled` | `boolean` | `false` | Disables all checkpoint choices |
| `variant` | `"default" \| "quiet"` | `"default"` | Surface styling of option rows |
| `size` | `"sm" \| "md"` | `"md"` | Text scale |
| `className` | `string` | — | Additional classes on root radiogroup |

## Accessibility

- Renders semantic `role="radiogroup"` with `role="radio"` options and visible `--brand` active ring.
- VRAM warnings combine text badges (`EXCEEDS BUDGET`) with `--rx-amber` / `--rx-rose` telemetry cues so state never relies on color alone.

## Related

- `sampler-picker` and `style-picker` for paired pipeline configuration.
- `upscale-button` for post-generation resolution workflows.

## Interaction

The example steps the selection through every model every 2.6s against the Customize VRAM budget below the stage. Options are 44px targets; the selected check pops with `s02-check-pop`, and over-budget rows always print the reason in words beside the rose badge.
