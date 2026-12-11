# Code Diff View

Full diff viewer surface: header with filename and `+n`/`−n` badges, an All lines / Changes only context toggle, collapsible hunk headers, and a footer summary (hunks, counts, context visibility).

## Installation

```bash
npx shadcn@latest add @kumi/code-diff-view
```

## Usage

```tsx
import { CodeDiffView } from "@kumi/ui/code-diff-view"

<CodeDiffView filename="src/theme.ts" code={DIFF} defaultMode="changes" />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `code` | string | — | Unified diff text, parsed when `lines` is absent |
| `lines` | `CodeDiffViewLine[]` | — | Structured `{ kind, text, oldNo, newNo }` rows |
| `filename` | string | `"Changes"` | Header label |
| `mode` / `defaultMode` / `onModeChange` | `"all" \| "changes"` | `"all"` | Context visibility control |
| `wrap` | boolean | `false` | Wrap instead of horizontal scroll |
| `showGutter` | boolean | `true` | Dual old/new gutter |

## Accessibility

- Hunk headers are real buttons with `aria-expanded`; collapsing hides the hunk body but keeps the header reachable.
- The context toggle is a labelled group of `aria-pressed` buttons; the footer announces how many context lines are hidden.
- Gutter numbers and `+`/`−` glyphs are `aria-hidden`; tone always pairs with the sign, satisfying non-colour signalling.

## Motion & touch

- Rows fade in with `s02-overlay-in` as hunks expand or the context mode changes; the hunk caret rotates with an eased tween and `aria-expanded` carries the state.
- Hunk headers reach 44px on coarse pointers with hover/focus/active equivalents; long lines scroll inside the viewer's own container at 390px (`overscroll-contain`).
- The example autoplays a calm 2.6s toggle between all-lines and changes-only, pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.

## Do / Don't

- Do use `code-diff-view` as the review surface when reviewers need to drop unchanged context.
- Don't confuse it with `unified-diff` (always shows every line, no collapse) or `split-diff` (side-by-side panes).
