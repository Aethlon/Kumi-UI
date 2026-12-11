# Audio Card

An audio track card with a data-driven waveform, a simulated play/pause
transport, click-and-keyboard seeking, and current/duration times in
`font-dotmatrix`. No audio file is loaded — playback is simulated with state,
so it works for previews of generated audio, voice notes, and tracks.

## When to use

- Use it to present one track (voice note, generated sting, recording) with a
  scrubbable waveform and times.
- Do not use it as a real media player for long-form audio; wire `playing` /
  `currentTime` to your own transport if you need actual playback.

## Install

```tsx
import { AudioCard } from "@kumi/ui/audio-card"
```

Composes the `Button`, `Badge`, and `Progress` primitives (relative sibling
imports `../button/button`, `../badge/badge`, `../progress/progress`) and
consumes semantic tokens only.

## Usage

```tsx
<AudioCard
  title="Standup recap — Tuesday"
  subtitle="Recorded in the product sync"
  kind="Voice note"
  waveform={[0.3, 0.8, 0.5, 0.9, 0.4]}
  duration={96}
/>
```

Play advances the brand-colored bars, the cursor, the slim `Progress` line,
and the current-time readout. Clicking anywhere on the waveform seeks to that
position; pressing play at the end restarts from zero.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | — | Track title beside the play control |
| `subtitle` | string | — | Optional secondary line under the title |
| `kind` | string | `"Audio"` | Badge label, e.g. Voice note / Track / Generated |
| `waveform` | `readonly number[]` | built-in pattern | Amplitudes clamped to 0..1 |
| `duration` | number | `0` | Total duration in seconds |
| `playing` / `defaultPlaying` | boolean | `false` | Controlled or initial play state |
| `currentTime` / `defaultCurrentTime` | number | `0` | Controlled or initial position in seconds |
| `onPlayingChange` | `(playing: boolean) => void` | — | Toggle / end-of-track callback |
| `onCurrentTimeChange` | `(seconds: number) => void` | — | Fires on ticks and seeks |
| `onSeek` | `(seconds: number) => void` | — | Fires on click/keyboard seeks |
| `onEnded` | `() => void` | — | Fires when playback reaches the end |
| `disabled` | boolean | `false` | Disables play and seeking |
| `variant` | `default \| quiet \| muted` | `default` | Matte surface treatment |
| `size` | `sm \| md \| lg` | `md` | Padding and waveform height |
| `children` | ReactNode | — | Optional footer line under the times |

## Variants

- `variant`: `default` (card surface), `quiet` (transparent, hairline only),
  `muted` (muted well).
- `size`: `sm` / `md` / `lg` scale padding and waveform height.

## Accessibility

- The play control is a real `Button` with a dynamic `Play`/`Pause` label and
  `aria-pressed`.
- The waveform is a single `role="slider"` control (not one tab stop per bar)
  with `aria-valuemin/max/now` and a spoken `aria-valuetext` ("0:42 of 1:36").
  Arrow keys seek ±5s (`Shift` for ±1s), `Home`/`End` jump to the edges.
- The slim `Progress` mirror is `aria-hidden`; the slider is the source of
  truth for assistive tech.
- Focus rings use `focus-visible:ring-3 focus-visible:ring-ring/50`.
- The waveform is at least 44px tall and the play control is 44px, so seeking and toggling stay touch-friendly at 390px.
- Bars enter once as a staged list (`s02-list-in`, ≤300ms total); bar/cursor transitions collapse under `prefers-reduced-motion`
  (`motion-reduce:transition-none`); the track still seeks and plays.
- The live state is the printed word (`Playing` / `Paused` / `Ended` / `Ready`) beside an emerald dot while playing — never colour alone.

## Do / Don't

- Do pass real amplitudes and a real `duration` — the cursor, bars, times,
  and `Progress` all derive from them.
- Do keep `kind` short; it renders in a dotmatrix badge.
- Don't render many tab stops per bar — seeking is one slider control.
- Don't hardcode colors; played bars/cursor use `--brand` by design.
