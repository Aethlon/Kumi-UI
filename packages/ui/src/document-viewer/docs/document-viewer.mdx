# Document viewer

Paged document reading with page navigation. Generative components render agent-returned interfaces and artifacts inside chat.

## Installation

```bash
npx shadcn@latest add @kumi/document-viewer
```

## Usage

```tsx
import { DocumentViewer } from "@kumi/ui/document-viewer"

export default function DocumentViewerDemo() {
  return (
    <DocumentViewer
      title="Relay telemetry handbook"
      pages={[
        "Section 1 — Heartbeats arrive every 30 seconds from each relay channel. Two consecutive misses mark the relay offline and page the operator on call.",
        "Section 2 — Throttle is reported as a percentage of the link budget. Values above 90% for five minutes trigger an automatic mirror failover.",
        "Section 3 — Frames are checksummed before storage. Corrupt frames are quarantined and counted in the nightly integrity report.",
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | — | Document heading |
| `pages` | `string[]` | — | Page bodies; empty renders `No pages.` with a `0 / 0` indicator |
| `defaultPage` | number | `0` | Initial page. Changing it later moves the viewer (prev/next stay manual between changes) |
| `className` | string | — | Additional classes merged onto the root |

## Accessibility

- Generated content keeps a labelled container; interactive results announce their state in text.
- Version labels are real text, so a revision is never identified by position alone.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Reach the artifact's controls.

## Motion

- Page turns stage in with a short `s02-list-in` reveal (250ms) keyed to the page, and the `n / total` indicator is a polite live region so turns are announced. The body scrolls inside its own container (`overscroll-contain`); motion collapses to the instant page under `prefers-reduced-motion`.
- Prev/next grow to 44px targets on coarse pointers and disable at the ends.
- The example autoplays through the three sections every ~2.6s, pauses on hover/focus, hands over permanently on the first page interaction, and stays static under reduced motion.

## When to use

- Agent-returned interfaces inside chat.
- Artifacts are versioned: label the revision.

## When not to use

- When a plain answer is clearer — generated UI is for interactive results.

## Related

- [`flow-builder`](#/docs/flow-builder) — Flow builder
- [`canvas-artifact`](#/docs/canvas-artifact) — Canvas artifact
