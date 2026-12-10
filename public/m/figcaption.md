# Figcaption

The caption slot for a `Figure`: a semantic `<figcaption>` with muted small copy, an optional dotmatrix figure number, and start/center/end alignment that follows the figure.

## Installation

```bash
npx shadcn@latest add @kumi/figcaption
```

## Usage

```tsx
import { Figcaption } from "@kumi/ui/figcaption"
import { Figure } from "@kumi/ui/figure"

export default function Demo() {
  return (
    <Figure variant="framed" align="center">
      <img src="/chart.png" alt="Returns by quarter" />
      <Figcaption align="center">
        <span className="font-dotmatrix">FIG. 01</span>
        <span>Returns lift after the indexing change.</span>
      </Figcaption>
    </Figure>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "quiet"` | `"default"` | Caption tone; `quiet` softens it further |
| `align` | `"start" \| "center" \| "end"` | `"start"` | Caption alignment inside the figure |
| `children` | ReactNode | — | Caption copy; a dotmatrix `FIG.` span reads as the figure number |

## Accessibility

- A real `<figcaption>` must be the first or last child of its `<figure>`; assistive tech announces it as the figure's description.
- Keep the caption descriptive — it supplements the media's own `alt` text, never replaces it.
- Pure text: no focus handling.

## When to use

- Any `Figure` with accountable media: charts, diagrams, screenshots, photos.

## When not to use

- Standalone notes under arbitrary content — use `Note` or `Callout`. Outside a `<figure>` the element has no grouping meaning.
