# Model picker

A popover model roster: each row names the model and provider, prints its price, meters quality and speed, and marks the active choice with a check. A footer switch toggles extended thinking and surfaces the hovered model's time-to-first-token.

## Installation

```bash
npx shadcn@latest add @kumi/model-picker
```

## Usage

```tsx
import { ModelPicker } from "@kumi/ui/model-picker"

export default function ModelPickerDemo() {
  const [value, setValue] = React.useState("meridian-flash")
  return (
    <ModelPicker
      models={[
        { id: "meridian-pro", label: "Meridian Pro", provider: "Lumen", quality: 0.94, speed: 0.48, price: "$6 / 1M", ttft: "820ms" },
        { id: "meridian-flash", label: "Meridian Flash", provider: "Lumen", quality: 0.78, speed: 0.92, price: "$0.80 / 1M", ttft: "180ms" },
      ]}
      value={value}
      onChange={setValue}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `models` | `ModelPickerModel[]` | — | Roster: `{ id, label, provider, quality, speed, price, ttft? }` (quality/speed are `0–1`) |
| `value` / `defaultValue` / `onChange` | `string` / handler | first model | Selected model id |
| `extendedThinking` / `defaultExtendedThinking` / `onExtendedThinkingChange` | `boolean` / handler | `false` | Footer switch state |
| `placeholder` | `string` | `Select model` | Trigger text with no selection |
| `className` | `string` | — | Classes merged onto the inline root |

`ModelPickerModel` is exported for rosters built elsewhere.

## Accessibility

- The trigger is a named `Select model` button with `aria-expanded`; rows are buttons with `aria-pressed` and a full spoken summary (provider, quality, speed, price).
- The active row also prints a visible check, and each meter prints its percentage, so rank never depends on bar color alone.
- The popover is a Base UI surface: Escape closes it, focus returns to the trigger, and the footer switch is a labelled `switch`.

## Motion

- The popover stages `s02-menu-in` / `s02-menu-out` from the primitive; the chevron rotates 200ms.
- The selected check pops (`s02-check-pop`), the hovered latency readout pops in, and meter segments tween their tone with a 30ms per-segment delay.
- Rows and the trigger keep 44px touch targets on phones; everything collapses under `prefers-reduced-motion`.

## Do / Don't

- Do keep `quality` and `speed` normalized to `0–1`; the meter clamps and prints percentages.
- Don't use it for a static pricing table; it is a picker with one active value.
