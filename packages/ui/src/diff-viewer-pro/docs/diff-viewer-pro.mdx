# Diff Viewer Pro

Structured unified diff with gutter numbers, hunk headers, and add/delete counts. The diff scrolls internally so long lines never widen a narrow stage.

This differs from `diff-viewer`: `diff-viewer` takes a raw `code` string and renders a minimal preview; `diff-viewer-pro` accepts structured `lines` (or parses `code` itself), exposes gutter/wrap controls, computes header counts, and caps its own scroll region. Reach for `diff-viewer` for quick inline previews and `diff-viewer-pro` in review surfaces that need file switching and structured hunks.

## Installation

```bash
npx shadcn@latest add @kumi/diff-viewer-pro
```

## Usage

```tsx
import { DiffViewerPro } from "@kumi/ui/diff-viewer-pro"

<DiffViewerPro filename="src/theme.ts" code={DIFF} />
// or structured: <DiffViewerPro filename="src/theme.ts" lines={[{ kind: "add", text: "...", newNo: 4 }]} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `code` | string | — | Unified diff text, parsed when `lines` is absent |
| `lines` | `DiffViewerProLine[]` | — | Structured `{ kind, text, oldNo, newNo }` rows |
| `filename` | string | — | Header label with computed `+n / −n` counts |
| `wrap` | boolean | `false` | Wrap long lines instead of horizontal scroll |
| `showGutter` | boolean | `true` | Show old/new line-number gutter |
| `variant` | `"card" \| "plain"` | `"card"` | Card chrome or flat well |
| `density` | `"default" \| "compact"` | `"default"` | Row padding |

## Variants

- `variant`: `card` or `plain`.
- `density`: `compact` removes per-row vertical padding for large diffs.

## Accessibility

- The diff lives in a labelled, focusable scroll region (`role="region"`, `tabIndex={0}`, visible focus ring); gutter numbers are `aria-hidden` so assistive tech reads code text and +/- signs.
- Add/delete row tones are background tints only (`bg-rx-emerald/10`, `bg-rx-rose/10`) - meaning is also carried by the `+`/`−` glyph, and the header counts use the matching emerald/rose hue with the number printed.
- Rows scroll inside the region (`overscroll-contain`), so a 390px stage never widens the page.

## Motion

- The diff body reveals once on mount (`s02-reveal`), header counts pop when they change (`s02-check-pop`), and row hover tints ease at 150ms (`--ease-snappy`).
- The example autoplays a calm file switch every ~2.6s, pauses on hover/focus, hands over on interaction, and parks under `prefers-reduced-motion`.

## Do / Don't

- Do switch `filename`/`code` per file and let hunks scroll internally.
- Don't nest it inside another overflow container that also scrolls — pick one scroller.

## Related

- [`diff-viewer`](#/docs/diff-viewer) — Minimal raw-string diff preview
- [`patch-view`](#/docs/patch-view) — Raw patch text block with copy
- [`file-change-card`](#/docs/file-change-card) — Per-file change summary
