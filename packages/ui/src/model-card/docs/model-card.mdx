# Model Card

Model summary card with a context-window scale bar, input and output prices, latency, and a select action.

## Installation

```bash
npx shadcn@latest add @kumi/model-card
```

## Usage

```tsx
import { ModelCard } from "@kumi/ui/model-card"

<ModelCard
  model={{ label: "Flash", contextWindow: 256_000, contextScale: 1_000_000, inputPricePer1M: 0.15 }}
  onSelect={(model) => choose(model)}
/>
```

## When to use

- Use it in a grid of candidate models where each needs a price and context at a glance.
- Do not use it for dense comparisons (use Model Comparison) or pickers (use Model List).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `model` | `ModelCardModel` | — | `label`, `contextWindow`, optional provider, tier, description, prices, latency, quality, tags |
| `selected` | `boolean` | `false` | Selected state; disables the action and shows "Selected" |
| `onSelect` | `(model) => void` | — | Fired by the action button; omit to hide it |
| `selectLabel` | `string` | `Select model` | Action label |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density |

## Accessibility

- The context bar is a labelled meter with a value text naming tokens and percent of scale.
- The action is a real button with `aria-pressed`; focus rings come from the Button primitive.
- Prices and latency are dotmatrix text with unit captions, never colour alone.

## Motion

- The card reveals once on mount (`s02-reveal`); tags cascade with `s02-list-in` and metric values replay a pop when the model changes.
- Selecting tweens the border, the brand context bar and the check (`s02-check-pop`) over `200ms` (`--ease-snappy`); the action is 44px on touch.
- Hover feedback is shadow/border only (no transform fight with the entrance), and all motion is disabled under `prefers-reduced-motion`.

## Do / Don't

- Do pass the same `contextScale` across cards so the bars stay comparable.
- Don't omit output price on models users will pay per generated token.
