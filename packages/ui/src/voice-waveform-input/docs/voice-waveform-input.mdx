# Voice waveform input

Microphone toggle with deterministic waveform bars and a recording timer. Bars animate (eased pulse per bar) only while recording and only when `prefers-reduced-motion` allows; otherwise they render as static heights.

## Installation

```bash
npx shadcn@latest add @kumi/voice-waveform-input
```

## Usage

```tsx
import { VoiceWaveformInput } from "@kumi/ui/voice-waveform-input"

export function Demo() {
  return <VoiceWaveformInput onStop={(seconds) => finish(seconds)} />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `recording` / `defaultRecording` | `boolean` | — / `false` | Controlled or uncontrolled state |
| `onRecordingChange` | `(recording) => void` | — | Fires on toggle |
| `onStop` | `(seconds) => void` | — | Elapsed seconds when stopping |
| `bars` | `number` | `24` | Waveform bar count |
| `label` | `string` | `"Voice input"` | Idle status text |
| `variant` / `size` | `default\|compact` / `sm\|md` | `default` / `md` | Density |

## Accessibility

- Toggle button is labelled Start/Stop recording with `aria-pressed`; status text is `aria-live="polite"`; timer carries an “elapsed” aria-label.
- Bars are `aria-hidden` decoration with SSR-stable heights (no random values).
- Reduced motion: `matchMedia` listener + `motion-safe:` classes — bars never pulse for reduced-motion users.

## Motion & state

- `data-state` on the root reports `recording` / `idle`; bar heights and hues tween over 200ms `--ease-snappy` (rose while recording), and the mic presses through the shared button motion.
- The mic is a 44px target on touch screens; the root is a wrapping flex row, so nothing overflows at 390px.
- Printed `Recording…` text and the rose timer carry the state without relying on colour or animation.

## Do / don't

- Do own the actual MediaRecorder in the parent; this component only models state + visuals.
- Don't rely on bar animation to convey recording state — the Stop icon, rose timer, and text all say it too.

## Related

- [`quick-bar`](#/docs/quick-bar) — full composer bar that can host this toggle.
- [`chat-composer`](#/docs/chat-composer) — richer composer with dictation built in.
