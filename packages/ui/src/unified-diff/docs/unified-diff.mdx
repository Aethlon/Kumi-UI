# Unified Diff

Classic single-column unified diff view: parses raw `---`/`+++`/`@@` text (or accepts structured lines), numbers old/new lines in a dual gutter, and badges `+n`/`−n` counts in the header.

## Installation

```bash
npx shadcn@latest add @kumi/unified-diff
```

## Usage

```tsx
import { UnifiedDiff } from "@kumi/ui/unified-diff"

<UnifiedDiff filename="src/theme.ts" code={DIFF} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `code` | string | — | Unified diff text, parsed when `lines` is absent |
| `lines` | `UnifiedDiffLine[]` | — | Structured `{ kind, text, oldNo, newNo }` rows |
| `filename` | string | — | Header label with computed counts |
| `wrap` | boolean | `false` | Wrap instead of horizontal scroll |
| `showGutter` | boolean | `true` | Dual old/new gutter |
| `variant` / `density` | `"card" \| "plain"` / `"default" \| "compact"` | `"card"` / `"default"` | Chrome and row padding |

## Accessibility

- Gutter numbers and `+`/`−` glyphs are `aria-hidden`; row tone is always paired with the sign glyph, never colour alone.
- The body is labelled ("Unified diff for `<filename>`") and scrolls internally, so 390px stages never widen.

## Motion

- Rows stagger in once per file (`s02-list-in`, ≤300ms, keyed by filename and change counts); the `+n` / `−n` badges re-key with a check pop when counts change.
- Row hover/focus-within tones are 150ms `--ease-snappy` tweens and collapse under `prefers-reduced-motion`.

## Do / Don't

- Do reach for `unified-diff` when you have raw patch text and want the classic stacked layout.
- Don't use it for side-by-side review — `split-diff` pairs old/new panes; `diff-lines` renders pre-parsed rows without a parser.
