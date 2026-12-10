# Text stack

Title, subtitle and dotmatrix meta stacked in one column, with an optional trailing slot. Inter carries the language lines; OpenMono (`font-dotmatrix`) carries the meta line.

## When to use

- Use it for list rows, cards and headers that need a title + supporting line + telemetry line.
- Use plain paragraphs for prose that should wrap - stack lines truncate by design.
- Do not put bold or headings inside; title weight stays `font-normal`.

## Install

```tsx
import { TextStack } from "@kumi/ui/text-stack"
```

## Usage

```tsx
<TextStack
  title="Nightly eval - run A013F"
  subtitle="Passing with three flaky traces flagged"
  meta="08:42 - 98%"
  trailing={<Badge>98%</Badge>}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | - | Primary line (truncates) |
| `subtitle` | `ReactNode` | - | Muted secondary line (truncates) |
| `meta` | `string` | - | Dotmatrix telemetry line |
| `trailing` | `ReactNode` | - | Node pinned opposite the text column |
| `align` | `"start" \| "center" \| "end"` | `"start"` | Text alignment |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Title size and stack gap |
| `children` | `ReactNode` | - | Extra content inside the column |
| `className` | `string` | - | Merged after component classes |

Slots: `text-stack`, `text-stack-text`, `text-stack-title`, `text-stack-subtitle`, `text-stack-meta`, `text-stack-trailing`.

## Motion

- **Split Text (words) x Blur Text**: string `title`, `subtitle` and `meta` lines split into words that settle from a short blur/offset, staggered left to right (subtitle and meta follow the title on a small base delay). The stagger is capped so long lines never drag, and the blur is dropped past 24 words to keep the filter cost bounded.
- Words stay `inline-block`, so the line keeps its natural width and wrapping - only `transform`, `opacity` and `filter` animate, and nothing below the stack shifts.
- Lines re-key on content change, so swapping the title replays the reveal in place.
- Under `prefers-reduced-motion` the words render as plain static spans in their final state.

## Accessibility

- Animated words are `aria-hidden`; the line carries the final text as its accessible name (`aria-label`), following the TextScramble pattern.
- A string `title` also sets the `title` attribute so truncated text stays recoverable.
- Safe at 390px: the column is `min-w-0` and trailing content never pushes it off-screen.

## Do / don't

- Do keep meta to counters/IDs/timestamps, not sentences.
- Don't nest a TextStack inside another TextStack column.
