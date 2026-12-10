# Split Diff

Side-by-side diff computed from before/after file contents with a small LCS line diff. Changed lines pair up row-for-row; pure additions/deletions leave the opposite pane blank. Panes stack vertically below `sm` and each scrolls horizontally on its own.

## Installation

```bash
npx shadcn@latest add @kumi/split-diff
```

## Usage

```tsx
import { SplitDiff } from "@kumi/ui/split-diff"

<SplitDiff filename="src/theme.ts" oldCode={BEFORE} newCode={AFTER} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `oldCode` | string | — | Previous contents |
| `newCode` | string | — | Next contents |
| `filename` | string | `"Split diff"` | Header label with `+n`/`−n` badges |
| `wrap` | boolean | `false` | Wrap instead of per-pane horizontal scroll |
| `showGutter` | boolean | `true` | Per-pane line numbers |

## Accessibility

- Panes are labelled sections ("Before" / "After"); gutter numbers and signs are `aria-hidden`, with tone always paired with a sign glyph.
- The vertical stack on a 390px viewport preserves the same reading order (before, then after).

## Do / Don't

- Do pass whole file contents and let the LCS align them; very large inputs fall back to index pairing rather than freezing.
- Don't feed it patch text — `unified-diff` parses that. `split-diff` takes two plain snapshots.
