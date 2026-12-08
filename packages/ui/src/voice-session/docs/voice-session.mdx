# Voice session

Live voice call with user and agent waveforms, a measured gap, transcript lines and ASR / LLM / TTS latency. Generative components render agent-returned interfaces and artifacts inside chat.

## Installation

```bash
npx shadcn@latest add @kumi/voice-session
```

## Usage

```tsx
import { VoiceSession } from "@kumi/ui/voice-session"

export default function VoiceSessionDemo() {
  const [live, setLive] = React.useState(true)

  return (
    <VoiceSession
      active={live}
      onEnd={() => setLive(false)}
      latency={{ asr: 84, llm: 212, tts: 96 }}
      transcript={[
        {
          speaker: "user",
          text: "Summarize the relay logs from this morning and flag anything that changed.",
          time: "00:12",
        },
        {
          speaker: "agent",
          text: "Heartbeat interval moved from 30s to 45s in relay-42. Everything else matches yesterday.",
          time: "00:19",
        },
        {
          speaker: "user",
          text: "Draft the reply, but keep it under three sentences.",
          time: "00:27",
        },
        {
          speaker: "agent",
          text: "Draft is ready in your inbox — one line on the interval change, nothing else touched.",
          time: "00:33",
        },
      ]}
    />
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Generated content keeps a labelled container; interactive results announce their state in text.
- Version labels are real text, so a revision is never identified by position alone.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Reach the artifact's controls.

## Motion

- Artifacts enter once with ease-smooth; interactive widgets keep state changes to opacity and color.
- Playing / breathing states are slow alive cues, disabled under reduced-motion.
- Transitions are eased tweens only — never spring physics.

## When to use

- Agent-returned interfaces inside chat.
- Artifacts are versioned: label the revision.

## When not to use

- When a plain answer is clearer — generated UI is for interactive results.

## Related

- [`flow-builder`](#/docs/flow-builder) — Flow builder
- [`generative-form`](#/docs/generative-form) — Generative form
