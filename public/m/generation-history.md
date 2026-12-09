# Generation history

Selectable vertical history of generations with dotmatrix timestamps and a status filter. Generative components render agent-returned interfaces and artifacts inside chat.

## Installation

```bash
npx shadcn@latest add @kumi/generation-history
```

## Usage

```tsx
import { GenerationHistory } from "@/components/ui/generation-history"

export default GenerationHistoryExample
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

- [`generative-form`](#/docs/generative-form) — Generative form
- [`guidance-slider`](#/docs/guidance-slider) — Guidance slider
