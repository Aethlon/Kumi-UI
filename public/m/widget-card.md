# Widget card

Inline interactive widget surface with title and footer. Generative components render agent-returned interfaces and artifacts inside chat.

## Installation

```bash
npx shadcn@latest add @kumi/widget-card
```

## Usage

```tsx
import { WidgetCard } from "@kumi/ui/widget-card"

export default function WidgetCardDemo() {
  return (
    <WidgetCard
      title="Tokens today"
      footer={
        <p className="text-sm font-normal text-muted-foreground">
          Across 128 runs on the live grid.
        </p>
      }
    >
      <p className="font-dotmatrix text-2xl text-foreground">42,180</p>
      <p className="text-sm font-normal text-muted-foreground">18,240 in · 11,940 out</p>
    </WidgetCard>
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

- [`slide-artifact`](#/docs/slide-artifact) — Slide artifact
- [`artifact`](#/docs/artifact) — Artifact
