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

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onTranscript` | `(text) => void` | — | Fires with the transcript when “Use” is pressed |
| `defaultTranscript` | `string` | sample relay line | Transcript handed to the parent |
| `onToggle` | `(recording) => void` | — | Fires when the mic starts/stops |
| `recording` | `boolean` | — | Controlled recording state |
| `defaultRecording` | `boolean` | `false` | Initial state when uncontrolled |
| `disabled` | `boolean` | `false` | Blocks the mic and the handoff |
| `className` | `string` | — | Merged onto the root |

## Motion

- The mic stays put; the waveform / timer / “Use” pill reveals beside it with a `grid-template-rows` + `grid-template-columns` `0fr → 1fr` tween and opacity, and collapses on stop. No instant swap.
- The waveform bars carry the rose recording hue and a calm breathe; the timer is `tabular-nums` so digits never jitter.
- The mic button presses to 0.98 via the shared button motion; `prefers-reduced-motion` collapses the reveal to its end state.

## Accessibility

- The mic is a named toggle (`Voice input` / `Stop recording`) with `aria-pressed`; the pill is `aria-hidden` while collapsed.
- The timer is a `role="timer"` with a spoken “Recording, 00:00” label; the waveform is a labelled image.
- Mic and pill actions are 44px targets on touch screens.

## When to use

- Inside a composer’s action slot when dictation should hand a transcript into the draft.
- Pair it with `PromptComposer` so the text lands where the user can edit it before sending.

## When not to use

- When you only need a decorative waveform — use `audio-waveform`.
- When the product has no speech-to-text path; a mic that does nothing is worse than no mic.

## Related

- [`prompt-history`](#/docs/prompt-history) — Prompt history
- [`prompt-composer`](#/docs/prompt-composer) — Prompt composer
