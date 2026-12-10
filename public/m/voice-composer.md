# Voice Composer

A prompt composer with a microphone toggle, animated waveform bars and recording timer. Composer components form the prompt-input surface and its slots.

## Installation

```bash
npx shadcn@latest add @kumi/voice-composer
```

## Usage

```tsx
import { VoiceComposer } from "@/components/ui/voice-composer"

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

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- The textarea carries an aria-label; send state is disabled (not just dimmed) when empty.
- Focus-within lifts the whole surface so keyboard users can see where they are.
- Keyboard: `Enter` — Send the prompt; `Shift+Enter` — Insert a newline.

## Motion

- The surface lifts its shadow on focus-within (200ms, ease-smooth); the textarea auto-grows to its content.
- Send / stop states cross-fade in the same control — the bar never changes size.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Prompt input is a system: tray, modes, model and send state.
- Keep the bar under ~72px tall on mobile.

## When not to use

- For plain comments between people — a simple textarea is enough.

## Related

- [`voice-waveform-input`](#/docs/voice-waveform-input) — Voice waveform input
- [`word-count`](#/docs/word-count) — Word Count
