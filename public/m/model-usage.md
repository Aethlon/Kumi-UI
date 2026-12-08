# Model usage

Per-company stacked model bars, switchable between tokens, cost and requests with mono totals. Intelligence components show what an agent knows, spends, retrieves, and scores.

## Installation

```bash
npx shadcn@latest add @kumi/model-usage
```

## Usage

```tsx
import { ModelUsage } from "@kumi/ui/model-usage"

export default function ModelUsageDemo() {
  return (
    <ModelUsage
      companies={[
        {
          name: "Atlas Labs",
          models: [
            { label: "Pro", value: 4_200_000, tokens: 4_200_000, cost: 15.75, requests: 18_240, color: "var(--brand)" },
            { label: "Standard", value: 3_100_000, tokens: 3_100_000, cost: 3.88, requests: 21_860, color: "var(--rx-sky)" },
            { label: "Mini", value: 1_800_000, tokens: 1_800_000, cost: 0.27, requests: 32_400, color: "var(--rx-violet)" },
          ],
        },
        {
          name: "Northwind",
          models: [
            { label: "Pro", value: 2_400_000, tokens: 2_400_000, cost: 9.0, requests: 9_610 },
            { label: "Standard", value: 2_900_000, tokens: 2_900_000, cost: 3.63, requests: 24_120 },
            { label: "Mini", value: 2_600_000, tokens: 2_600_000, cost: 0.39, requests: 48_900 },
          ],
        },
        {
          name: "Helium",
          models: [
            { label: "Pro", value: 3_300_000, tokens: 3_300_000, cost: 12.38, requests: 12_050 },
            { label: "Standard", value: 1_900_000, tokens: 1_900_000, cost: 2.38, requests: 15_300 },
            { label: "Mini", value: 900_000, tokens: 900_000, cost: 0.14, requests: 17_800 },
          ],
        },
      ]}
    />
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Scores always show the number, not just a bar; meters expose their value as text.
- Trends pair color with an arrow or signed number so they read without color vision.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Move between panel controls.

## Motion

- Bars and meters animate width only, at the layout duration; values count or snap — never bounce.
- Live readouts update in place so the panel does not reflow while reading.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- What the agent knows, spends and retrieves.
- Scores are estimates — always show the number, not just a bar.

## When not to use

- When the metric would not change a decision — skip the panel.

## Related

- [`memory-graph`](#/docs/memory-graph) — Memory graph
- [`memory-panel`](#/docs/memory-panel) — Memory panel
