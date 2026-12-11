# Diff Gutter

Standalone line-number gutter for diff surfaces: single or dual old/new columns, add/delete tones, and an optional current-line highlight. Pair it with `diff-lines` at the same `density` so rows align.

## Installation

```bash
npx shadcn@latest add @kumi/diff-gutter
```

## Usage

```tsx
import { DiffGutter } from "@kumi/ui/diff-gutter"

<DiffGutter entries={[{ value: 4, secondary: 5, kind: "ctx" }, { value: null, secondary: 6, kind: "add" }]} />
// or generated: <DiffGutter startLine={10} count={5} currentLine={12} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `entries` | `DiffGutterEntry[]` | — | Rows: `value`, optional `secondary`, `kind` |
| `startLine` / `count` | number | `1` / `0` | Generate rows when `entries` is absent |
| `mode` | `"single" \| "dual"` | auto | Dual when any row has `secondary` |
| `currentLine` | number | — | Highlights the matching row |
| `variant` | `"plain" \| "boxed"` | `"plain"` | Chrome |
| `density` | `"default" \| "compact"` | `"default"` | Row padding — match `diff-lines` |

## Accessibility

- The gutter is `aria-hidden`: numbers duplicate the line identity already carried by the code rows, so screen readers hear code once.
- Current-line state is visual only here; announce caret changes from the editor surface that owns them.

## Do / Don't

- Do keep `density` and font size in step with the adjacent code column.
- Don't use it as a data table — it is a decorative numbering rail for a diff.

## Interaction notes

- The current-line highlight tweens background and colour over 150ms with --ease-snappy and collapses under reduced motion. The example advances the current line every 2.6s (Previous/Next hand control over permanently) and stays static under reduced motion.
- Living example: a calm deterministic 2.6s loop of the primary state change, paused on hover/focus, handed over permanently on interaction, timers cleaned up on unmount, and static under prefers-reduced-motion.
