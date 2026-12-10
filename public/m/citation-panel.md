# Citation panel

Claim↔source mapping for a grounded answer. Rows expand to the exact supported claim and cited snippet, with an open-source link and a jump-to-claim action your host can wire to scrolling/highlighting.

## Installation

```bash
npx shadcn@latest add @kumi/citation-panel
```

## Usage

```tsx
import { CitationPanel } from "@kumi/ui/citation-panel"

<CitationPanel
  citations={[
    {
      id: "c1",
      index: 1,
      title: "Token architecture",
      url: "https://kumi.aethlon.xyz/docs",
      claim: "Semantic tokens only.",
    },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `citations` | `CitationPanelCitation[]` | — | index, title, url, claim, snippet, accessed |
| `title` | `string` | `"Citations"` | Header label |
| `selectedId` / `defaultSelectedId` | `string` | first citation | Controlled or initial expanded row |
| `onSelect` | `(citation) => void` | — | Fires when a row is toggled |
| `onJump` | `(citation) => void` | — | Fires from “Jump to claim” in the expanded row |
| `variant` / `size` | `"default" \| "quiet"` / `"sm" \| "md"` | `default` / `md` | Panel chrome and padding |

## Accessibility

- Rows are buttons with `aria-expanded`; index, host, and access time are printed text.
- “Open source” is a real link (new tab, `rel="noreferrer"`); both actions keep visible focus rings.

## Motion

- The citation body reveals with `grid-template-rows: 0fr → 1fr` plus opacity, driven by the open state; collapsed bodies are `inert` and `aria-hidden`.
- Rows cascade in at 40ms intervals (capped at 240ms); the index tile and arrow tween on selection.
- The example rotates the expanded citation every 2.6s, pauses on hover/focus, hands over on the first select or jump, and never loops under `prefers-reduced-motion`.

## When to use

- Footnote-style grounding under a generated answer.

## When not to use

- Raw retrieval debugging — use `retrieval-trace`.
