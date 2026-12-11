# GeneratedTextCard

GeneratedTextCard presents one AI text result: a sparkle header with an AI badge, the result streamed in through StreamingText, and a footer with derived word count, reading time, and token count beside Copy and Regenerate actions. Regenerate remounts the stream under a new key, and when you pass a `texts` cycle it advances to the next result and wraps around.

## Installation

```bash
npx shadcn@latest add @kumi/generated-text-card
```

## Usage

```tsx
import { GeneratedTextCard } from "@kumi/ui/generated-text-card"

const TEXTS = [
  "Search is faster, errors explain the fix, and notifications stay quiet until they matter.",
  "A tighter cut: everything secondary moved below the fold.",
]

<GeneratedTextCard title="Release summary" texts={TEXTS} />
```

With a single result, pass `text` instead — Regenerate still replays the stream from the start.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | — | Single generated result. Ignored when `texts` is non-empty. |
| `texts` | `readonly string[]` | — | Cycle of results Regenerate steps through, wrapping to the first. |
| `title` | `string` | `"Generated text"` | Header label and the card's accessible name. |
| `badgeLabel` | `string` | `"AI"` | Header badge text. |
| `hideBadge` | `boolean` | `false` | Hides the header badge. |
| `speed` / `chunk` / `startDelay` / `cursor` | — | StreamingText defaults | Forwarded to the streaming body. |
| `tokenCount` | `number` | derived | Footer token count. Otherwise estimated as `ceil(length / 4)` for the current text. |
| `copyLabel` / `copiedLabel` / `regenerateLabel` | `string` | `"Copy"` / `"Copied"` / `"Regenerate"` | Action labels. |
| `emptyLabel` | `string` | `"Nothing generated yet."` | Placeholder when there is no text; Copy and Regenerate are disabled. |
| `disabled` | `boolean` | `false` | Disables both actions. |
| `onCopy` | `(text: string) => void` | — | Fired with the copied text after the clipboard write. |
| `onRegenerate` | `(index: number, text: string) => void` | — | Fired with the new cycle index and text. |
| `onComplete` | `() => void` | — | Fired once when the current stream finishes. |
| `variant` | `"default" \| "quiet"` | `"default"` | `quiet` drops the card fill to the page canvas for provisional drafts. |
| `size` | `"sm" \| "md"` | `"md"` | Card padding. |
| `className` | `string` | — | Merged after the variant classes. |

## Variants

- `variant="quiet"` — border-only card on the page background; use for drafts that are not final results.
- `size="sm"` — tighter padding for dense transcript columns.

## Accessibility

The streaming body inherits StreamingText's polite live region, and users with `prefers-reduced-motion` see the full text immediately with no caret. Copy announces its flip to "Copied" through `aria-live`, and both actions are native buttons with the standard focus-visible ring, so they are fully keyboard operable. The footer meta is plain dotmatrix text; if your copy announces counts often, keep results short.

## Do / Don't

- Do pass finished strings: StreamingText replays whenever the text changes, so drive real token streams elsewhere and hand this card complete results.
- Do give `texts` a small cycle (two or three) when Regenerate should offer alternatives.
- Don't use it for static documentation prose — the stream implies a live generation that is not happening.
- Don't nest it inside another card; the hairline well already frames the generated region.

## Interaction

- State changes are eased tweens (150–300ms); nothing snaps and no animation
  blocks input.
- Interactive targets are at least 44px tall with focus-equivalent states —
  no hover-only affordances, and nothing overflows horizontally at 390px.
- Status and kind colours sit on indicators only and always pair with a
  printed word.
- The example is a living demo: it autoplays its primary state roughly every
  2.6s, pauses on hover/focus, hands over permanently on first interaction,
  cleans up its timers on unmount, and renders a static representative state
  under `prefers-reduced-motion`.
