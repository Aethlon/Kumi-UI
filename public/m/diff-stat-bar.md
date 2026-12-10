# Diff Stat Bar

Additions/deletions proportion bar with dotmatrix counts and an optional file count. Use it anywhere a change summary needs a scannable size signal — PR headers, commit rows, file lists.

## Installation

```bash
npx shadcn@latest add @kumi/diff-stat-bar
```

## Usage

```tsx
import { DiffStatBar } from "@kumi/ui/diff-stat-bar"

<DiffStatBar additions={84} deletions={12} filesChanged={4} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `additions` | number | — | Lines added (clamped at 0) |
| `deletions` | number | — | Lines removed (clamped at 0) |
| `filesChanged` | number | — | Optional file count shown beside the counts |
| `showCounts` | boolean | `true` | Hide the `+n / −n` counts for bar-only use |
| `label` | string | derived | Accessible label for the bar |
| `variant` | `"default" \| "quiet"` | `"default"` | Muted counts in `quiet` |
| `size` | `"sm" \| "md"` | `"md"` | Tightens gap in `sm` |

## Variants

- `variant`: `quiet` de-emphasises the counts in dense rows.
- `size`: `sm` for table rows and list items.

## Accessibility

- The bar is `role="img"` with a full text label (`+84 additions, −12 deletions, 4 files changed`), so the proportion never has to be inferred visually.
- Segment widths animate with an eased tween and collapse under `prefers-reduced-motion` (`motion-reduce:transition-none`).
- Add/delete tones are background colours only; the `+`/`−` counts carry the meaning in text.

## Do / Don't

- Do pass real counts — the bar is proportional, not decorative.
- Don't use it for progress over time; use `progress` for completion.

## Related

- [`diff-viewer-pro`](#/docs/diff-viewer-pro) — Full diff lines behind the stat
- [`pr-card`](#/docs/pr-card) — Pull request summary with checks

## Motion

- Segments grow from their left edge once on mount (420ms `--ease-smooth`, 60ms stagger) through the Web Animations API; skipped under `prefers-reduced-motion` and where the API is unavailable.
- Width changes on data updates tween, and the `+`/`−` counts re-enter when their value changes. Nothing loops.
