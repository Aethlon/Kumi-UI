# Media Player Bar

A compact transport bar composing `Button` and `Slider`: previous, -10s, play/pause, +10s, next, a seek slider, volume/mute, and elapsed/remaining times. Playback is simulated state advancing one second at a time.

## When to use

- Use it for inline media previews, embeds and generated artifacts.
- Do not use it as a production player - wire a real media element through the controlled props.

## Usage

```tsx
import { MediaPlayerBar } from "@kumi/ui/media-player-bar"

<MediaPlayerBar
  title="Night Drive"
  subtitle="The North Loop"
  duration={214}
  onNext={() => console.log("next")}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `subtitle` | string | `"Untitled media"` / - | Left-side labels |
| `duration` | number | `214` | Seconds |
| `position` / `defaultPosition` | number | `0` | Playhead seconds |
| `onPositionChange` | `(position) => void` | - | Seek/skip/advance callback |
| `playing` / `defaultPlaying` | boolean | `false` | Simulated playback |
| `onPlayingChange` | `(playing) => void` | - | Play/pause callback |
| `volume` / `defaultVolume` | number | `70` | 0-100 |
| `onVolumeChange` | `(volume) => void` | - | Volume callback (unmutes when raised) |
| `muted` / `defaultMuted` | boolean | `false` | Mute state |
| `onMutedChange` | `(muted) => void` | - | Mute callback |
| `onPrevious` / `onNext` | `() => void` | restart / seek-end | Track navigation hooks |
| `showVolume` | boolean | `true` | Volume group (auto-hidden below 520px) |
| `disabled` | boolean | `false` | Locks all controls |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Padding |

## Variants

- `variant`: `default` or `quiet`. `size`: padding. Times/volume use `font-dotmatrix`.

## Accessibility

- Buttons are labelled Previous, Back 10 seconds, Play/Pause, Forward 10 seconds, Next, Mute/Unmute; sliders are labelled `Seek` and `Volume` and follow the Base UI slider keyboard contract.
- At 390px the volume group hides and the seek slider keeps the remaining width - the bar never overflows the page.

## Do / Don't

- Do handle `onNext`/`onPrevious` to change tracks (the bar only reports intent).
- Don't expect real audio - this is simulated transport state.
