# Mic button press

A press-and-hold microphone control for composers. Holding (pointer down, or Space/Enter while focused) starts recording and shows a live dotmatrix timer; releasing ends the clip and reports its length in seconds.

## When to use

- Use it for push-to-talk voice input in a composer toolbar.
- Do not use it for toggle-style recording with a transcript panel; use `VoiceInput`.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| label | string | `"Hold to record"` | Accessible name and idle hint |
| recordingLabel | string | `"Recording, release to stop"` | Accessible name while recording |
| disabled | boolean | `false` | Blocks starting a recording |
| onPressStart | () => void | - | Fired once when a hold begins |
| onPressEnd | (durationSeconds) => void | - | Fired on release with the clip length |
| onRecordingChange | (recording) => void | - | Fired on start and release |
| variant | `"default" \| "quiet"` | `"default"` | Bordered pill or flush |
| size | `"sm" \| "md"` | `"md"` | Density |

## Accessibility

The button carries `aria-pressed` while recording, its name includes the live `mm:ss` readout, and the timer exposes `role="timer"`. While held the control keeps its depressed state (scale plus the rose tone) for the whole recording, so a long hold never looks released; the recording dot breathes instead of flickering. Keyboard hold (Space/Enter down/up) mirrors pointer hold, and all motion collapses under reduced motion. Cleanup on unmount stops any active recording timer.

## Do / don't

- Do handle `onPressEnd` being called for very short clips; discard under ~1s clips if your product requires it.
- Do not rely on click: there is deliberately no click-to-toggle behaviour.
