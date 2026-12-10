# Audio Spectrum

Frequency bars (log-spaced 20 Hz - 20 kHz labels) with a played/unplayed split at the playhead. Bands are seek buttons with magnitude titles; a play/pause button reports state, and played bars breathe softly while playing.

## When to use

- Use it for spectrum/analyser-style previews tied to a playhead.
- Do not use it for time-domain waveforms - use `Waveform`.

## Usage

```tsx
import { AudioSpectrum } from "@kumi/ui/audio-spectrum"

<AudioSpectrum values={[0.8, 0.5, 0.3]} duration={212} defaultProgress={0.25} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Spectrum"` | Heading |
| `values` | `number[]` | 36-band sample | Magnitudes 0-1, low to high |
| `progress` / `defaultProgress` | number | `0` | Playhead 0-1 across bands |
| `onProgressChange` | `(progress) => void` | - | Fired on band activation |
| `duration` | number | - | Seconds; header shows elapsed/total |
| `playing` | boolean | internal | Played bars breathe when true |
| `onPlayingChange` | `(playing) => void` | - | Toggle callback |
| `label` | string | `"Audio spectrum"` | Group accessible name |
| `onBandHover` | `(index, value) => void` | - | Hover/focus callback |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Padding and chart height |

## Variants

- `variant`: `default` or `quiet`. `size`: padding/height. Readouts use `font-dotmatrix`.

## Accessibility

- Bands are buttons labelled "X Hz, N percent"; the readout is `aria-live`.
- Breathing uses `s02-breathe` and collapses under `prefers-reduced-motion`.

## Do / Don't

- Do drive `progress`/`playing` from your player clock.
- Don't imply real FFT data unless you pass real band magnitudes.
