# Audio waveform

Voice waveform bars with a playing breathe state. Generative components render agent-returned interfaces and artifacts inside chat.

## Installation

```bash
npx shadcn@latest add @kumi/audio-waveform
```

## Usage

```tsx
import { AudioWaveform } from "@kumi/ui/audio-waveform"

export default function AudioWaveformDemo() {
  return (
    <div className="grid gap-5">
      <AudioWaveform
        playing
        data={[0.4, 0.7, 0.5, 0.9, 0.6, 1, 0.75, 0.45, 0.8, 0.55, 0.95, 0.5, 0.65, 0.85, 0.4, 0.6]}
      />
      <AudioWaveform data={[0.3, 0.5, 0.35, 0.6, 0.4, 0.55, 0.3, 0.5]} />
    </div>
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

- [`image-viewer`](#/docs/image-viewer) — Image viewer
- [`document-viewer`](#/docs/document-viewer) — Document viewer
