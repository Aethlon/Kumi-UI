# Audio waveform

Voice waveform bars with a playing breathe state. Bars are brand-coloured while playing and muted when paused; the state is also named in the accessible label.

## Installation

```bash
npx shadcn@latest add @kumi/audio-waveform
```

## Usage

```tsx
import { AudioWaveform } from "@kumi/ui/audio-waveform"

export default function AudioWaveformDemo() {
  return (
    <div className="grid gap-5">
      <AudioWaveform
        playing
        data={[0.4, 0.7, 0.5, 0.9, 0.6, 1, 0.75, 0.45, 0.8, 0.55, 0.95, 0.5, 0.65, 0.85, 0.4, 0.6]}
      />
      <AudioWaveform data={[0.3, 0.5, 0.35, 0.6, 0.4, 0.55, 0.3, 0.5]} />
    </div>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `number[]` | — | Bar amplitudes; heights scale to the largest value |
| `playing` | `boolean` | `false` | Brand bars with a slow breathe loop; also exposed as `data-playing` |
| `label` | `string` | `"Audio waveform"` | Base accessible name; the spoken name appends `, playing` or `, paused` |
| `className` | `string` | — | Additional classes merged onto the root |

## Accessibility

- The root is `role="img"` with a label that names the playing state in words — colour and motion never carry state alone.
- Bars are `aria-hidden` decoration; set `label` to describe the clip (e.g. the voice-note title).

## Motion

- The waveform enters once with a staged pop (`s02-pop-in`); bar height tweens over 300ms with `--ease-smooth` when `data` changes.
- While `playing`, bars breathe (`s02-breathe`) with a capped per-bar phase delay (≤720ms of offset, looping). All of it collapses to the static end state under `prefers-reduced-motion`.

## When to use

- A compact voice/activity indicator inside chat, messages, or generated audio cards.

## When not to use

- Seeking or playback control — use `audio-card` for a scrubbable transport.
- Long-form audio analysis — `audio-waveform` is a glanceable indicator, not a waveform editor.

## Related

- [`audio-card`](#/docs/audio-card) — Audio card
- [`audio-player-card`](#/docs/audio-player-card) — Audio player card
- [`document-viewer`](#/docs/document-viewer) — Document viewer
