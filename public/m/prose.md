# Prose

A typography scope that styles plain HTML children — headings, paragraphs, lists, inline code, blocks, quotes and rules — with semantic tokens. Pair it with Measure for readable line length.

## Installation

```bash
npx shadcn@latest add @kumi/prose
```

## Usage

```tsx
import { Prose } from "@kumi/ui/prose"

export default function Demo() {
  return (
    <Prose>
      <h2>Release notes</h2>
      <p>
        Run <code>kumi sync</code> before upgrading.
      </p>
    </Prose>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Base type scale for paragraphs and list items |
| `children` | ReactNode | — | Markdown-ish HTML styled by descendant selectors |

## Accessibility

- Headings keep semibold weight and a tight track; body copy stays `font-normal` in the muted foreground.
- Links use the brand token with an underline offset and a snappy colour tween that collapses under reduced motion. Keep link text meaningful out of context.
- Inline code and telemetry use the dotmatrix face.

## When to use

- Rendered markdown, changelog bodies, help articles, plain authored HTML.

## When not to use

- App chrome and controls — those use their own components, not prose styles.
- Content you fully style yourself — the scope will fight your classes via descendant selectors.
