# Latency indicator

p50/p95 latency with a sample strip. Intelligence components show what an agent knows, spends, retrieves, and scores.

## Installation

```bash
npx shadcn@latest add @kumi/latency-indicator
```

## Usage

```tsx
import { LatencyIndicator } from "@kumi/ui/latency-indicator"

export default function LatencyIndicatorDemo() {
  return (
    <LatencyIndicator
      p50={182}
      p95={640}
      series={[140, 165, 150, 190, 175, 210, 168, 182, 195, 640, 172, 188, 160, 205, 176, 184]}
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

- Sample bars stage in once (`s02-list-in`, ≤300ms stagger) and tween their height 300ms `--ease-smooth` when values change; p50/p95 numbers fade to the new value with `s02-dialog-in`. Everything renders at its final state under reduced motion.
- Amber appears only on the p95 value and its bar, always beside the printed "p95 elevated — over 2× p50" status line (or the calm "p95 within range" line with its emerald dot).
- The example autoplays three sample stages every 2.6s, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.

## When to use

- What the agent knows, spends and retrieves.
- Scores are estimates — always show the number, not just a bar.

## When not to use

- When the metric would not change a decision — skip the panel.

## Related

- [`trace-waterfall`](#/docs/trace-waterfall) — Trace waterfall
- [`eval-dashboard`](#/docs/eval-dashboard) — Eval dashboard
