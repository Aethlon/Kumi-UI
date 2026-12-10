# Word Cloud

Weighted text layout: each word is a button whose type size scales linearly
between `minSizeRem` and `maxSizeRem` by weight. The heaviest word reads at
full foreground; lighter words step down through muted tones. Selecting a
word surfaces its weight in the readout line.

## Installation

```bash
npx shadcn@latest add @kumi/word-cloud
```

## Usage

```tsx
import { WordCloud } from "@kumi/ui/word-cloud"

<WordCloud
  words={[
    { text: "observability", weight: 96, hint: "top term this week" },
    { text: "latency", weight: 74 },
    { text: "tracing", weight: 61 },
  ]}
/>
```

## API

- `words` — `WordCloudWord[]`: `{ id?, text, weight, hint? }`. Order is preserved; sort before passing for a classic cloud feel.
- `selectedId` / `defaultSelectedId` / `onWordSelect(word)` — selection state.
- `minSizeRem` (0.75) / `maxSizeRem` (2) — size range in rem, scaled by `size`.
- `hideReadout` — hides the selected-word line.
- `variant` — `default` | `mono` (dotmatrix face). `size` — `sm` | `md` | `lg`.

## Accessibility

- Every word is a button with an `aria-label` of "text, weight N" — weight is never conveyed by size alone. Selection exposes `aria-pressed` and the readout is `aria-live="polite"`.
- The group label names the word count and the most frequent term.

## Motion

- Hover lift is an eased snappy tween, disabled under reduced motion.

## When to use

- Term frequency, ticket themes, search trends — glanceable weight at a glance.

## When not to use

- When precise comparison matters (use a bar chart) or the word list is long enough to read as a paragraph.
