# Citation List

A numbered list of `CitationCard`s anchored to a claim line. Hovering, tabbing to, or focusing a citation highlights it, dims the others, updates the claim marker, and reports focus — the same focus contract as `CitedAnswer`, without parsing inline markers.

## Installation

```bash
npx shadcn@latest add @kumi/citation-list
```

## Usage

```tsx
import { CitationList } from "@kumi/ui/citation-list"

<CitationList
  claim="Heartbeats run every 30 seconds."
  citations={[
    { id: "c1", title: "Relay telemetry handbook", source: "Handbook", excerpt: "Heartbeats arrive every 30 seconds…", locator: "§2" },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Sources"` | Panel heading |
| `claim` | string | — | Sentence above the list; gains an ordinal marker for the focused citation |
| `citations` | `CitationListItem[]` | required | `id`, `title`, `source`, `excerpt`, optional `url`, `locator`, `year` |
| `onCitationFocus` | `(citation, index) => void` | — | Fired when hover/focus lands on a citation |
| `variant` / `size` | cva variants | `default` | `default \| muted \| quiet`; `sm \| default \| lg` |

## Accessibility

- Focus tracking works from each card’s own controls (expand toggle, open link), so keyboard users get the same highlighting without nested interactive wrappers.
- The focused ordinal is text in dot-matrix, mirrored in the “FOCUSING [n]” counter.
- Dimming is opacity-only and collapses under `prefers-reduced-motion`. The claim ordinal marker fades in as focus moves; focusing works by hover, tap (on the card toggle), or tab — never hover alone.
