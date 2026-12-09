# Section Block

Page section wrapper with an eyebrow micro-label, heading slot, description, a dotmatrix section identifier, and a composable children content area.

## When to use

- Use it to frame a page section: header (eyebrow, heading, description, actions) plus arbitrary composed content below.
- Use `surface` to separate stacked sections with a subtle tonal shift instead of dividers.
- Use the native `id` prop (with `sectionId` as the visible label) for anchor-linked sections.
- Do not use it as a card for a single widget — use a card primitive for that. Do not nest interactive landmarks inside without intent.

## Install / import

```tsx
import { SectionBlock } from "@kumi/ui/section-block"
```

## Usage

```tsx
<SectionBlock
  id="overview"
  eyebrow="Overview"
  sectionId="01"
  heading="Section heading"
  description="Supporting copy for this section."
  align="start"
  surface="muted"
>
  {/* any composed content */}
  <p>Section body content.</p>
</SectionBlock>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `eyebrow` | `ReactNode` | — | Dotmatrix uppercase micro-label above the heading |
| `heading` | `ReactNode` | — | Heading slot, rendered inside an `h2` |
| `description` | `ReactNode` | — | Supporting copy below the heading |
| `actions` | `ReactNode` | — | Optional header actions (e.g. a CTA) |
| `sectionId` | `string` | — | Dotmatrix identifier rendered verbatim, e.g. `"01"` |
| `align` | `"start" \| "center"` | `"start"` | Header alignment |
| `surface` | `"default" \| "muted" \| "accent"` | `"default"` | Surface tonal variant |
| `children` | `ReactNode` | — | Composable content area below the header |
| `id` / `className` | `string` | — | Native section attributes, merged after component classes |

## Variants

- **align**: `start` left-aligns the header; `center` centers the eyebrow row, heading, and description.
- **surface**: `default` uses the page background, `muted` and `accent` apply a subtle tonal difference for stacked sections. All surfaces use semantic tokens only and include a hairline `border-border/35` rim on `rounded-2xl`.

## Accessibility

- Renders a semantic `<section>`; the `heading` slot is an `h2`, so keep heading order sensible on the page.
- The wrapper adds no interactive elements and no keyboard contract of its own — content placed inside (buttons, links) keeps its own focus-visible rings.
- Colour transitions ease with `--ease-snappy` and collapse under `prefers-reduced-motion` (`motion-reduce:transition-none`).
- Layout is fluid: padding tightens on small screens and the header wraps, so it stays usable at 390px and at 320px.

## Do / Don't

- Do compose real blocks as children rather than styling the wrapper into a card.
- Do alternate `surface` only to separate neighbouring sections, not for decoration.
- Don't pass another heading element inside `heading` — pass text or inline nodes so the rendered `h2` stays valid.
- Don't rely on `sectionId` as the anchor — use the native `id` prop for targets and `sectionId` for the visible dotmatrix label.
