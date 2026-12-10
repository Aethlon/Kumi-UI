# Layout Grid

Responsive grid patterns for page and panel layouts: two, three and four
equal columns, plus a twelve-column track where cells span columns.

## When to use

- Use it for card walls, dashboard tiles and any repeating cell layout.
- Do not use it for one-off vertical reading flow; use `StackLayout`.

## Install

```tsx
import { LayoutGrid, LayoutGridItem } from "@kumi/ui/layout-grid"
```

## Usage

```tsx
<LayoutGrid variant="twelve">
  <LayoutGridItem span="8">Lead story</LayoutGridItem>
  <LayoutGridItem span="4">Side note</LayoutGridItem>
</LayoutGrid>
```

Every pattern collapses to a single column at 390px. `span` applies at `sm`
and up, so the twelve-column pattern still stacks cleanly on mobile.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"two" \| "three" \| "four" \| "twelve"` | `"three"` | Column pattern |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Gap scale |

`LayoutGridItem` takes `span` (`"1"｜"2"｜"3"｜"4"｜"6"｜"8"｜"12"`), `active`
(brand hairline), and `variant` (`"default" | "quiet" | "well"`).

## Accessibility

The grid is a plain container. If cells are clickable, put a real button
inside the cell (or on it) so keyboard focus and activation are obvious.

## Do / Don't

- Do let the pattern collapse to one column — never force fixed pixel tracks.
- Don't put page landmarks inside cells; the grid is layout, not semantics.
