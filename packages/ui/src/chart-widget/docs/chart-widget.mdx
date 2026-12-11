# Chart widget

Live-updating sparkline with pause control and delta readout. Generative components render agent-returned interfaces and artifacts inside chat.

## Installation

```bash
npx shadcn@latest add @kumi/chart-widget
```

## Usage

```tsx
import { ChartWidget } from "@kumi/ui/chart-widget"

export default function ChartWidgetDemo() {
  return (
    <ChartWidget
      title="Runs per minute"
      data={[42, 45, 43, 48, 52, 50, 55, 58, 56, 61]}
      intervalMs={2000}
      maxPoints={24}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | — | Widget heading and sparkline label |
| `data` | `number[]` | — | Seed series; a changed `data` prop reseeds the stream |
| `intervalMs` | number | `2000` | Tick interval; `<= 0` disables live updates |
| `maxPoints` | number | `24` | Rolling window size |
| `className` | string | — | Additional classes merged onto the root |

## Accessibility

- Generated content keeps a labelled container; interactive results announce their state in text.
- Version labels are real text, so a revision is never identified by position alone.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Reach the artifact's controls.

## Motion

- Live ticks are deterministic (a fixed wave from the tick count, no randomness), so the same seed always walks the same path. Each new value re-reveals over 200ms, the delta gains an emerald/rose dot always paired with its printed signed percent, and the live stream stops entirely under `prefers-reduced-motion` (the printed state then reads `PAUSED`).
- The pause control grows to a 44px target on coarse pointers.
- The example ticks every ~2.6s, pauses ticks on hover/focus, hands over permanently on interaction (the widget's own pause button then owns the stream), and stays static under reduced motion.

## When to use

- Agent-returned interfaces inside chat.
- Artifacts are versioned: label the revision.

## When not to use

- When a plain answer is clearer — generated UI is for interactive results.

## Related

- [`chart-artifact`](#/docs/chart-artifact) — Chart artifact
- [`image-artifact`](#/docs/image-artifact) — Image artifact
