# Latency range

Hourly p50-p95 range whisker chart against SLO target. Intelligence components show what an agent knows, spends, retrieves, and scores.

## Installation

```bash
npx shadcn@latest add @kumi/latency-range
```

## Usage

```tsx
import { LatencyRange } from "@/components/ui/latency-range"

export default function LatencyRangeDemo() {
  return (
    <LatencyRange
      targetP95={850}
      buckets={[
        { hour: "04:00", p50: 210, p95: 540 },
        { hour: "05:00", p50: 230, p95: 620 },
        { hour: "06:00", p50: 260, p95: 710 },
        { hour: "07:00", p50: 340, p95: 1020 },
        { hour: "08:00", p50: 290, p95: 890 },
        { hour: "09:00", p50: 220, p95: 580 },
        { hour: "10:00", p50: 205, p95: 510 },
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

## Motion & touch

- Buckets stage in once (`s02-list-in`, ≤300ms stagger); whiskers tween height/bottom 300ms `--ease-smooth`, the active bucket takes `--brand`, and over-target buckets pair their hatch and rose ring with the words "over target" in the accessible name plus the breach count in the status pill.
- Buckets are real buttons with a 3px focus ring and press feedback, at least 44px tall; nothing is hover-only — focus and click move the same telemetry readout.
- Selection can be controlled (`activeIndex` / `onActiveChange`) or uncontrolled (`defaultActiveIndex`). The example autoplays the active bucket every 2.6s, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.

## When to use

- What the agent knows, spends and retrieves.
- Scores are estimates — always show the number, not just a bar.

## When not to use

- When the metric would not change a decision — skip the panel.

## Related

- [`parallel-attempts`](#/docs/parallel-attempts) — Parallel attempts
- [`source-map`](#/docs/source-map) — Source map
