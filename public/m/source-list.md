# Source list

Browsable source rows built on the shipped `SourceCard` (letter-tile favicon, host, snippet). Each row adds printed meta — kind, access date, relevance meter — plus pin-to-top and relevance/recent sorting.

## Installation

```bash
npx shadcn@latest add @kumi/source-list
```

## Usage

```tsx
import { SourceList } from "@kumi/ui/source-list"

<SourceList
  sources={[
    {
      id: "s1",
      title: "Token architecture",
      url: "https://kumi.aethlon.xyz/docs",
      accessed: "2026-12-08",
      relevance: 91,
    },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `sources` | `SourceListSource[]` | — | title, url, snippet, kind, accessed (ISO), relevance (0–100) |
| `title` | `string` | `"Sources"` | Header label |
| `defaultSort` | `"relevance" \| "recent"` | `"relevance"` | Initial sort |
| `pinnedIds` / `defaultPinnedIds` | `string[]` | — | Controlled or initial pinned rows |
| `onPinToggle` | `(source, pinned) => void` | — | Fires when a pin toggles |
| `onSelect` | `(source) => void` | — | Fires when a row area is clicked |
| `variant` / `size` | `"default" \| "quiet"` / `"sm" \| "md"` | `default` / `md` | Panel chrome and padding |

## Accessibility

- Pinned state is a pressed-state button with a descriptive `aria-label`; sort controls are toggle buttons.
- Relevance is a meter plus printed value; access date and kind are text.
- Source cards remain real links opening in a new tab.

## Motion

- Rows stagger in once on mount (`s02-list-in`, ≤ 290ms); the pin control replays a short eased entrance when it flips.
- Pin, sort and row states tween background, ring and transform over 200ms with `--ease-snappy`; controls have `active:` press feedback.
- Relevance meter widths tween with `--ease-smooth`; the source/pin counter rolls on change.
- `prefers-reduced-motion` collapses every tween to its end state.

## When to use

- Reference lists under a research answer.

## When not to use

- Claim-level grounding — use `citation-panel`.
