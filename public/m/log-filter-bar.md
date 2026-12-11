# Log filter bar

Level chips with dotmatrix counts plus an optional text filter, in a bar that wraps onto multiple lines at 390px. This is the filter chrome `LogViewerPro` composes; the shipped `LogViewer` keeps its own simpler segmented filter with neither counts nor search.

## When to use

- Standalone above any log list you filter yourself, or inside `LogViewerPro`.
- For match navigation (prev/next, counts) use `LogSearch` instead of the bare filter field here.

## Install

```tsx
import { LogFilterBar } from "@kumi/ui/log-filter-bar"
```

## Usage

```tsx
<LogFilterBar
  selectedLevels={selected}
  onSelectedLevelsChange={setSelected}
  counts={{ warn: 5, error: 2 }}
  query={query}
  onQueryChange={setQuery}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `selectedLevels` | `LogFilterBarLevel[]` | — | Visible levels; empty shows nothing |
| `onSelectedLevelsChange` | `(levels) => void` | — | Fired with display-ordered levels on toggle |
| `availableLevels` | `LogFilterBarLevel[]` | all five | Chips to offer, in order |
| `counts` | `Partial<Record<Level, number>>` | — | Count shown inside each chip |
| `query` / `onQueryChange` | `string` / `(q) => void` | — | Search field renders only with the handler |
| `variant` | `"default" \| "flush"` | `"default"` | Bordered bar, or flush inside a viewer |

Slot: `log-filter-bar`.

## Accessibility

- Chips are toggle buttons (`aria-pressed`) in a labelled group; the search field is a labelled native input.
- The bar wraps (chips, then full-width search) at 390px — no horizontal page scroll. Chips and the search field are at least 44px tall on touch screens (denser on fine pointers), with eased press feedback and a focus equivalent for every hover state.

## Motion

- Chip selection tweens background, colour and a short press scale (`--ease-snappy`, 150ms); everything collapses to the end state under `prefers-reduced-motion`.

## Do / don't

- Do pass real `counts` from your line set; stale counts erode trust in the filter.
- Don't deselect every level and then wonder at an empty list — the empty selection is intentional and your empty state should say so.
