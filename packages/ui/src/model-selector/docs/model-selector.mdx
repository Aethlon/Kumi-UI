# Model selector

Provider-grouped model picker for prompt and composer surfaces. Built on the shipped `select` primitive, so it inherits its keyboard contract and staged menu motion.

## Installation

```bash
npx shadcn@latest add @kumi/model-selector
```

## Usage

```tsx
import { ModelSelector } from "@kumi/ui/model-selector"

export default function ModelSelectorDemo() {
  return (
    <ModelSelector
      defaultValue="deepseek-flash"
      onValueChange={(model) => setModel(model)}
      models={[
        { value: "deepseek-flash", label: "DeepSeek Flash", provider: "DeepSeek", detail: "128K" },
        { value: "deepseek-pro", label: "DeepSeek Pro", provider: "DeepSeek", detail: "128K" },
        { value: "gpt-mini", label: "GPT Mini", provider: "OpenAI", detail: "200K" },
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `models` | `ModelOption[]` | - | `{ value, label, provider?, detail? }`; grouped by provider |
| `value` / `defaultValue` | `string` | - | Controlled or initial model id |
| `onValueChange` | `(value: string) => void` | - | Fired when a model is picked |
| `placeholder` | `string` | `"Select model"` | Trigger hint when nothing is picked |
| `disabled` | `boolean` | `false` | Disables the trigger |
| `className` | `string` | - | Merged onto the trigger |

## Accessibility

- The trigger carries `aria-label="Model"` so it stays named when the selected label truncates.
- Options are real select items: arrow keys move `data-highlighted` items, Home/End jump, Enter picks, Escape closes.
- The trigger is a 44px touch target on phones and tightens on desktop.

## Motion

- Hover, focus and press use a 150ms snappy-ease tween; press settles at `scale(0.98)`.
- The menu panel stages its enter and exit with the `s02-menu-in` / `s02-menu-out` tiers from the select primitive.
- `prefers-reduced-motion` collapses every transition and animation to its end state.

## When to use

- Any composer that lets the user choose the model or provider before running.

## When not to use

- A long, searchable model catalog with pricing and capabilities - use a full command palette instead.

## Related

- [`select`](#/docs/select) - the underlying menu primitive
- [`prompt-bar`](#/docs/prompt-bar) - the complete prompt surface
