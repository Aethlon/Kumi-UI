# Section Header

Compact header for a section inside a page: eyebrow, title (h2 by default), description, dotmatrix meta, actions, and a filters slot.

## Installation

```tsx
import { SectionHeader } from "@kumi/ui/section-header"
```

## Usage

```tsx
<section aria-labelledby="runs-heading">
  <SectionHeader title="Recent runs" meta="42 RUNS" />
</section>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | ReactNode | - | Title inside h2/h3/h4 |
| `headingLevel` | `2 \| 3 \| 4` | `2` | Heading semantics matching page outline |
| `eyebrow` | ReactNode | - | Dotmatrix micro-label |
| `description` | ReactNode | - | Supporting copy |
| `meta` | ReactNode | - | Dotmatrix telemetry line |
| `actions` | ReactNode | - | Trailing actions |
| `align` | `"start" \| "center"` | `"start"` | Alignment |
| `surface` | `"default" \| "muted" \| "card"` | `"default"` | Surface treatment |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Title scale |
| `children` | ReactNode | - | Filters / sub-nav slot |

## A11y

- Match `headingLevel` to the document outline (h2 under the page h1, deeper when nested).
- Pair with `aria-labelledby` on the section pointing at the rendered heading id when needed.

## Do / Don't

- Do keep one Section Header per section.
- Don't use it as the page title; use Page Header for the h1 band.
