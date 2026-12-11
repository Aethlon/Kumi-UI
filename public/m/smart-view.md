# Smart View

A smart summary view: a summary paragraph over selectable highlight cards.
Selecting a highlight reveals its detail in place.

## When to use

- Use it for digests and briefings where the headline matters more than the rows.
- Do not use it for an editable list; use `SmartList` for ranked selection.

## Install

```tsx
import { SmartView } from "@kumi/ui/smart-view"
```

## Usage

```tsx
<SmartView
  title="Weekly workspace digest"
  summary="Traffic recovered after Tuesday."
  confidence={0.84}
  highlights={[
    { id: "traffic", title: "Traffic recovered", tone: "emerald", detail: "Back to baseline in six hours." },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | View heading |
| `summary` | `string` | — | Summary paragraph |
| `highlights` | `SmartViewHighlight[]` | — | `{ id, title, detail?, tone? }` cards |
| `meta` | `string` | — | Dotmatrix caption, for example a source count |
| `confidence` | `number` | — | 0–1 summary confidence |
| `selectedId` / `defaultSelectedId` | `string` | first highlight | Controlled / initial selection |
| `onHighlightSelect` | `(highlight) => void` | — | Selection callback |
| `variant` | `"default" \| "quiet"` | `"default"` | Surface chrome |

## Accessibility

Highlights are buttons with `aria-pressed`; the selected detail is plain text
in the reading order. The confidence meter announces its value.

## Motion

- The selected highlight detail fades in; row presses settle with a scale tween. All motion collapses under `prefers-reduced-motion`.

## Do / Don't

- Do write details that add information beyond the title.
- Don't use tone color as the only signal; the title carries the meaning.
