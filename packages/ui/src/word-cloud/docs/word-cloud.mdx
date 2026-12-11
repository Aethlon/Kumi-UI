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

- `words` - `WordCloudWord[]`: `{ id?, text, weight, hint? }`. Order is preserved; sort before passing for a classic cloud feel.
- `selectedId` / `defaultSelectedId` / `onWordSelect(word)` - selection state.
- `minSizeRem` (0.75) / `maxSizeRem` (2) - size range in rem, scaled by `size`.
- `hideReadout` - hides the selected-word line.
- `variant` - `default` | `mono` (dotmatrix face). `size` - `sm` | `md` | `lg`.

## Motion

- **Split Text entrance**: words settle from a short blur/offset one after the
  other, ordered by weight (heaviest first) with the stagger capped at 240ms
  (300ms tween) so large clouds never drag. The flex layout is reserved from
  the first frame - only `transform`, `opacity` and `filter` animate. The
  entrance replays only when the word set changes, not on selection.
- **Shiny Text**: the selected word runs a one-shot sheen sweep across its
  glyphs (a brand-to-foreground gradient clipped to the text) before settling
  on brand with its underline.
- **Count Up**: the readout weight tweens from the previous value to the next
  over ~320ms; the readout line re-pops per selection.
- Under `prefers-reduced-motion` every word renders at its final size and
  colour with no entrance, no sheen and an instant readout.

## Accessibility

- Every word is a button with an `aria-label` of "text, weight N" - weight is never conveyed by size alone. Selection exposes `aria-pressed` and the readout is `aria-live="polite"`.
- The group label names the word count and the most frequent term.
- Hover lift is an eased snappy tween with an identical focus-visible equivalent, disabled under reduced motion. Every word is a 44px-tall target with an eased press scale.
- The living example walks the selection every 2.6s, pauses on hover/focus, hands over permanently on the first pick, and stays static under reduced motion.

## When to use

- Term frequency, ticket themes, search trends - glanceable weight at a glance.

## When not to use

- When precise comparison matters (use a bar chart) or the word list is long enough to read as a paragraph.
