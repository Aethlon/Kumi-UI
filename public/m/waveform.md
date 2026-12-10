# Waveform

Amplitudes as bars with a played/unplayed split and a moving playhead. Bars are seek buttons; a built-in play/pause button reports state through `onPlayingChange` (the component does not advance time itself - drive `progress` from your player/interval).

## When to use

- Use it for audio clips, voice notes and preview scrubbing.
- Do not use it for frequency data - use `AudioSpectrum`.

## Usage

```tsx
import { Waveform } from "@kumi/ui/waveform"

<Waveform values={[0.4, 0.8, 0.3]} duration={184} defaultProgress={0.2} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | - | Optional heading + time readout |
| `values` | `number[]` | 48-bar sample | Amplitudes 0-1 |
| `progress` / `defaultProgress` | number | `0` | Playhead 0-1 |
| `onProgressChange` | `(progress) => void` | - | Fired on bar activation |
| `duration` | number | - | Seconds; enables elapsed/total times |
| `playing` | boolean | internal | Playback flag (played bars breathe) |
| `onPlayingChange` | `(playing) => void` | - | Toggle callback |
| `label` | string | `"Waveform"` | Group accessible name |
| `onBarHover` | `(index, progress) => void` | - | Hover/focus callback |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Padding and bar height |

## Variants

- `variant`: `default` or `quiet`. `size`: padding/height. Times use `font-dotmatrix`.

## Accessibility

- Bars are buttons labelled by seek time; the group is labelled; the playhead is decorative.
- Played-bar breathing uses `s02-breathe`, which collapses under `prefers-reduced-motion`.

## Do / Don't

- Do drive `progress` from your real player clock.
- Don't pass hundreds of bars - downsample peaks first.
