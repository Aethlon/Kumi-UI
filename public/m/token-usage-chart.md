# Token usage chart

Token consumption over time as bars. Intelligence components show what an agent knows, spends, retrieves, and scores.

## Installation

```bash
npx shadcn@latest add @kumi/token-usage-chart
```

## Usage

```tsx
import { TokenUsageChart } from "@kumi/ui/token-usage-chart"

export default function TokenUsageChartDemo() {
  return (
    <TokenUsageChart
      data={[
        { label: "MON", tokens: 48200 },
        { label: "TUE", tokens: 61900 },
        { label: "WED", tokens: 95400 },
        { label: "THU", tokens: 88300 },
        { label: "FRI", tokens: 112800 },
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

- [`latency-indicator`](#/docs/latency-indicator) — Latency indicator
- [`trace-waterfall`](#/docs/trace-waterfall) — Trace waterfall
