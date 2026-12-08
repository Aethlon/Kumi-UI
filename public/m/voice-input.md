# Voice input

Mic toggle with live waveform, elapsed timer and transcript handoff. Composer components form the prompt-input surface and its slots.

## Installation

```bash
npx shadcn@latest add @kumi/voice-input
```

## Usage

```tsx
import { VoiceInput } from "@kumi/ui/voice-input"

export default function VoiceInputDemo() {
  const [text, setText] = useState("")

  return (
    <div className="w-full max-w-lg">
      <PromptComposer
        value={text}
        onValueChange={setText}
        placeholder="Dictate a prompt, or type…"
        leftActions={<VoiceInput onTranscript={setText} />}
      />
      <p className="mt-2 px-1 font-dotmatrix text-[0.65rem] text-muted-foreground">
        {text ? `TRANSCRIPT ${text.length} CHARS` : "NO TRANSCRIPT YET"}
      </p>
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

- [`prompt-history`](#/docs/prompt-history) — Prompt history
- [`prompt-composer`](#/docs/prompt-composer) — Prompt composer
