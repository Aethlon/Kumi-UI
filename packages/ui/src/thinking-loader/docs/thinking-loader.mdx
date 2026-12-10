# Thinking loader

Pill spinner with rotating phase labels, elapsed time and phase dots. The active dot turns brand and scales up while the printed phase word carries the same meaning.

## Install

```bash
npx shadcn@latest add @kumi/thinking-loader
```

## Usage

```tsx
import { ThinkingLoader } from "@kumi/ui/thinking-loader"

<ThinkingLoader phases={["Reading the prompt", "Drafting the reply"]} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `phases` | `string[]` | `["Thinking"]` | Labels cycled every `intervalMs` |
| `intervalMs` | `number` | `1600` | Phase rotation interval |
| `showElapsed` | `boolean` | `true` | Dotmatrix elapsed readout |
| `paused` | `boolean` | `false` | Freezes phase and elapsed advance |
| `className` | `string` | - | Merged onto the root pill |

## Motion

- **Phase swap**: the phase label re-settles with a short `s02-pop-in` (fade + 8px rise, `--duration-micro`) whenever the phase advances; the pill wraps long labels instead of overflowing.
- The spinner and the elapsed readout are quiet; the dots tween background/transform over 200ms `--ease-snappy` (the active dot turns brand and scales up).
- `paused` freezes both the phase rotation and the elapsed readout; the living example pauses on hover/focus and hands over on interaction.
- Under `prefers-reduced-motion` the first phase renders as plain static text with elapsed held at `00:00` - no loop.

## Accessibility

- `role="status"` on the pill with `aria-label` set to the current phase, so the printed word and the announced word match.
- The inner spinner is `aria-hidden` (it is decorative next to the printed phase) so the pill is the only status region.
- Elapsed time and dots are `aria-hidden` decoration.
- Long phase words truncate inside the pill (`min-w-0`) instead of overflowing at 390px.

## Do / don't

- Do keep phase labels short and in plain language.
- Don't use it as the only progress signal for long jobs - pair it with a real progress or status surface.
