# Voice Composer

A prompt composer with a microphone toggle, animated waveform bars and recording timer. Composer components form the prompt-input surface and its slots.

## Installation

```bash
npx shadcn@latest add @kumi/voice-composer
```

## Usage

```tsx
import { VoiceComposer } from "@kumi/ui/voice-composer"

export default function VoiceComposerExample() {
  const [sent, setSent] = React.useState<string[]>([])
  const [log, setLog] = React.useState<string[]>([])
  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <VoiceComposer
        onRecordingChange={(recording, seconds) => setLog((c) => [...c.slice(-2), recording ? "recording started" : `recording stopped at ${seconds}s`])}
        onSubmit={(text) => setSent((c) => [...c, text])}
      />
      <ul className="flex flex-col gap-1" aria-label="Voice activity">
        {[...log, ...sent.map((t) => `sent: ${t}`)].map((line, i) => (
          <li key={i} className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground">{line}</li>
        ))}
      </ul>
    </div>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string` | `""` | Controlled or uncontrolled draft text |
| `placeholder` | `string` | mic hint | Textarea placeholder |
| `disabled` | `boolean` | `false` | Blocks typing, mic and send |
| `onValueChange` | `(value) => void` | — | Fires on every edit |
| `onSubmit` | `(text) => void` | — | Fires with the trimmed message |
| `onRecordingChange` | `(recording, seconds) => void` | — | Fires on mic start/stop |
| `recording` | `boolean` | — | Controlled recording state |
| `defaultRecording` | `boolean` | `false` | Initial state when uncontrolled |
| `id` / `className` | `string` | — | Root identity and styling |
| `variant` / `size` | `default\|quiet` / `sm\|md` | `default` / `md` | Shell and density |

## Accessibility

- The textarea carries an `aria-label="Prompt"`; send is disabled (not just dimmed) when empty.
- The mic is a named toggle (`Start/Stop voice input`) with `aria-pressed`; the recording status line is a polite live region.
- Focus rings come from the shared `Button` / `Textarea` primitives.

## Motion

- The recording waveform and timer are the only moving parts: bars tween height and hue (rose while recording) on a deterministic wave, and the status word re-settles with a short eased pop.
- The waveform freezes under `prefers-reduced-motion`; the printed RECORDING / MIC IDLE words carry the state either way.
- Press, hover and focus tween through the shared button motion (200ms `--ease-snappy`, press at 0.985 scale).
- Transitions are eased tweens only — never spring physics.

## When to use

- Prompt input is a system: tray, modes, model and send state.
- Keep the bar under ~72px tall on mobile.

## When not to use

- For plain comments between people — a simple textarea is enough.

## Related

- [`voice-waveform-input`](#/docs/voice-waveform-input) — Voice waveform input
- [`word-count`](#/docs/word-count) — Word Count
