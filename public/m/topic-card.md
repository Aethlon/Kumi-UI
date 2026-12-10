# Topic card

One tracked topic: relative size bar, mention volume, and a sentiment word with a signed score. Use it in a ranked topic list or on its own when a single theme needs a glanceable read.

## Installation

```bash
npx shadcn@latest add @kumi/topic-card
```

## Usage

```tsx
import { TopicCard } from "@kumi/ui/topic-card"

<TopicCard
  topic={{ id: "A013F", label: "Matte surfaces", mentions: 1284, size: 92, sentiment: 0.42, trend: "up" }}
  selected
  onSelect={(topic) => select(topic)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `topic` | `Topic` | — | id, label, mentions, size (0–100), sentiment (-1–1), trend, description |
| `variant` | `default \| quiet` | `default` | Card tone; quiet drops the fill and shadow |
| `size` | `sm \| md` | `md` | Padding step |
| `selected` | boolean | `false` | Selected ring plus SELECTED badge |
| `onSelect` | `(topic) => void` | — | Makes the card a keyboard-operable button (Enter/Space) |

## Accessibility

- Sentiment is a word (POSITIVE / NEUTRAL / NEGATIVE) plus a signed score — never color alone.
- The size bar exposes `role="img"` with a percent label; mentions are plain tabular text.
- Selectable cards are real buttons in behavior: focus ring, `aria-pressed`, Enter/Space activation.
- Motion is an eased width tween on the size bar and collapses under `prefers-reduced-motion`.

## When to use

- A single topic in a detail pane, or rows inside a topic list.
- When volume and mood both matter.

## When not to use

- Short status labels — that is Badge.
- Named people or organizations — use Entity card.
