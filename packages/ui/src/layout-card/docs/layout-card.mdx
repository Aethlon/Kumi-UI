# Layout Card

LayoutCard is a generative layout preset picker: a token-block wireframe preview of a page structure, the preset name, dotmatrix breakpoint meta, and a select button with a clear selected state. Point it at a pattern and it draws that pattern — no images, no screenshots.

## When to use

- Choosing a page or section layout in a generator, builder, or template picker.
- Showing several preset structures side by side before anything is generated.
- Do not use it for real content previews (images, copy) — use the artifact or card components for rendered content.

## Installation

```bash
npx shadcn@latest add @kumi/layout-card
```

## Usage

```tsx
import { LayoutCard } from "@kumi/ui/layout-card"

<LayoutCard
  name="Landing hero"
  description="Copy leads left; media anchors right."
  pattern="hero-left"
  onSelect={(pattern) => applyLayout(pattern)}
/>
```

<div className="mt-6 grid max-w-md gap-3">
  <LayoutCard name="Landing hero" description="Copy leads left; media anchors right." pattern="hero-left" />
  <LayoutCard name="Card grid" description="Uniform cells for collections and galleries." pattern="grid" defaultSelected />
</div>

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Required. Layout preset name, shown as the card title and used in the preview's accessible label. |
| `description` | `string` | — | Optional supporting line under the name (two lines max). |
| `pattern` | `"hero-left" \| "hero-center" \| "split" \| "grid"` | `"hero-left"` | Wireframe structure to draw. |
| `breakpoint` | `string` | pattern default | Dotmatrix breakpoint meta. Pass `""` to hide the badge. |
| `selected` | `boolean` | — | Controlled selected state; pair with `onSelect`. |
| `defaultSelected` | `boolean` | `false` | Initial selected state when uncontrolled. |
| `onSelect` | `(pattern) => void` | — | Fires with the active pattern when the select button is activated. |
| `disabled` | `boolean` | `false` | Disables the select button and dims the card. |
| `variant` | `"default" \| "quiet"` | `"default"` | Card chrome. `quiet` drops the shadow and mutes the surface. |
| `size` | `"default" \| "sm"` | `"default"` | Card padding and wireframe height. |
| `className` | `string` | — | Merged after the component classes. |

Exported types: `LayoutPattern`, `LayoutCardProps`, `LayoutCardVariantProps`.

## Patterns

- `hero-left` — copy block left (title, lines, action), media right.
- `hero-center` — centered eyebrow, title, copy and action over a wide media band.
- `split` — two equal halves: a media panel beside stacked content.
- `grid` — a 3 × 2 cell grid with a featured first cell.

The wireframe is built only from `bg-muted` / `bg-accent` token blocks inside a hairline well, so it reads identically in dark and light mode and at 390px wide.

Default breakpoint meta per pattern: hero patterns `DESKTOP · ≥1024`, split `TABLET · ≥768`, grid `RESPONSIVE · 320–1440`.

## Accessibility

The wireframe is decorative structure exposed as one image with the label “\<name\> layout preview”; its blocks are `aria-hidden`. Selection is a real `Button` with `aria-pressed`, a layout-specific accessible name (“Select \<name\> layout” / “\<name\> layout selected”), a visible check glyph when selected, and the standard focus-visible ring. The selected state is never colour-only: border, button label, and pressed state all change. Transitions collapse under `prefers-reduced-motion`.

## Do / Don't

- Do keep `name` short and pattern-specific so a row of presets scans quickly.
- Do control `selected` from the picker state when several cards share one selection.
- Don't put live content, links, or buttons inside the wireframe — it is a structural preview only.
- Don't use it as a generic content card; use `Card` or the artifact components instead.

## Interaction

The example cycles layout patterns every 2.6s (pausing on hover/focus, static under reduced motion). Select is a 44px pressed toggle; its check and label tween on change and it toggles back off on a second press.
