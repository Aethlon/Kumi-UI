# Heartbeat Line

A schematic heartbeat spike train with a travelling sweep segment, drawn as SVG.

## Installation

```bash
npx shadcn@latest add @kumi/heartbeat-line
```

## Usage

```tsx
import { HeartbeatLine } from "@kumi/ui/heartbeat-line"

return <HeartbeatLine beats={4} tone="rose" />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Heartbeat trace"` | Accessible name. |
| `tone` | `"rose" \| "emerald" \| "brand" \| "amber" \| "sky"` | `"rose"` | Stroke tone. |
| `beats` | `number` | `3` | Beats across the width, clamped to 1–6. |
| `animated` | `boolean` | `true` | Sweep animation; always static under reduced motion. |
| `variant` / `size` | cva | `default` / `md` | Well chrome and height. |

## Accessibility

- `role="img"` with a label. Pair it with printed values (bpm, status) — the line alone is decorative data.
- The sweep is gated by a CSS `prefers-reduced-motion` rule; the static trace underneath is the full waveform.

## Motion

- Scoped CSS keyframe sweep (2.2 s linear loop), motion-safe only; the full trace underneath is always the final state.
- The base trace eases opacity (300ms `--ease-smooth`) when the sweep stops, and a screen-reader-only printed word carries the beat count and sweep state.
- The example cycles beat counts every 2.6s, pauses on hover/focus, and hands over permanently on first interaction; it stays static under `prefers-reduced-motion`.

## When to use

- Compact pulse readouts in cards and headers.

## When not to use

- Multi-lead clinical traces — use `ecg-line`.
