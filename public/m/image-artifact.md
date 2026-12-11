# Image artifact

Generated image in an artifact container. Generative components render agent-returned interfaces and artifacts inside chat.

## Installation

```bash
npx shadcn@latest add @kumi/image-artifact
```

## Usage

```tsx
import { ImageArtifact } from "@kumi/ui/image-artifact"

export default function ImageArtifactDemo() {
  return (
    <ImageArtifact
      title="Relay topology"
      src={SVG}
      alt="Diagram of two relays connected through a shared hub"
      caption="GENERATED · SEED 42"
      version="V2"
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

## Motion & examples

- Changing `src` crossfades the plate once (reduced motion collapses to the end state); version and caption are printed text, never colour alone.
- The example cycles plates every 2.6s, pausing on hover/focus and handing over permanently on first interaction; it stays static under reduced motion.

## Related

- [`code-artifact`](#/docs/code-artifact) — Code artifact
- [`table-artifact`](#/docs/table-artifact) — Table artifact
