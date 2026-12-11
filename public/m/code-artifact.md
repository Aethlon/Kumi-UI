# Code artifact

Generated code in an artifact container. Generative components render agent-returned interfaces and artifacts inside chat.

## Installation

```bash
npx shadcn@latest add @kumi/code-artifact
```

## Usage

```tsx
import { CodeArtifact } from "@kumi/ui/code-artifact"

export default function CodeArtifactDemo() {
  return (
    <CodeArtifact
      filename="relay-status.ts"
      language="ts"
      version="V3"
      code={'export const relay = await kumi.relays.get("relay-07")\nreturn relay.status'}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `filename` | string | — | Artifact heading (the file name) |
| `language` | string | — | Language label shown by the code block |
| `code` | string | — | Source text rendered in the artifact |
| `version` | string | — | Revision badge in the artifact header |
| `className` | string | — | Additional classes merged onto the artifact root |

## Accessibility

- Generated content keeps a labelled container; interactive results announce their state in text.
- Version labels are real text, so a revision is never identified by position alone.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Reach the artifact's controls.

## Motion

- Code enters (and any filename/version/code swap re-enters) with a short `s02-reveal` (250ms, ease-smooth), collapsing to the instant end state under `prefers-reduced-motion`. Long lines scroll inside the code block, so nothing overflows at 390px.
- The example autoplays through three deterministic snippets every ~2.6s, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.

## When to use

- Agent-returned interfaces inside chat.
- Artifacts are versioned: label the revision.

## When not to use

- When a plain answer is clearer — generated UI is for interactive results.

## Related

- [`table-artifact`](#/docs/table-artifact) — Table artifact
- [`widget-card`](#/docs/widget-card) — Widget card
