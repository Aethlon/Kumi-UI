# Run Replay

A scrubber for replaying a finished run: play/pause, back-to-start, a range slider and clickable markers.

## When to use

- Use it above a recorded run timeline so readers can step through what happened.
- Do not use it for live runs — transport belongs on `run-controls-bar`.

## Install

```tsx
import { RunReplay } from "@kumi/ui/run-replay"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| durationSeconds | number | 90 | Total run length |
| initialPosition | number | 0 | Starting playhead (seconds, clamped) |
| markers | RunReplayMarker[] | [] | `{at, label}` jump chips under the scrubber |
| onScrub | (position) => void | — | Fires on every playhead change |
| onPlayingChange | (playing) => void | — | Fires when playback toggles or ends |

## Accessibility

- The playhead is a native range input (arrow keys scrub) with a visible focus ring and an `aria-valuetext` clock readout.
- Play/pause is one button whose label always matches its action; the ticking time is muted from the live region while playing.
- Playback never autoplays; it only advances after an explicit Play press, so reduced-motion users are never set in motion unprompted.

## Motion

- The playhead rail fills with a 300ms `--ease-smooth` width tween, and marker ticks ride the same rail.
- Play/Pause swaps its icon with a 240ms eased pop; transport and marker chips give press feedback and grow to 44px on touch.
- `prefers-reduced-motion` keeps the readout instant.

## Do / Don't

- Do wire `onScrub` to your timeline so the playhead seeks the real recording.
- Don't exceed ~2× tick updates per second in consumers; the readout is text, not a ticker.
