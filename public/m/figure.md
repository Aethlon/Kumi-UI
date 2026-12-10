# Figure

A semantic `<figure>` wrapper for media plus its caption. The `default` variant is borderless (media owns its own chrome); `framed` puts the figure on a matte card with a hairline border. Pair it with `Figcaption` for the caption slot.

## Installation

```bash
npx shadcn@latest add @kumi/figure
```

## Usage

```tsx
import { Figcaption } from "@kumi/ui/figcaption"
import { Figure } from "@kumi/ui/figure"

export default function Demo() {
  return (
    <Figure variant="framed" align="center">
      <img src="/chart.png" alt="Returns by quarter" />
      <Figcaption>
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
| `variant` | `"default" \| "framed"` | `"default"` | Borderless, or matte card chrome with padding |
| `align` | `"start" \| "center" \| "end"` | `"start"` | Figure alignment (auto margins + text alignment) |
| `children` | ReactNode | — | Media followed by a `Figcaption` |

## Accessibility

- Renders a real `<figure>`: assistive tech groups the media with its `<figcaption>` as one unit.
- Give images their own `alt` text; the caption describes the figure, it does not replace the alt.
- Pure layout: media keeps its own semantics and focus behaviour.

## When to use

- Charts, screenshots, diagrams and photos that need an accountable caption inside article or docs content.

## When not to use

- Decorative media with no caption — a plain element is enough. Page layout regions — use layout components.
