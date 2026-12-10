# Pulse Graph

An ECG-style signal line with a BPM readout and a traveling animation while running. Under `prefers-reduced-motion` the animation is disabled and the pulse renders static.

## When to use

- Use it for live-feeling vitals/telemetry traces and heartbeats.
- Do not use it for historical trends - use `ActivityGraph`.

## Usage

```tsx
import { PulseGraph } from "@kumi/ui/pulse-graph"

<PulseGraph bpm={72} running onRunningChange={(running) => console.log(running)} />
<PulseGraph data={[0.3, 0.9, 0.4]} animated={false} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Pulse"` | Heading |
| `data` | `number[]` | ECG sample | Values 0-1, clamped |
| `bpm` | number | `72` | Beats-per-minute readout |
| `running` / `defaultRunning` | boolean | `true` | Controlled/initial animation state |
| `onRunningChange` | `(running) => void` | - | Toggle callback |
| `animated` | boolean | `true` | Master animation switch (reduced motion always wins) |
| `showToggle` | boolean | `true` | Built-in Run/Pause button |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Padding |

## Variants

- `variant`: `default` or `quiet`. `size`: padding. BPM/peak values use `font-dotmatrix`.

## Accessibility

- The SVG is an `img` with a label including BPM and run state; the toggle is a labelled button with `aria-pressed`.
- Animation honors `prefers-reduced-motion` (checked live via `matchMedia`) and the `s02-breathe` status dot collapses with it.

## Do / Don't

- Do control `running` from your playback state when the pulse is tied to a stream.
- Don't animate when the user prefers reduced motion - this component handles it for you.
