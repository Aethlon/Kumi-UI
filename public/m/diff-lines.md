# Diff Lines

Presentational diff rows from structured data: hunk headers, dual gutter numbers, `+`/`−` signs, add/delete tones, and an optional click-to-select highlight. It does not parse raw diff text — use `unified-diff` for that.

## Installation

```bash
npx shadcn@latest add @kumi/diff-lines
```

## Usage

```tsx
import { DiffLines } from "@kumi/ui/diff-lines"

<DiffLines
  lines={[
    { kind: "hunk", text: "@@ -1,2 +1,2 @@" },
    { kind: "del", text: 'const font = "instrument-sans"', oldNo: 2, newNo: null },
    { kind: "add", text: 'const font = "inter"', oldNo: null, newNo: 2 },
  ]}
  selectedIndex={selected}
  onRowClick={(_line, index) => setSelected(index)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `lines` | `DiffLine[]` | — | Rows: `kind` (`add`/`del`/`ctx`/`hunk`), `text`, `oldNo`, `newNo` |
| `showGutter` | boolean | `true` | Inline old/new numbers |
| `wrap` | boolean | `false` | Wrap instead of horizontal scroll |
| `selectedIndex` | number | — | Row index highlighted as selected |
| `onRowClick` | `(line, index) => void` | — | Row click reporting |

## Accessibility

- Gutter numbers and sign glyphs are `aria-hidden`; the code text carries the content and tone is never the only signal (sign + tone both present).
- Rows are intentionally not focusable — they are code to be read linearly, not controls. Selection is pointer-driven; keyboard users navigate the surrounding surface.

## Do / Don't

- Do feed parsed hunks from your own diff pipeline when you already have structured lines.
- Don't parse here — `unified-diff` and `code-diff-view` accept raw text.

## Interaction notes

- Clickable rows are keyboard-operable (Enter/Space), expose aria-current with a selected word, show focus-visible rings, and are 44px tall on touch while keeping dense code rows on larger screens. The example moves selection every 2.6s and hands over permanently on interaction.
- Living example: a calm deterministic 2.6s loop of the primary state change, paused on hover/focus, handed over permanently on interaction, timers cleaned up on unmount, and static under prefers-reduced-motion.
