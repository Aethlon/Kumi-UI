# Knowledge panel

What the agent grounded on, in one panel: retrieved sources (rendered with the shipped `SourceCard`) and the facts extracted from them, each with a printed confidence and a link back to its source title.

## Installation

```bash
npx shadcn@latest add @kumi/knowledge-panel
```

## Usage

```tsx
import { KnowledgePanel } from "@kumi/ui/knowledge-panel"

<KnowledgePanel
  sources={[{ id: "s1", title: "Token architecture", url: "https://kumi.aethlon.xyz/docs" }]}
  facts={[{ id: "f1", text: "Semantic tokens only.", sourceId: "s1", confidence: 94 }]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `sources` | `KnowledgePanelSource[]` | — | id, title, url, snippet, accessed |
| `facts` | `KnowledgePanelFact[]` | — | id, text, sourceId, confidence (0–100) |
| `title` | `string` | `"Knowledge"` | Header label |
| `defaultTab` | `"sources" \| "facts"` | `"sources"` | Initial tab |
| `onSourceSelect` / `onFactSelect` | `(item) => void` | — | Selection callbacks |
| `variant` / `size` | `"default" \| "quiet"` / `"sm" \| "md"` | `default` / `md` | Panel chrome and padding |

## Accessibility

- Tabs use `role="tablist"`/`tab` with `aria-selected`; fact rows are buttons with `aria-expanded`.
- Confidence is a meter plus printed percentage; source origin is printed as text.
- Source cards keep their link semantics and focus rings.

## Motion

- Switching tabs replays a keyed `s02-reveal` on the panel and `s02-list-in` staggers the rows (stagger capped at ~300ms); nothing swaps instantly.
- A fact's selection dot pops in with `s02-check-pop`, its row highlight tweens, and the confidence bar fills with a `--duration-layout` `--ease-smooth` transition.
- Tabs and fact rows keep 44px targets on touch, carry press feedback, and collapse to compact heights from `sm:` up. All motion is disabled under `prefers-reduced-motion`.

## When to use

- Answer-grounding views that pair citations with extracted claims.

## When not to use

- A bare list of links — use `source-list`.
