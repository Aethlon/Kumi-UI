# UI block renderer

Agent-authored headings, stats, lists and actions from a block schema. Generative components render agent-returned interfaces and artifacts inside chat.

## Installation

```bash
npx shadcn@latest add @kumi/ui-block-renderer
```

## Usage

```tsx
import { UiBlockRenderer } from "@kumi/ui/ui-block-renderer"

export default function UiBlockRendererDemo() {
  return (
    <UiBlockRenderer
      blocks={[
        { type: "heading", text: "Q3 launch readiness" },
        {
          type: "paragraph",
          text: "The readiness sweep finished across all relay channels. Two checks are still warming up, and the rest are green for release.",
        },
        { type: "stat", label: "Release confidence", value: "86%" },
        {
          type: "image",
          src: IMAGE,
          alt: "Bar chart of rollout coverage rising across four relay channels",
          caption: "Rollout coverage by channel",
        },
        {
          type: "list",
          items: [
            "Mirror failover verified on channel three",
            "Checksum quarantine cleared after backfill",
            "Operator runbook drafted for the freeze window",
          ],
        },
        {
          type: "button",
          label: "Open launch plan",
          variant: "default",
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

- [`chart-widget`](#/docs/chart-widget) — Chart widget
- [`chart-artifact`](#/docs/chart-artifact) — Chart artifact
